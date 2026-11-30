import { z } from "zod";

/**
 * Platform settings schemas.
 *
 * These are the single source of truth for what a stored settings row may
 * contain. Every write is parsed through them (allow-list validation, never a
 * blind `JSON.parse` into the UI) and every read is parsed again, so a row
 * edited by hand in the database cannot push an unexpected shape — or an
 * injected string — into a rendered page.
 */

/** E.164: `+` then 8–15 digits, first digit non-zero. */
const E164 = /^\+[1-9]\d{7,14}$/;

const trimmed = z.string().trim();

export const phoneEntrySchema = z.object({
  /** Shown in the UI, e.g. "Reservations". */
  label: trimmed.min(2, "Label is too short").max(40, "Label is too long"),
  /** Human formatting, e.g. "+91 63927 67985". */
  display: trimmed
    .min(6, "Enter the number as it should be displayed")
    .max(32, "Display number is too long")
    .regex(/^[+0-9 ()\-]+$/, "Only digits, spaces, +, - and () are allowed"),
  /** Machine format used for `tel:` links and schema.org markup. */
  e164: trimmed.regex(E164, "Must be E.164, e.g. +916392767985"),
  /** schema.org contactType, e.g. "reservations", "customer service". */
  role: trimmed.min(3).max(40),
});

export const whatsappEntrySchema = z.object({
  label: trimmed.min(2, "Label is too short").max(40, "Label is too long"),
  e164: trimmed.regex(E164, "Must be E.164, e.g. +916392767985"),
});

/**
 * A latitude/longitude field.
 *
 * Accepts the string a text input produces *and* the number already stored in
 * the database, and always parses out to a `number`, so one schema serves both
 * the form and the stored row. `z.coerce.number()` is avoided on purpose: it
 * turns `""` into `0`, which would silently relocate the business to the Gulf
 * of Guinea instead of rejecting an empty field.
 */
function coordinate(min: number, max: number, name: string) {
  return z
    .union([z.string(), z.number()])
    .transform((value, ctx) => {
      const parsed = typeof value === "number" ? value : Number.parseFloat(value.trim());
      if (!Number.isFinite(parsed)) {
        ctx.addIssue({ code: "custom", message: `Enter a numeric ${name}` });
        return z.NEVER;
      }
      return parsed;
    })
    .pipe(z.number().min(min, `${name} is out of range`).max(max, `${name} is out of range`));
}

export const addressSchema = z.object({
  streetAddress: trimmed.min(4, "Street address is required").max(160),
  locality: trimmed.min(2, "Locality is required").max(80),
  region: trimmed.min(2, "State / region is required").max(80),
  postalCode: trimmed.regex(/^\d{6}$/, "Indian PIN codes are 6 digits"),
  country: trimmed.length(2, "Use the 2-letter country code, e.g. IN").toUpperCase(),
  latitude: coordinate(-90, 90, "latitude"),
  longitude: coordinate(-180, 180, "longitude"),
  /** Optional Google Maps link shown on the contact section. */
  mapsUrl: z.union([z.literal(""), z.url().max(500)]),
});

export const contactSettingsSchema = z.object({
  phones: z
    .array(phoneEntrySchema)
    .min(1, "Keep at least one phone number")
    .max(6, "At most 6 phone numbers"),
  whatsapp: z.array(whatsappEntrySchema).max(4, "At most 4 WhatsApp numbers"),
  supportEmail: z.email("Enter a valid email address").max(190),
  bookingEmail: z.union([z.literal(""), z.email("Enter a valid email address").max(190)]),
  address: addressSchema,
});

/** What the form edits (coordinates may still be strings). */
export type ContactSettingsInput = z.input<typeof contactSettingsSchema>;
/** What is stored and read back (coordinates are numbers). */
export type ContactSettings = z.infer<typeof contactSettingsSchema>;

/**
 * Branding assets.
 *
 * Values are paths served by `/api/media/...`, or the bundled defaults under
 * `/`. Anything else is rejected — this is what stops a settings write from
 * turning the logo into an off-site URL (which would leak every visitor's IP
 * to a third party) or into a `javascript:` string.
 */
const assetPath = z
  .string()
  .trim()
  .max(300)
  .refine(
    (value) => value === "" || /^\/(api\/media\/[A-Za-z0-9._\-/]+|[A-Za-z0-9._\-/]+)$/.test(value),
    "Must be a site-relative path",
  )
  .refine((value) => !value.includes(".."), "Path traversal is not allowed");

export const brandingSettingsSchema = z.object({
  logoLight: assetPath,
  logoDark: assetPath,
  favicon: assetPath,
  appleTouchIcon: assetPath,
  /** Hex colour used for `theme-color` and the OG image background. */
  themeColor: z
    .string()
    .trim()
    .regex(/^#[0-9a-fA-F]{6}$/, "Use a 6-digit hex colour, e.g. #0b0c10"),
  brandColor: z
    .string()
    .trim()
    .regex(/^#[0-9a-fA-F]{6}$/, "Use a 6-digit hex colour, e.g. #FAB304"),
});

export type BrandingSettings = z.infer<typeof brandingSettingsSchema>;

export const settingsSchemas = {
  contact: contactSettingsSchema,
  branding: brandingSettingsSchema,
} as const;

export type SettingsKey = keyof typeof settingsSchemas;
export type SettingsValue<K extends SettingsKey> = z.infer<(typeof settingsSchemas)[K]>;
