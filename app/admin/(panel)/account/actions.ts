"use server";

import { eq } from "drizzle-orm";

import { recordAudit } from "@/lib/audit";
import { hashPassword, verifyPassword } from "@/lib/auth/crypto";
import { assertSameOrigin, requireAdmin } from "@/lib/auth/guard";
import { regenerateRecoveryCodes, verifyCodeForUser } from "@/lib/auth/mfa";
import { getClientIpHash, revokeAllSessionsForUser } from "@/lib/auth/session";
import { checkLoginThrottle, recordLoginAttempt } from "@/lib/auth/throttle";
import { db } from "@/lib/db";
import { adminUsers } from "@/lib/db/schema";
import { passwordSchema } from "@/app/admin/login/schema";

export type PasswordState = {
  ok?: true;
  error?: string;
  fieldErrors?: { currentPassword?: string; newPassword?: string; confirmPassword?: string };
};

export async function changePasswordAction(
  _previous: PasswordState | undefined,
  formData: FormData,
): Promise<PasswordState> {
  await assertSameOrigin();
  const { user, sessionId } = await requireAdmin();

  const currentPassword = String(formData.get("currentPassword") ?? "");
  const newPassword = String(formData.get("newPassword") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");

  if (!currentPassword) {
    return { fieldErrors: { currentPassword: "Enter your current password" } };
  }

  const checked = passwordSchema.safeParse(newPassword);
  if (!checked.success) {
    return { fieldErrors: { newPassword: checked.error.issues[0]?.message } };
  }
  if (newPassword !== confirmPassword) {
    return { fieldErrors: { confirmPassword: "The two passwords do not match" } };
  }
  if (newPassword === currentPassword) {
    return { fieldErrors: { newPassword: "Choose a password you have not used here before" } };
  }

  const rows = await db
    .select({ passwordHash: adminUsers.passwordHash })
    .from(adminUsers)
    .where(eq(adminUsers.id, user.id))
    .limit(1);

  // Re-authenticating with the current password is what stops a hijacked
  // session (or a borrowed, unlocked laptop) from taking the account over.
  if (!rows[0] || !(await verifyPassword(currentPassword, rows[0].passwordHash))) {
    await recordAudit({
      action: "auth.login_failed",
      adminUserId: user.id,
      actorEmail: user.email,
      metadata: { reason: "password_change_reauth" },
    });
    return { fieldErrors: { currentPassword: "That is not your current password" } };
  }

  const now = new Date();
  await db
    .update(adminUsers)
    .set({
      passwordHash: await hashPassword(newPassword),
      passwordChangedAt: now,
      mustChangePassword: false,
      failedLoginCount: 0,
      lockedUntil: null,
    })
    .where(eq(adminUsers.id, user.id));

  // Every other session is cut off: if the password was changed because it may
  // have leaked, leaving old cookies alive would defeat the point. The current
  // session is kept so the admin is not logged out of the page they are on.
  await revokeAllSessionsForUser(user.id, sessionId);

  await recordAudit({
    action: "auth.password_changed",
    adminUserId: user.id,
    actorEmail: user.email,
    metadata: { otherSessionsRevoked: true },
  });

  return { ok: true };
}

export type RecoveryCodesState = { error?: string; codes?: string[] };

/**
 * Issues a new set of recovery codes (the old ones stop working). Requires a
 * current authenticator code, so a hijacked session alone cannot mint codes
 * that would survive the session being revoked.
 */
export async function regenerateRecoveryCodesAction(
  _previous: RecoveryCodesState | undefined,
  formData: FormData,
): Promise<RecoveryCodesState> {
  await assertSameOrigin();
  const { user } = await requireAdmin();

  const ipHash = await getClientIpHash();
  const throttle = await checkLoginThrottle(user.email, ipHash);
  if (!throttle.allowed) {
    return { error: "Too many attempts. Try again in about 15 minutes." };
  }

  const code = String(formData.get("code") ?? "").replace(/\s/g, "").slice(0, 6);
  if (!(await verifyCodeForUser(user.id, code))) {
    await recordLoginAttempt(user.email, ipHash, false);
    await recordAudit({
      action: "auth.mfa_failed",
      adminUserId: user.id,
      actorEmail: user.email,
      metadata: { purpose: "regenerate_recovery_codes" },
    });
    return { error: "That code is not valid. Wait for the next code and try again." };
  }

  const codes = await regenerateRecoveryCodes(user.id);
  await recordAudit({ action: "auth.recovery_codes_regenerated", adminUserId: user.id, actorEmail: user.email });
  return { codes };
}

export async function signOutOtherSessionsAction(): Promise<void> {
  await assertSameOrigin();
  const { user, sessionId } = await requireAdmin();
  await revokeAllSessionsForUser(user.id, sessionId);
  await recordAudit({
    action: "auth.logout",
    adminUserId: user.id,
    actorEmail: user.email,
    metadata: { scope: "other_sessions" },
  });
}
