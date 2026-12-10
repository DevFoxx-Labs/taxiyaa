import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Edge-side request filter (Next 16 renamed Middleware to Proxy).
 *
 * Two jobs, and deliberately nothing else:
 *
 *  1. a **per-request CSP nonce** for admin pages, so the panel runs under a
 *     strict `script-src` without `unsafe-inline`;
 *  2. an **optimistic** redirect of signed-out visitors away from `/admin`.
 *
 * The redirect is a UX shortcut, not a security control — it only looks at
 * whether a cookie exists, never at whether it is valid. Real authorisation
 * happens in `requireAdmin()` on the server for every page and every action.
 * Next's own docs warn against treating Proxy as the authorisation layer, and
 * a cookie-presence check is exactly the kind of thing an attacker can forge.
 */

const SESSION_COOKIE = "__Host-taxiyaa_admin_session";

function buildCsp(nonce: string, isDev: boolean): string {
  const scriptSrc = isDev
    ? // Turbopack's dev runtime uses eval; this relaxation never ships.
      `'self' 'nonce-${nonce}' 'unsafe-eval' 'strict-dynamic'`
    : `'self' 'nonce-${nonce}' 'strict-dynamic'`;

  return [
    "default-src 'self'",
    `script-src ${scriptSrc}`,
    // Tailwind injects style elements; a nonce on them is not reliable across
    // React's style insertion, so styles stay on 'unsafe-inline'. Style
    // injection alone is not a script-execution vector here.
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "frame-src 'none'",
    "manifest-src 'self'",
    "upgrade-insecure-requests",
  ].join("; ");
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");

  if (!isAdmin) return NextResponse.next();

  // `/admin/login` and its second step `/admin/login/mfa` are reachable without
  // a session cookie; the MFA page checks its own challenge cookie.
  const isLoginRoute = pathname === "/admin/login" || pathname.startsWith("/admin/login/");
  const hasSessionCookie = Boolean(request.cookies.get(SESSION_COOKIE)?.value);

  if (!hasSessionCookie && !isLoginRoute) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    url.search = "";
    // `next` is validated again server-side before it is used; see login page.
    if (pathname !== "/admin") url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const csp = buildCsp(nonce, process.env.NODE_ENV !== "production");

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("content-security-policy", csp);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("content-security-policy", csp);
  // The admin panel must never be cached by a CDN or a shared proxy.
  response.headers.set("cache-control", "no-store, no-cache, must-revalidate, private");
  response.headers.set("x-robots-tag", "noindex, nofollow, noarchive");
  return response;
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
