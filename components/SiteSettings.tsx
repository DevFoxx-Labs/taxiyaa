import { getSettings } from "@/lib/settings/service";

import { SiteSettingsClientProvider } from "./SiteSettingsProvider";

/**
 * Server wrapper that loads the admin-managed settings once per page render and
 * hands them to the client provider. Every public page tree is wrapped in this,
 * so a phone number lives in exactly one place.
 */
export default async function SiteSettings({ children }: { children: React.ReactNode }) {
  const [contact, branding] = await Promise.all([
    getSettings("contact"),
    getSettings("branding"),
  ]);

  return (
    <SiteSettingsClientProvider value={{ contact, branding }}>{children}</SiteSettingsClientProvider>
  );
}
