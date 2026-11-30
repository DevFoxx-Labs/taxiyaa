import type { Metadata } from "next";

import { PageHeader } from "@/components/admin/page-header";
import { requireAdmin } from "@/lib/auth/guard";
import { getSettings } from "@/lib/settings/service";

import { ContactSettingsForm } from "./contact-form";

export const metadata: Metadata = { title: "Contact details" };

export default async function ContactSettingsPage() {
  await requireAdmin();
  const contact = await getSettings("contact");

  return (
    <>
      <PageHeader
        title="Contact details"
        description="Phone numbers, WhatsApp, email and the registered address. These feed the header, the footer, the contact section, the tel: links and the structured data Google reads."
      />
      <ContactSettingsForm initial={contact} />
    </>
  );
}
