import type { Metadata } from "next";
import { and, desc, eq, gt, isNull } from "drizzle-orm";

import { PageHeader } from "@/components/admin/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { requireAdmin } from "@/lib/auth/guard";
import { db } from "@/lib/db";
import { adminSessions } from "@/lib/db/schema";

import { ChangePasswordForm, SignOutOtherSessions } from "./account-forms";

export const metadata: Metadata = { title: "My account" };

export default async function AccountPage() {
  const { user, sessionId } = await requireAdmin();

  const sessions = await db
    .select({
      id: adminSessions.id,
      userAgent: adminSessions.userAgent,
      createdAt: adminSessions.createdAt,
      lastSeenAt: adminSessions.lastSeenAt,
    })
    .from(adminSessions)
    .where(
      and(
        eq(adminSessions.adminUserId, user.id),
        isNull(adminSessions.revokedAt),
        gt(adminSessions.expiresAt, new Date()),
      ),
    )
    .orderBy(desc(adminSessions.lastSeenAt))
    .limit(20);

  return (
    <>
      <PageHeader title="My account" description={`${user.name} · ${user.email}`} />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardContent className="pt-6">
            <h3 className="mb-1 text-sm font-semibold text-foreground">Change password</h3>
            <p className="mb-4 text-xs text-muted-foreground">
              At least 12 characters with upper and lower case, a digit and a symbol. Changing it
              signs out every other device.
            </p>
            <ChangePasswordForm />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h3 className="mb-1 text-sm font-semibold text-foreground">Active sessions</h3>
            <p className="mb-4 text-xs text-muted-foreground">
              Sessions expire 8 hours after sign-in, or after 1 hour of inactivity. Browsers are
              identified by their user-agent string; IP addresses are stored hashed and are not
              shown.
            </p>

            <ul className="divide-y divide-border">
              {sessions.map((session) => (
                <li key={session.id} className="flex items-start justify-between gap-3 py-2.5">
                  <div className="min-w-0">
                    <p className="truncate text-xs text-foreground">
                      {session.userAgent ?? "Unknown browser"}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      Last active{" "}
                      {session.lastSeenAt.toLocaleString("en-IN", {
                        timeZone: "Asia/Kolkata",
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </p>
                  </div>
                  {session.id === sessionId && (
                    <Badge variant="secondary" className="shrink-0">
                      This device
                    </Badge>
                  )}
                </li>
              ))}
            </ul>

            {sessions.length > 1 && (
              <div className="mt-4">
                <SignOutOtherSessions />
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
