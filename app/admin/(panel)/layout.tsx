import { AdminShell } from "@/components/admin/admin-shell";
import { requireAdmin } from "@/lib/auth/guard";

import { logoutAction } from "../actions";

/**
 * Gate for every authenticated admin screen.
 *
 * `requireAdmin()` runs on the server on every request to this subtree — this,
 * not the proxy redirect, is the authorisation boundary. Nested pages that need
 * more than "any admin" call it again with a role.
 */
export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const { user } = await requireAdmin();

  return (
    <AdminShell
      user={{ name: user.name, email: user.email, role: user.role }}
      logoutAction={logoutAction}
    >
      {children}
    </AdminShell>
  );
}
