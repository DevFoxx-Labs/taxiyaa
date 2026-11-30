import "server-only";

import { and, eq, gte, lt, sql } from "drizzle-orm";

import { db } from "@/lib/db";
import { adminLoginAttempts, adminUsers } from "@/lib/db/schema";

/**
 * Sign-in throttling.
 *
 * Three independent brakes, because each one alone has a hole:
 *
 *  1. per-IP window  — stops one host spraying many accounts;
 *  2. per-email window — stops a botnet spraying one account from many hosts;
 *  3. per-account lockout — a persistent counter on `admin_users` that survives
 *     the sliding window, so a slow-and-low attacker still trips it.
 *
 * All three are enforced on the server. There is no client-side component.
 */

const WINDOW_MS = 15 * 60 * 1000;
const MAX_PER_IP = 20;
const MAX_PER_EMAIL = 8;
const LOCKOUT_AFTER_FAILURES = 10;
const LOCKOUT_MS = 30 * 60 * 1000;

export type ThrottleVerdict =
  | { allowed: true }
  | { allowed: false; retryAfterSeconds: number };

function windowStart(): Date {
  return new Date(Date.now() - WINDOW_MS);
}

export async function checkLoginThrottle(
  email: string,
  ipHash: string,
): Promise<ThrottleVerdict> {
  const since = windowStart();

  const [ipRow, emailRow] = await Promise.all([
    countFailures(`ip:${ipHash}`, since),
    countFailures(`email:${email}`, since),
  ]);

  if (ipRow >= MAX_PER_IP || emailRow >= MAX_PER_EMAIL) {
    return { allowed: false, retryAfterSeconds: Math.ceil(WINDOW_MS / 1000) };
  }

  return { allowed: true };
}

async function countFailures(identifier: string, since: Date): Promise<number> {
  const rows = await db
    .select({ total: sql<number>`count(*)` })
    .from(adminLoginAttempts)
    .where(
      and(
        eq(adminLoginAttempts.identifier, identifier),
        eq(adminLoginAttempts.successful, false),
        gte(adminLoginAttempts.attemptedAt, since),
      ),
    );
  return Number(rows[0]?.total ?? 0);
}

export async function recordLoginAttempt(
  email: string,
  ipHash: string,
  successful: boolean,
): Promise<void> {
  const attemptedAt = new Date();
  await db.insert(adminLoginAttempts).values([
    { identifier: `ip:${ipHash}`, successful, attemptedAt },
    { identifier: `email:${email}`, successful, attemptedAt },
  ]);
}

/** Returns the lockout end time if the account is currently locked. */
export function lockoutRemaining(lockedUntil: Date | null): number {
  if (!lockedUntil) return 0;
  const remaining = lockedUntil.getTime() - Date.now();
  return remaining > 0 ? Math.ceil(remaining / 1000) : 0;
}

/**
 * Bumps the persistent failure counter and locks the account once it reaches
 * the threshold.
 *
 * Two statements rather than one, deliberately. The obvious single UPDATE —
 * incrementing the counter and computing `locked_until` from
 * `failed_login_count + 1` in the same `SET` list — depends on whether the
 * `CASE` sees the pre- or post-increment value. MySQL evaluates `SET` left to
 * right, but the ORM decides that order, so the behaviour is not ours to rely
 * on: the first version of this function locked accounts at 9 failures instead
 * of 10, which the verification run caught.
 *
 * Both statements are still race-safe. The increment is atomic, so two
 * concurrent failures cannot both read the same counter; and the lock is a
 * conditional UPDATE that re-reads the committed count, so it is idempotent —
 * applying it twice just re-arms the same window. They run in one transaction
 * so a crash between them cannot leave a counted failure unlocked.
 */
export async function registerAccountFailure(userId: number): Promise<void> {
  await db.transaction(async (tx) => {
    await tx
      .update(adminUsers)
      .set({ failedLoginCount: sql`${adminUsers.failedLoginCount} + 1` })
      .where(eq(adminUsers.id, userId));

    await tx
      .update(adminUsers)
      .set({
        lockedUntil: sql`DATE_ADD(UTC_TIMESTAMP(), INTERVAL ${Math.floor(LOCKOUT_MS / 1000)} SECOND)`,
      })
      .where(
        and(
          eq(adminUsers.id, userId),
          gte(adminUsers.failedLoginCount, LOCKOUT_AFTER_FAILURES),
        ),
      );
  });
}

export async function clearAccountFailures(userId: number): Promise<void> {
  await db
    .update(adminUsers)
    .set({ failedLoginCount: 0, lockedUntil: null, lastLoginAt: new Date() })
    .where(eq(adminUsers.id, userId));
}

/** Keeps the attempts table from growing forever when no cron runner exists. */
export async function pruneLoginAttempts(): Promise<void> {
  await db
    .delete(adminLoginAttempts)
    .where(lt(adminLoginAttempts.attemptedAt, new Date(Date.now() - 24 * 60 * 60 * 1000)));
}

export const throttleLimits = {
  WINDOW_MS,
  MAX_PER_IP,
  MAX_PER_EMAIL,
  LOCKOUT_AFTER_FAILURES,
  LOCKOUT_MS,
} as const;
