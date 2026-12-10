import "server-only";

import { db } from "@/lib/db";
import { adminAuditLogs } from "@/lib/db/schema";
import { getClientIpHash, getUserAgent } from "@/lib/auth/session";

/**
 * Append-only security/admin trail.
 *
 * What goes in: who did what, to which target, when, from which hashed IP.
 * What never goes in: passwords, session tokens, raw IP addresses, or the
 * before/after value of anything secret. Settings changes record the *names*
 * of the fields that changed, not a diff of their contents.
 */

export type AuditAction =
  | "auth.login"
  | "auth.login_failed"
  | "auth.login_blocked"
  | "auth.logout"
  | "auth.password_changed"
  | "auth.mfa_challenge"
  | "auth.mfa_failed"
  | "auth.mfa_enrolled"
  | "auth.recovery_code_used"
  | "auth.recovery_codes_regenerated"
  | "auth.mfa_reset"
  | "settings.updated"
  | "settings.asset_uploaded";

export async function recordAudit(params: {
  action: AuditAction;
  adminUserId?: number | null;
  actorEmail?: string | null;
  target?: string | null;
  metadata?: Record<string, unknown> | null;
}): Promise<void> {
  try {
    await db.insert(adminAuditLogs).values({
      action: params.action,
      adminUserId: params.adminUserId ?? null,
      actorEmail: params.actorEmail ?? null,
      target: params.target ?? null,
      metadata: params.metadata ?? null,
      ipHash: await getClientIpHash(),
      userAgent: await getUserAgent(),
      createdAt: new Date(),
    });
  } catch (error) {
    // An audit write must never take down the action it is describing, but a
    // silent failure would be worse than useless — surface it in the logs.
    console.error("[audit] failed to record", params.action, error);
  }
}
