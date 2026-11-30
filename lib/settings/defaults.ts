import { siteConfig } from "@/data/siteConfig";
import type { BrandingSettings, ContactSettings } from "./schema";

/**
 * Fallback settings.
 *
 * `data/siteConfig.ts` stays the build-time source of truth for the public
 * site; these defaults mirror it so the site renders correctly before the
 * admin has ever opened the settings screen, and still renders if the database
 * is unreachable. Once a row exists in `platform_settings`, it wins.
 */

/** siteConfig stores `+91-6392767985`; E.164 has no separators. */
function toE164(value: string): string {
  const digits = value.replace(/[^\d+]/g, "");
  return digits.startsWith("+") ? digits : `+${digits}`;
}

export const defaultContactSettings: ContactSettings = {
  phones: [
    {
      label: "Reservations",
      display: siteConfig.phones.primary.display,
      e164: toE164(siteConfig.phones.primary.e164),
      role: siteConfig.phones.primary.role,
    },
    {
      label: "Customer service",
      display: siteConfig.phones.secondary.display,
      e164: toE164(siteConfig.phones.secondary.e164),
      role: siteConfig.phones.secondary.role,
    },
  ],
  whatsapp: [{ label: "Bookings", e164: toE164(siteConfig.whatsapp) }],
  supportEmail: siteConfig.email,
  bookingEmail: "",
  address: {
    streetAddress: siteConfig.address.streetAddress,
    locality: siteConfig.address.locality,
    region: siteConfig.address.region,
    postalCode: siteConfig.address.postalCode,
    country: siteConfig.address.country,
    latitude: siteConfig.geo.latitude,
    longitude: siteConfig.geo.longitude,
    mapsUrl: "",
  },
};

export const defaultBrandingSettings: BrandingSettings = {
  logoLight: siteConfig.logo.light,
  logoDark: siteConfig.logo.dark,
  favicon: "/favicon-32x32.png",
  appleTouchIcon: "/apple-touch-icon.png",
  themeColor: siteConfig.theme.background,
  brandColor: siteConfig.theme.brand,
};

export const settingsDefaults = {
  contact: defaultContactSettings,
  branding: defaultBrandingSettings,
} as const;
