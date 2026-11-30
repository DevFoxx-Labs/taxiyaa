import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { getSession } from "@/lib/auth/session";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

/**
 * Never prerendered and never cached: the page branches on the session cookie.
 */
export const dynamic = "force-dynamic";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  // Already signed in? Don't show a login form — go to the panel.
  if (await getSession()) redirect("/admin");

  const { next } = await searchParams;

  // The raw query value is passed through to a hidden field but is validated
  // again inside the action before any redirect uses it (open-redirect guard).
  const nextPath = typeof next === "string" && next.startsWith("/admin") ? next : "/admin";

  return (
    <div className="admin-surface flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <span
            className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-primary text-xl font-black text-primary-foreground"
            aria-hidden
          >
            T
          </span>
          <h1 className="text-xl font-semibold text-foreground">Taxiyaa Admin</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Sign in to manage the platform.
          </p>
        </div>

        <LoginForm nextPath={nextPath} />

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Authorised staff only. Sign-in attempts are logged.
        </p>
      </div>
    </div>
  );
}
