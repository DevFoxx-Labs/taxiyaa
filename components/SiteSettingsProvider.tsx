"use client";

import { createContext, useContext } from "react";

import type { BrandingSettings, ContactSettings } from "@/lib/settings/schema";

/**
 * Makes the admin-managed contact and branding details available to the
 * interactive sections (Navbar, Hero, the booking modal).
 *
 * Server components read `getSettings()` directly; only components behind a
 * `"use client"` boundary need this, and a context keeps the numbers out of a
 * prop chain that would otherwise run through half a dozen layers.
 *
 * Nothing secret travels here — it is the same contact information the page
 * already prints in its HTML.
 */

export type PublicSiteSettings = {
  contact: ContactSettings;
  branding: BrandingSettings;
};

const SiteSettingsContext = createContext<PublicSiteSettings | null>(null);

export function SiteSettingsClientProvider({
  value,
  children,
}: {
  value: PublicSiteSettings;
  children: React.ReactNode;
}) {
  return <SiteSettingsContext.Provider value={value}>{children}</SiteSettingsContext.Provider>;
}

export function useSiteSettings(): PublicSiteSettings {
  const value = useContext(SiteSettingsContext);
  if (!value) {
    // Loud rather than silently rendering a page with no phone number on it.
    throw new Error("useSiteSettings must be used inside <SiteSettings>.");
  }
  return value;
}

/** The primary phone number, or null if the admin has removed every number. */
export function usePrimaryPhone() {
  return useSiteSettings().contact.phones[0] ?? null;
}

/** The first WhatsApp number, or null if none is configured. */
export function usePrimaryWhatsapp() {
  return useSiteSettings().contact.whatsapp[0] ?? null;
}
