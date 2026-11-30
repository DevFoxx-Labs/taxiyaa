import type { Metadata } from "next";
import Link from "next/link";
import { Call02Icon, PaintBoardIcon, ShieldKeyIcon } from "@hugeicons/core-free-icons";

import { Icon } from "@/components/admin/icon";
import { PageHeader } from "@/components/admin/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { requireAdmin } from "@/lib/auth/guard";
import { getSettings } from "@/lib/settings/service";

export const metadata: Metadata = { title: "Dashboard" };

const SHORTCUTS = [
  {
    href: "/admin/settings/contact",
    icon: Call02Icon,
    title: "Contact details",
    description: "Phone numbers, WhatsApp, email and the registered address shown on the site.",
  },
  {
    href: "/admin/settings/branding",
    icon: PaintBoardIcon,
    title: "Branding",
    description: "Logo, favicon, Apple touch icon and the theme colours.",
  },
  {
    href: "/admin/activity",
    icon: ShieldKeyIcon,
    title: "Activity log",
    description: "Who signed in and what they changed, with timestamps.",
    role: "super_admin" as const,
  },
];

export default async function AdminDashboardPage() {
  const { user } = await requireAdmin();
  const contact = await getSettings("contact");

  const shortcuts = SHORTCUTS.filter((item) => !item.role || item.role === user.role);

  return (
    <>
      <PageHeader
        title={`Welcome back, ${user.name.split(" ")[0]}`}
        description="Everything you change here goes live on taxiyaa.com immediately."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Published phone numbers</CardDescription>
            <CardTitle className="text-2xl">{contact.phones.length}</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            {contact.phones.map((phone) => phone.display).join(" · ")}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>WhatsApp numbers</CardDescription>
            <CardTitle className="text-2xl">{contact.whatsapp.length}</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            {contact.whatsapp.length > 0
              ? contact.whatsapp.map((entry) => entry.e164).join(" · ")
              : "None configured yet."}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Support email</CardDescription>
            <CardTitle className="truncate text-base">{contact.supportEmail}</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            {contact.address.locality}, {contact.address.region} {contact.address.postalCode}
          </CardContent>
        </Card>
      </div>

      <h3 className="mt-8 mb-3 text-sm font-semibold text-foreground">Manage</h3>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {shortcuts.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex items-start gap-3 rounded-lg border border-border bg-card p-4 transition-colors outline-none hover:border-primary/50 hover:bg-accent/40 focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon icon={item.icon} size={18} />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-medium text-foreground">{item.title}</span>
              <span className="mt-0.5 block text-xs text-muted-foreground">{item.description}</span>
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
