import "server-only";

import { cache } from "react";
import { cookies, headers } from "next/headers";
import { and, eq, gt, isNull, lt, or, sql } from "drizzle-orm";

import { db } from "@/lib/db";
import { adminSessions, adminUsers, type AdminUser } from "@/lib/db/schema";
import { env } from "@/lib/env";
import { generateId, generateToken, keyedDigest } from "./crypto";

export const SESSION_COOKIE = "__Host-taxiyaa_admin_session";

/** Absolute lifetime. A session is never extended past this, only renewed. */
const SESSION_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours
/** Sliding idle window — a session unused for this long is dead. */
const IDLE_TTL_MS = 60 * 60 * 1000; // 1 hour
/** How stale `last_seen_at` may get before we pay for a write. */
const TOUCH_INTERVAL_MS = 5 * 60 * 1000;

export type SessionUser = Pick<
  AdminUser,
  "id" | "name" | "email" | "role" | "mustChangePassword"
>;

export type ActiveSession = {
  sessionId: string;
  user: SessionUser;
};

/**
 * Best-effort client IP.
 *
 * Only ever used hashed (rate-limit keys, audit rows). `x-forwarded-for` is
 * attacker-controlled unless a trusted proxy rewrites it, so this is treated as
 * a bucketing hint — never as an authorisation input.
 */
export async function getClientIp(): Promise<string> {
  const h = await headers();
  const forwarded = h.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first.slice(0, 64);
  }
  return h.get("x-real-ip")?.slice(0, 64) ?? "unknown";
}

export async function getClientIpHash(): Promise<string> {
  return keyedDigest(await getClientIp());
}

export async function getUserAgent(): Promise<string | null> {
  const h = await headers();
  return h.get("user-agent")?.slice(0, 255) ?? null;
}

/**
 * Issues a fresh session and sets the cookie.
 *
 * The cookie carries `<sessionId>.<secret>`; only an HMAC of the secret is
 * stored, so a database leak cannot be replayed as a login. The `__Host-`
 * prefix is enforced by the browser: the cookie must be Secure, path `/`, and
 * carry no Domain attribute — which means a compromised sibling subdomain
 * cannot overwrite it.
 */
export async function createSession(userId: number): Promise<void> {
  const sessionId = generateId();
  const secret = generateToken();
  const now = new Date();

  await db.insert(adminSessions).values({
    id: sessionId,
    tokenHash: keyedDigest(secret),
    adminUserId: userId,
    ipHash: await getClientIpHash(),
    userAgent: await getUserAgent(),
    createdAt: now,
    lastSeenAt: now,
    expiresAt: new Date(now.getTime() + SESSION_TTL_MS),
  });

  const jar = await cookies();
  jar.set(SESSION_COOKIE, `${sessionId}.${secret}`, {
    httpOnly: true,
    // `__Host-` requires Secure. On plain-HTTP localhost browsers accept it
    // anyway; everywhere else the panel must be served over HTTPS.
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  });
}

/**
 * Resolves the current session from the cookie.
 *
 * Deliberately does every check in the database rather than trusting a signed
 * token: a revoked session, a deactivated account or a role change takes effect
 * on the very next request instead of when a JWT happens to expire.
 *
 * `cache()` dedupes this within a single render pass, so a layout, a page and a
 * Server Action in the same request share one query.
 */
export const getSession = cache(async (): Promise<ActiveSession | null> => {
  const jar = await cookies();
  const raw = jar.get(SESSION_COOKIE)?.value;
  if (!raw) return null;

  const separator = raw.indexOf(".");
  if (separator <= 0) return null;
  const sessionId = raw.slice(0, separator);
  const secret = raw.slice(separator + 1);
  if (!sessionId || !secret) return null;

  const now = new Date();
  const idleCutoff = new Date(now.getTime() - IDLE_TTL_MS);

  const rows = await db
    .select({
      sessionId: adminSessions.id,
      lastSeenAt: adminSessions.lastSeenAt,
      userId: adminUsers.id,
      name: adminUsers.name,
      email: adminUsers.email,
      role: adminUsers.role,
      mustChangePassword: adminUsers.mustChangePassword,
      isActive: adminUsers.isActive,
      totpEnabledAt: adminUsers.totpEnabledAt,
    })
    .from(adminSessions)
    .innerJoin(adminUsers, eq(adminUsers.id, adminSessions.adminUserId))
    .where(
      and(
        // Look the row up by its token hash, not by id: an attacker who knows a
        // session id still cannot select the row without the secret.
        eq(adminSessions.tokenHash, keyedDigest(secret)),
        eq(adminSessions.id, sessionId),
        isNull(adminSessions.revokedAt),
        gt(adminSessions.expiresAt, now),
        gt(adminSessions.lastSeenAt, idleCutoff),
      ),
    )
    .limit(1);

  const row = rows[0];
  if (!row) return null;

  if (!row.isActive || !row.totpEnabledAt) {
    // Account disabled while signed in, or a session issued before MFA was
    // mandatory / after an MFA reset (ADMIN-01) — kill it immediately.
    await revokeSession(row.sessionId);
    return null;
  }

  if (now.getTime() - row.lastSeenAt.getTime() > TOUCH_INTERVAL_MS) {
    await db
      .update(adminSessions)
      .set({ lastSeenAt: now })
      .where(eq(adminSessions.id, row.sessionId));
  }

  return {
    sessionId: row.sessionId,
    user: {
      id: row.userId,
      name: row.name,
      email: row.email,
      role: row.role,
      mustChangePassword: row.mustChangePassword,
    },
  };
});

export async function revokeSession(sessionId: string): Promise<void> {
  await db
    .update(adminSessions)
    .set({ revokedAt: new Date() })
    .where(and(eq(adminSessions.id, sessionId), isNull(adminSessions.revokedAt)));
}

/** Used after a password change or a role change — everything else is cut off. */
export async function revokeAllSessionsForUser(
  userId: number,
  exceptSessionId?: string,
): Promise<void> {
  const conditions = [eq(adminSessions.adminUserId, userId), isNull(adminSessions.revokedAt)];
  if (exceptSessionId) {
    conditions.push(sql`${adminSessions.id} <> ${exceptSessionId}`);
  }
  await db.update(adminSessions).set({ revokedAt: new Date() }).where(and(...conditions));
}

export async function clearSessionCookie(): Promise<void> {
  const jar = await cookies();
  jar.set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

/**
 * Housekeeping: drop sessions that are expired, idled out or revoked long ago.
 * Called opportunistically on sign-in so the table cannot grow without bound
 * even with no cron runner configured.
 */
export async function pruneExpiredSessions(): Promise<void> {
  const now = new Date();
  const idleCutoff = new Date(now.getTime() - IDLE_TTL_MS);
  const revokedCutoff = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  await db
    .delete(adminSessions)
    .where(
      or(
        lt(adminSessions.expiresAt, now),
        lt(adminSessions.lastSeenAt, idleCutoff),
        lt(adminSessions.revokedAt, revokedCutoff),
      ),
    );
}

export const sessionTtl = { SESSION_TTL_MS, IDLE_TTL_MS } as const;
export const isSecureContext = env.isProduction;
