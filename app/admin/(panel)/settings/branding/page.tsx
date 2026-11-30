import type { Metadata } from "next";

import { PageHeader } from "@/components/admin/page-header";
import { requireAdmin } from "@/lib/auth/guard";
import { getSettings } from "@/lib/settings/service";

import { BrandingSettingsForm } from "./branding-form";

export const metadata: Metadata = { title: "Branding" };

export default async function BrandingSettingsPage() {
  await requireAdmin();
  const branding = await getSettings("branding");

  return (
    <>
      <PageHeader
        title="Branding"
        description="Logo, favicon, Apple touch icon and theme colours. Uploads are stored outside the web root and served through /api/media with a fixed content type."
      />
      <BrandingSettingsForm initial={branding} />
    </>
  );
}
