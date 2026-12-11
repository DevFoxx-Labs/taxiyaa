import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { readRecoveryFlash } from "@/lib/auth/mfa";
import { getSession } from "@/lib/auth/session";
import { RecoveryCodesView } from "./recovery-codes-view";

export const metadata: Metadata = {
  title: "Save your recovery codes",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

/**
 * Shown once, straight after two-step sign-in is set up. The codes come from a
 * short-lived sealed cookie bound to this admin; without a session, or once
 * the codes were acknowledged or expired, there is nothing to show.
 */
export default async function RecoveryCodesPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const { next } = await searchParams;
  const nextPath = typeof next === "string" && next.startsWith("/admin") && !next.startsWith("//") ? next : "/admin";

  const codes = await readRecoveryFlash(session.user.id);
  // Already acknowledged or expired: new codes can be made on My account.
  if (!codes) redirect(nextPath);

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
          <h1 className="text-xl font-semibold text-foreground">Save your recovery codes</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Two-step sign-in is on. Keep these somewhere safe, such as a password manager.
          </p>
        </div>
        <RecoveryCodesView codes={codes} nextPath={nextPath} />
      </div>
    </div>
  );
}
