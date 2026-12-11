import "server-only";

import { cookies } from "next/headers";
import { TransactionRollbackError, and, eq, gt, isNull, lt, or, sql } from "drizzle-orm";

import { db } from "@/lib/db";
import { adminMfaChallenges, adminRecoveryCodes, adminUsers } from "@/lib/db/schema";
import { generateId, generateToken, keyedDigest } from "./crypto";
import { open, seal } from "./secret-box";
import {
  RECOVERY_CODE_COUNT,
  generateRecoveryCode,
  generateTotpSecret,
  normaliseRecoveryCode,
  verifyTotp,
} from "./totp";

/**
 * Admin multi-factor authentication (ADMIN-01).
 *
 * Sign-in is two steps. A correct password never yields a session; it yields
 * a short-lived, single-use *challenge* (cookie + row). Only a valid TOTP code
 * or an unused recovery code turns the challenge into a session. MFA cannot be
 * switched off — an account without a confirmed authenticator is sent through
 * enrolment, and `getSession()` refuses sessions for such accounts.
 */

export const MFA_COOKIE = "__Host-taxiyaa_admin_mfa";

const VERIFY_TTL_MS = 5 * 60 * 1000;
const ENROLL_TTL_MS = 10 * 60 * 1000;
/** Code attempts per challenge; after that the password must be entered again. */
export const MAX_CHALLENGE_ATTEMPTS = 5;

export type MfaPurpose = "verify" | "enroll";

export type Challenge = {
  id: string;
  purpose: MfaPurpose;
  attempts: number;
  userId: number;
  email: string;
  name: string;
  lockedUntil: Date | null;
  pendingSecretEncrypted: string | null;
  totpSecretEncrypted: string | null;
  totpLastStep: number | null;
};

function affectedRows(result: unknown): number {
  const header = Array.isArray(result) ? result[0] : result;
  return Number((header as { affectedRows?: number })?.affectedRows ?? 0);
}

/** Starts the second step after a correct password. Replaces any older challenge of this user. */
export async function startChallenge(userId: number, enrolled: boolean): Promise<void> {
  const id = generateId();
  const secret = generateToken();
  const now = new Date();
  const purpose: MfaPurpose = enrolled ? "verify" : "enroll";
  const ttl = enrolled ? VERIFY_TTL_MS : ENROLL_TTL_MS;

  await db.transaction(async (tx) => {
    // Only one live challenge per account: an older tab's challenge dies.
    await tx
      .update(adminMfaChallenges)
      .set({ consumedAt: now })
      .where(and(eq(adminMfaChallenges.adminUserId, userId), isNull(adminMfaChallenges.consumedAt)));
    await tx.insert(adminMfaChallenges).values({
      id,
      tokenHash: keyedDigest(secret),
      adminUserId: userId,
      purpose,
      pendingSecretEncrypted: enrolled ? null : seal(generateTotpSecret()),
      attempts: 0,
      expiresAt: new Date(now.getTime() + ttl),
      createdAt: now,
    });
  });

  const jar = await cookies();
  jar.set(MFA_COOKIE, `${id}.${secret}`, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: Math.floor(ttl / 1000),
  });
}

/** Resolves the live challenge from the cookie, or null. Never trusts the id alone. */
export async function readChallenge(): Promise<Challenge | null> {
  const jar = await cookies();
  const raw = jar.get(MFA_COOKIE)?.value;
  if (!raw) return null;
  const dot = raw.indexOf(".");
  if (dot <= 0) return null;
  const id = raw.slice(0, dot);
  const secret = raw.slice(dot + 1);
  if (!id || !secret) return null;

  const rows = await db
    .select({
      id: adminMfaChallenges.id,
      purpose: adminMfaChallenges.purpose,
      attempts: adminMfaChallenges.attempts,
      pendingSecretEncrypted: adminMfaChallenges.pendingSecretEncrypted,
      userId: adminUsers.id,
      email: adminUsers.email,
      name: adminUsers.name,
      isActive: adminUsers.isActive,
      lockedUntil: adminUsers.lockedUntil,
      totpSecretEncrypted: adminUsers.totpSecretEncrypted,
      totpLastStep: adminUsers.totpLastStep,
    })
    .from(adminMfaChallenges)
    .innerJoin(adminUsers, eq(adminUsers.id, adminMfaChallenges.adminUserId))
    .where(
      and(
        eq(adminMfaChallenges.id, id),
        eq(adminMfaChallenges.tokenHash, keyedDigest(secret)),
        isNull(adminMfaChallenges.consumedAt),
        gt(adminMfaChallenges.expiresAt, new Date()),
        lt(adminMfaChallenges.attempts, MAX_CHALLENGE_ATTEMPTS),
      ),
    )
    .limit(1);

  const row = rows[0];
  if (!row || !row.isActive) return null;
  return {
    id: row.id,
    purpose: row.purpose,
    attempts: row.attempts,
    userId: row.userId,
    email: row.email,
    name: row.name,
    lockedUntil: row.lockedUntil,
    pendingSecretEncrypted: row.pendingSecretEncrypted,
    totpSecretEncrypted: row.totpSecretEncrypted,
    totpLastStep: row.totpLastStep,
  };
}

/**
 * Spends one attempt *before* the code is checked, with a conditional UPDATE,
 * so parallel guesses cannot exceed the limit. Returns false when none is left.
 */
export async function spendAttempt(challengeId: string): Promise<boolean> {
  const result = await db
    .update(adminMfaChallenges)
    .set({ attempts: sql`${adminMfaChallenges.attempts} + 1` })
    .where(
      and(
        eq(adminMfaChallenges.id, challengeId),
        isNull(adminMfaChallenges.consumedAt),
        lt(adminMfaChallenges.attempts, MAX_CHALLENGE_ATTEMPTS),
      ),
    );
  return affectedRows(result) === 1;
}

/** Marks the challenge used. False means another request already used it. */
async function consumeChallenge(tx: Pick<typeof db, "update">, challengeId: string): Promise<boolean> {
  const result = await tx
    .update(adminMfaChallenges)
    .set({ consumedAt: new Date() })
    .where(and(eq(adminMfaChallenges.id, challengeId), isNull(adminMfaChallenges.consumedAt)));
  return affectedRows(result) === 1;
}

export async function clearChallengeCookie(): Promise<void> {
  const jar = await cookies();
  jar.set(MFA_COOKIE, "", { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 0 });
}

/** The candidate secret shown on the enrolment screen. */
export function pendingSecret(challenge: Challenge): string | null {
  if (challenge.purpose !== "enroll" || !challenge.pendingSecretEncrypted) return null;
  try {
    return open(challenge.pendingSecretEncrypted);
  } catch {
    return null;
  }
}

/**
 * Accepts a TOTP code for an enrolled account. The last-used step is advanced
 * with a conditional UPDATE, so the same code (or an older one) can never be
 * accepted twice, even by two simultaneous requests.
 */
export async function verifyLoginCode(challenge: Challenge, code: string): Promise<boolean> {
  if (challenge.purpose !== "verify" || !challenge.totpSecretEncrypted) return false;
  let secret: string;
  try {
    secret = open(challenge.totpSecretEncrypted);
  } catch {
    console.error("[mfa] stored TOTP secret could not be decrypted", { userId: challenge.userId });
    return false;
  }
  const step = verifyTotp(secret, code, Date.now());
  if (step === null) return false;

  return db.transaction(async (tx) => {
    const advanced = await tx
      .update(adminUsers)
      .set({ totpLastStep: step })
      .where(
        and(
          eq(adminUsers.id, challenge.userId),
          or(isNull(adminUsers.totpLastStep), lt(adminUsers.totpLastStep, step)),
        ),
      );
    if (affectedRows(advanced) !== 1) return false; // replayed code
    return consumeChallenge(tx, challenge.id);
  });
}

/** Spends one recovery code (single use, race-safe). */
export async function verifyRecoveryCode(challenge: Challenge, input: string): Promise<boolean> {
  if (challenge.purpose !== "verify") return false;
  const code = normaliseRecoveryCode(input);
  if (!code) return false;

  return db.transaction(async (tx) => {
    const spent = await tx
      .update(adminRecoveryCodes)
      .set({ usedAt: new Date() })
      .where(
        and(
          eq(adminRecoveryCodes.adminUserId, challenge.userId),
          eq(adminRecoveryCodes.codeHash, keyedDigest(`recovery:${code}`)),
          isNull(adminRecoveryCodes.usedAt),
        ),
      );
    if (affectedRows(spent) !== 1) return false;
    return consumeChallenge(tx, challenge.id);
  });
}

/**
 * Confirms enrolment: the first code proves the app holds the secret. Stores
 * the secret on the account and issues fresh recovery codes, in one
 * transaction. Returns the plain recovery codes — shown once, never stored.
 */
export async function completeEnrolment(challenge: Challenge, code: string): Promise<string[] | null> {
  const secret = pendingSecret(challenge);
  if (!secret) return null;
  const step = verifyTotp(secret, code, Date.now());
  if (step === null) return null;

  const codes = Array.from({ length: RECOVERY_CODE_COUNT }, generateRecoveryCode);

  try {
    await db.transaction(async (tx) => {
      // Any failed step rolls the whole enrolment back (all-or-nothing).
      if (!(await consumeChallenge(tx, challenge.id))) tx.rollback();
      const updated = await tx
        .update(adminUsers)
        .set({ totpSecretEncrypted: seal(secret), totpEnabledAt: new Date(), totpLastStep: step })
        // Only an account that is still un-enrolled can be enrolled this way.
        .where(and(eq(adminUsers.id, challenge.userId), isNull(adminUsers.totpEnabledAt)));
      if (affectedRows(updated) !== 1) tx.rollback();
      await replaceRecoveryCodes(tx, challenge.userId, codes);
    });
  } catch (error) {
    if (error instanceof TransactionRollbackError) return null;
    throw error;
  }
  return codes;
}

async function replaceRecoveryCodes(
  tx: Pick<typeof db, "delete" | "insert">,
  userId: number,
  codes: string[],
): Promise<void> {
  await tx.delete(adminRecoveryCodes).where(eq(adminRecoveryCodes.adminUserId, userId));
  const now = new Date();
  await tx.insert(adminRecoveryCodes).values(
    codes.map((c) => ({
      adminUserId: userId,
      codeHash: keyedDigest(`recovery:${normaliseRecoveryCode(c)}`),
      createdAt: now,
    })),
  );
}

/**
 * Re-authenticates a signed-in admin with a current TOTP code (for sensitive
 * account actions). Uses the same replay guard as sign-in.
 */
export async function verifyCodeForUser(userId: number, code: string): Promise<boolean> {
  const rows = await db
    .select({ secret: adminUsers.totpSecretEncrypted })
    .from(adminUsers)
    .where(eq(adminUsers.id, userId))
    .limit(1);
  const sealed = rows[0]?.secret;
  if (!sealed) return false;
  let secret: string;
  try {
    secret = open(sealed);
  } catch {
    return false;
  }
  const step = verifyTotp(secret, code, Date.now());
  if (step === null) return false;
  const advanced = await db
    .update(adminUsers)
    .set({ totpLastStep: step })
    .where(and(eq(adminUsers.id, userId), or(isNull(adminUsers.totpLastStep), lt(adminUsers.totpLastStep, step))));
  return affectedRows(advanced) === 1;
}

/** New set of recovery codes; every older code stops working. */
export async function regenerateRecoveryCodes(userId: number): Promise<string[]> {
  const codes = Array.from({ length: RECOVERY_CODE_COUNT }, generateRecoveryCode);
  await db.transaction(async (tx) => replaceRecoveryCodes(tx, userId, codes));
  return codes;
}

export async function remainingRecoveryCodes(userId: number): Promise<number> {
  const rows = await db
    .select({ total: sql<number>`count(*)` })
    .from(adminRecoveryCodes)
    .where(and(eq(adminRecoveryCodes.adminUserId, userId), isNull(adminRecoveryCodes.usedAt)));
  return Number(rows[0]?.total ?? 0);
}

// ─── Showing fresh recovery codes once, after enrolment ──────────────────────
//
// The enrolment action creates the session, and setting a cookie in a Server
// Action makes Next re-render the route — which, once signed in, moves on to
// /admin. So the codes cannot travel in the action's return value. They are
// sealed (AES-256-GCM, bound to the user id) into a short-lived httpOnly
// cookie, shown on /admin/login/recovery-codes, and deleted when the admin
// confirms they saved them.

export const RECOVERY_FLASH_COOKIE = "__Host-taxiyaa_admin_codes";
const RECOVERY_FLASH_TTL_S = 10 * 60;

export async function setRecoveryFlash(userId: number, codes: string[]): Promise<void> {
  const jar = await cookies();
  jar.set(RECOVERY_FLASH_COOKIE, seal(JSON.stringify({ u: userId, c: codes, t: Date.now() })), {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/", // `__Host-` cookies must use path "/"
    maxAge: RECOVERY_FLASH_TTL_S,
  });
}

/** Codes for this user, or null if absent, expired, tampered or someone else's. */
export async function readRecoveryFlash(userId: number): Promise<string[] | null> {
  const raw = (await cookies()).get(RECOVERY_FLASH_COOKIE)?.value;
  if (!raw) return null;
  try {
    const data = JSON.parse(open(raw)) as { u: number; c: string[]; t: number };
    if (data.u !== userId || Date.now() - data.t > RECOVERY_FLASH_TTL_S * 1000) return null;
    if (!Array.isArray(data.c) || data.c.length !== RECOVERY_CODE_COUNT) return null;
    return data.c;
  } catch {
    return null;
  }
}

export async function clearRecoveryFlash(): Promise<void> {
  (await cookies()).set(RECOVERY_FLASH_COOKIE, "", {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/", // `__Host-` cookies must use path "/"
    maxAge: 0,
  });
}

/** Housekeeping, run opportunistically on sign-in. */
export async function pruneChallenges(): Promise<void> {
  const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000);
  await db.delete(adminMfaChallenges).where(lt(adminMfaChallenges.expiresAt, cutoff));
}
