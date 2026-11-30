import type { Metadata } from "next";
import { desc, eq } from "drizzle-orm";

import { PageHeader } from "@/components/admin/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { requireAdmin } from "@/lib/auth/guard";
import { db } from "@/lib/db";
import { adminAuditLogs, adminUsers } from "@/lib/db/schema";

export const metadata: Metadata = { title: "Activity log" };

const PAGE_SIZE = 100;

const ACTION_LABELS: Record<string, { label: string; tone: "default" | "secondary" | "destructive" }> = {
  "auth.login": { label: "Signed in", tone: "secondary" },
  "auth.login_failed": { label: "Failed sign-in", tone: "destructive" },
  "auth.login_blocked": { label: "Blocked sign-in", tone: "destructive" },
  "auth.logout": { label: "Signed out", tone: "secondary" },
  "auth.password_changed": { label: "Password changed", tone: "default" },
  "settings.updated": { label: "Settings updated", tone: "default" },
  "settings.asset_uploaded": { label: "Asset uploaded", tone: "default" },
};

/**
 * Read-only view of the append-only audit trail.
 *
 * Super-admin only, and re-checked here rather than relying on the sidebar
 * hiding the link. Nothing on this page can modify a row — the trail is
 * evidence, so it has no edit or delete affordance at all.
 */
export default async function ActivityLogPage() {
  await requireAdmin({ role: "super_admin" });

  const rows = await db
    .select({
      id: adminAuditLogs.id,
      action: adminAuditLogs.action,
      target: adminAuditLogs.target,
      metadata: adminAuditLogs.metadata,
      actorEmail: adminAuditLogs.actorEmail,
      actorName: adminUsers.name,
      createdAt: adminAuditLogs.createdAt,
    })
    .from(adminAuditLogs)
    .leftJoin(adminUsers, eq(adminUsers.id, adminAuditLogs.adminUserId))
    .orderBy(desc(adminAuditLogs.id))
    .limit(PAGE_SIZE);

  return (
    <>
      <PageHeader
        title="Activity log"
        description={`The ${PAGE_SIZE} most recent admin and sign-in events. IP addresses are stored hashed, and no passwords, tokens or setting values are recorded here.`}
      />

      <Card>
        <CardContent className="p-0">
          {rows.length === 0 ? (
            <p className="p-6 text-sm text-muted-foreground">Nothing recorded yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-44">When (IST)</TableHead>
                    <TableHead className="w-40">Event</TableHead>
                    <TableHead>Who</TableHead>
                    <TableHead>Details</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((row) => {
                    const meta = ACTION_LABELS[row.action] ?? {
                      label: row.action,
                      tone: "secondary" as const,
                    };
                    return (
                      <TableRow key={row.id}>
                        <TableCell className="text-xs whitespace-nowrap text-muted-foreground">
                          {row.createdAt.toLocaleString("en-IN", {
                            timeZone: "Asia/Kolkata",
                            dateStyle: "medium",
                            timeStyle: "short",
                          })}
                        </TableCell>
                        <TableCell>
                          <Badge variant={meta.tone}>{meta.label}</Badge>
                        </TableCell>
                        <TableCell className="text-xs">
                          {row.actorName ?? row.actorEmail ?? "—"}
                        </TableCell>
                        <TableCell className="max-w-[28rem] text-xs text-muted-foreground">
                          {describe(row.target, row.metadata)}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </>
  );
}

/**
 * Renders the metadata JSON as plain text.
 *
 * Everything goes through React's normal text escaping — the audit metadata is
 * partly attacker-influenced (a failed sign-in records the submitted email), so
 * it is never injected as HTML.
 */
function describe(target: string | null, metadata: unknown): string {
  const parts: string[] = [];
  if (target) parts.push(target);

  if (metadata && typeof metadata === "object") {
    const record = metadata as Record<string, unknown>;
    if (Array.isArray(record.changed)) {
      parts.push(`changed: ${record.changed.join(", ")}`);
    }
    if (typeof record.reason === "string") parts.push(`reason: ${record.reason}`);
    if (typeof record.path === "string") parts.push(record.path);
  }

  return parts.join(" · ") || "—";
}
