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

  await recordLoginAttempt(email, ipHash, true);
  await clearAccountFailures(user.id);
  await createSession(user.id);
  await recordAudit({ action: "auth.login", adminUserId: user.id, actorEmail: email });

  // Opportunistic housekeeping; failures here must not block the sign-in.
  void pruneExpiredSessions().catch(() => {});
  void pruneLoginAttempts().catch(() => {});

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
