import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { readChallenge, pendingSecret } from "@/lib/auth/mfa";
import { getSession } from "@/lib/auth/session";
import { groupSecret, otpauthUri } from "@/lib/auth/totp";
import { MfaForm } from "./mfa-form";

export const metadata: Metadata = {
  title: "Verify sign-in",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

/**
 * Second sign-in step (ADMIN-01). Reachable only with a live challenge cookie,
 * which the password step issues; anything else goes back to the password.
 */
export default async function MfaPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  if (await getSession()) redirect("/admin");

  const challenge = await readChallenge();
  if (!challenge) redirect("/admin/login");

  const { next } = await searchParams;
  const nextPath = typeof next === "string" && next.startsWith("/admin") ? next : "/admin";

  let setup: { key: string; uri: string } | undefined;
  if (challenge.purpose === "enroll") {
    const secret = pendingSecret(challenge);
    if (!secret) redirect("/admin/login");
    setup = { key: groupSecret(secret), uri: otpauthUri(secret, challenge.email) };
  }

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
          <h1 className="text-xl font-semibold text-foreground">
            {setup ? "Set up two-step sign-in" : "Two-step sign-in"}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {setup
              ? "Every admin account needs an authenticator app. This takes a minute."
              : "Enter the 6-digit code from your authenticator app."}
          </p>
        </div>

        <MfaForm purpose={challenge.purpose} setup={setup} nextPath={nextPath} />

        <p className="mt-6 text-center text-xs text-muted-foreground">
          <a href="/admin/login" className="underline underline-offset-4 hover:text-foreground">
            Start again with your password
          </a>
        </p>
      </div>
    </div>
  );
}
