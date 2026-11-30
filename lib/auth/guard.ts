import "server-only";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { env } from "@/lib/env";
import { getSession, type ActiveSession, type SessionUser } from "./session";

export type AdminRole = SessionUser["role"];

/**
 * Deny-by-default gate for every admin page and Server Action.
 *
 * Nothing in `app/admin` renders data without going through this — the proxy
 * redirect in `proxy.ts` is only a fast path for logged-out visitors and is
 * never the thing that actually enforces access.
 */
export async function requireAdmin(options?: { role?: AdminRole }): Promise<ActiveSession> {
  const session = await getSession();

  if (!session) {
    redirect("/admin/login");
  }

  if (options?.role === "super_admin" && session.user.role !== "super_admin") {
    // Same response as "does not exist": a plain admin learns nothing about
    // which super-admin-only screens are present.
    redirect("/admin");
  }

  return session;
}

/**
 * Non-redirecting variant for Server Actions, which should return a typed
 * error rather than throw a navigation.
 */
export async function getAdminOrNull(): Promise<ActiveSession | null> {
  return getSession();
}

/**
 * Same-origin check for mutating requests.
 *
 * Next.js already verifies the Origin header on Server Actions, so this is a
 * second, explicit layer: it fails closed when `Origin` is absent and only
 * accepts the configured APP_ORIGIN. `Sec-Fetch-Site` is checked too, which
 * blocks the form-POST shapes that do not send an Origin at all.
 */
export async function assertSameOrigin(): Promise<void> {
  const h = await headers();
  const origin = h.get("origin");
  const fetchSite = h.get("sec-fetch-site");

  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "none") {
    throw new Error("Cross-site request rejected.");
  }

  if (!origin) {
    // Modern browsers always send Origin on POST. A missing one means either a
    // non-browser client or a stripped header — both are refused.
    throw new Error("Missing Origin header.");
  }

  if (origin.replace(/\/$/, "") !== env.appOrigin) {
    throw new Error("Origin not allowed.");
  }
}
