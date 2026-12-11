"use server";

import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";

import { recordAudit } from "@/lib/audit";
import { fakeVerifyDelay, verifyPassword } from "@/lib/auth/crypto";
import { assertSameOrigin } from "@/lib/auth/guard";
import {
  clearSessionCookie,
  createSession,
  getClientIpHash,
  getSession,
  pruneExpiredSessions,
  revokeSession,
} from "@/lib/auth/session";
import {
  checkLoginThrottle,
  clearAccountFailures,
  lockoutRemaining,
  pruneLoginAttempts,
  recordLoginAttempt,
  registerAccountFailure,
} from "@/lib/auth/throttle";
import {
  MAX_CHALLENGE_ATTEMPTS,
  clearChallengeCookie,
  clearRecoveryFlash,
  completeEnrolment,
  setRecoveryFlash,
  pruneChallenges,
  readChallenge,
  remainingRecoveryCodes,
  spendAttempt,
  startChallenge,
  verifyLoginCode,
  verifyRecoveryCode,
} from "@/lib/auth/mfa";
import { db } from "@/lib/db";
import { adminUsers } from "@/lib/db/schema";
import { loginSchema } from "./login/schema";

export type LoginState = {
  error?: string;
  fieldErrors?: { email?: string; password?: string };
};

/**
 * One generic failure message for every rejected sign-in.
 *
 * "No such user", "wrong password", "account disabled" and "account locked"
 * are deliberately indistinguishable, so the form cannot be used to work out
 * which email addresses are admins or which ones are currently locked.
 */
const GENERIC_FAILURE = "Those credentials are not valid.";

/**
 * Only accepts an internal, absolute-path redirect target. Without this a
 * crafted `?next=//evil.example` turns our own login into an open redirect
 * that lands a freshly-authenticated admin on an attacker's page.
 */
function safeRedirectTarget(raw: FormDataEntryValue | null): string {
  if (typeof raw !== "string") return "/admin";
  if (!raw.startsWith("/admin")) return "/admin";
  if (raw.startsWith("//") || raw.includes("\\") || raw.includes("://")) return "/admin";
  return raw;
}

export async function loginAction(
  _previous: LoginState | undefined,
  formData: FormData,
): Promise<LoginState> {
  await assertSameOrigin();

  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    const fieldErrors: LoginState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (key === "email" || key === "password") fieldErrors[key] ??= issue.message;
    }
    return { fieldErrors };
  }

  const email = parsed.data.email.toLowerCase();
  const ipHash = await getClientIpHash();

  const throttle = await checkLoginThrottle(email, ipHash);
  if (!throttle.allowed) {
    await recordAudit({
      action: "auth.login_blocked",
      actorEmail: email,
      metadata: { reason: "throttled" },
    });
    return {
      error: `Too many sign-in attempts. Try again in about ${Math.ceil(
        throttle.retryAfterSeconds / 60,
      )} minutes.`,
    };
  }

  const rows = await db
    .select({
      id: adminUsers.id,
      email: adminUsers.email,
      passwordHash: adminUsers.passwordHash,
      isActive: adminUsers.isActive,
      lockedUntil: adminUsers.lockedUntil,
      totpEnabledAt: adminUsers.totpEnabledAt,
    })
    .from(adminUsers)
    .where(eq(adminUsers.email, email))
    .limit(1);

  const user = rows[0];

  if (!user) {
    // Burn comparable CPU so an unknown email does not answer faster than a
    // wrong password (timing-based user enumeration).
    await fakeVerifyDelay();
    await recordLoginAttempt(email, ipHash, false);
    await recordAudit({ action: "auth.login_failed", actorEmail: email, metadata: { reason: "unknown" } });
    return { error: GENERIC_FAILURE };
  }

  if (lockoutRemaining(user.lockedUntil) > 0) {
    await recordLoginAttempt(email, ipHash, false);
    await recordAudit({
      action: "auth.login_blocked",
      adminUserId: user.id,
      actorEmail: email,
      metadata: { reason: "locked" },
    });
    return { error: GENERIC_FAILURE };
  }

  const passwordOk = await verifyPassword(parsed.data.password, user.passwordHash);

  // The password is checked before the active flag so that a disabled account
  // and a wrong password cost the same time and return the same message.
  if (!passwordOk || !user.isActive) {
    await recordLoginAttempt(email, ipHash, false);
    if (!passwordOk) await registerAccountFailure(user.id);
    await recordAudit({
      action: "auth.login_failed",
      adminUserId: user.id,
      actorEmail: email,
      metadata: { reason: passwordOk ? "inactive" : "bad_password" },
    });
    return { error: GENERIC_FAILURE };
  }

  // The password is right, but that alone never yields a session (ADMIN-01).
  // Failure counters are NOT cleared yet: wrong authenticator codes keep
  // counting towards the same lockout until the second step succeeds.
  await startChallenge(user.id, Boolean(user.totpEnabledAt));
  await recordAudit({
    action: "auth.mfa_challenge",
    adminUserId: user.id,
    actorEmail: email,
    metadata: { purpose: user.totpEnabledAt ? "verify" : "enroll" },
  });

  // Opportunistic housekeeping; failures here must not block the sign-in.
  void pruneExpiredSessions().catch(() => {});
  void pruneLoginAttempts().catch(() => {});
  void pruneChallenges().catch(() => {});

  const next = safeRedirectTarget(formData.get("next"));
  redirect(next === "/admin" ? "/admin/login/mfa" : `/admin/login/mfa?next=${encodeURIComponent(next)}`);
}

export type MfaState = {
  error?: string;
};

const GENERIC_CODE_FAILURE = "That code is not valid. Check the app and try again.";

/**
 * Second sign-in step: an authenticator code, a recovery code, or (first
 * sign-in) the code that confirms a newly scanned authenticator.
 */
export async function mfaAction(_previous: MfaState | undefined, formData: FormData): Promise<MfaState> {
  await assertSameOrigin();

  const challenge = await readChallenge();
  if (!challenge) {
    await clearChallengeCookie();
    redirect("/admin/login");
  }

  const ipHash = await getClientIpHash();
  const throttle = await checkLoginThrottle(challenge.email, ipHash);
  if (!throttle.allowed || lockoutRemaining(challenge.lockedUntil) > 0) {
    await recordAudit({
      action: "auth.login_blocked",
      adminUserId: challenge.userId,
      actorEmail: challenge.email,
      metadata: { reason: "throttled", step: "mfa" },
    });
    await clearChallengeCookie();
    redirect("/admin/login");
  }

  const mode = formData.get("mode") === "recovery" ? "recovery" : "totp";
  const rawCode = String(formData.get("code") ?? "").slice(0, 32);
  const code = mode === "totp" ? rawCode.replace(/\s/g, "") : rawCode;

  // Spend the attempt first, so parallel guesses cannot exceed the limit.
  if (!(await spendAttempt(challenge.id))) {
    await clearChallengeCookie();
    redirect("/admin/login");
  }

  let ok = false;
  let recoveryCodes: string[] | undefined;
  if (challenge.purpose === "enroll") {
    recoveryCodes = (await completeEnrolment(challenge, code)) ?? undefined;
    ok = Boolean(recoveryCodes);
  } else if (mode === "recovery") {
    ok = await verifyRecoveryCode(challenge, code);
  } else {
    ok = await verifyLoginCode(challenge, code);
  }

  if (!ok) {
    await recordLoginAttempt(challenge.email, ipHash, false);
    await registerAccountFailure(challenge.userId);
    await recordAudit({
      action: "auth.mfa_failed",
      adminUserId: challenge.userId,
      actorEmail: challenge.email,
      metadata: { purpose: challenge.purpose, mode },
    });
    const left = MAX_CHALLENGE_ATTEMPTS - challenge.attempts - 1;
    if (left <= 0) {
      await clearChallengeCookie();
      redirect("/admin/login");
    }
    return { error: `${GENERIC_CODE_FAILURE} ${left} attempt${left === 1 ? "" : "s"} left.` };
  }

  await recordLoginAttempt(challenge.email, ipHash, true);
  await clearAccountFailures(challenge.userId);
  await clearChallengeCookie();
  await createSession(challenge.userId);

  if (challenge.purpose === "enroll") {
    await recordAudit({ action: "auth.mfa_enrolled", adminUserId: challenge.userId, actorEmail: challenge.email });
  }
  if (mode === "recovery") {
    await recordAudit({
      action: "auth.recovery_code_used",
      adminUserId: challenge.userId,
      actorEmail: challenge.email,
      metadata: { remaining: await remainingRecoveryCodes(challenge.userId) },
    });
  }
  await recordAudit({
    action: "auth.login",
    adminUserId: challenge.userId,
    actorEmail: challenge.email,
    metadata: { factor: challenge.purpose === "enroll" ? "totp_enrolment" : mode },
  });

  const next = safeRedirectTarget(formData.get("next"));
  if (recoveryCodes) {
    // Shown once on their own page before the admin moves on (see
    // setRecoveryFlash for why they cannot be returned from this action).
    await setRecoveryFlash(challenge.userId, recoveryCodes);
    redirect(
      next === "/admin"
        ? "/admin/login/recovery-codes"
        : `/admin/login/recovery-codes?next=${encodeURIComponent(next)}`,
    );
  }
  redirect(next);
}

/** "I have saved them" on the recovery-codes page: forget the codes, move on. */
export async function acknowledgeRecoveryCodesAction(formData: FormData): Promise<void> {
  await assertSameOrigin();
  await clearRecoveryFlash();
  redirect(safeRedirectTarget(formData.get("next")));
}

export async function logoutAction(): Promise<void> {
  await assertSameOrigin();

  const session = await getSession();
  if (session) {
    await revokeSession(session.sessionId);
    await recordAudit({
      action: "auth.logout",
      adminUserId: session.user.id,
      actorEmail: session.user.email,
    });
  }

  await clearSessionCookie();
  redirect("/admin/login");
}
