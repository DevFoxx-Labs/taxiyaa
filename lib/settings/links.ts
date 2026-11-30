/**
 * Pure link builders for contact details.
 *
 * Client-safe on purpose — no `server-only`, no database import — so the
 * interactive sections (Hero, the floating WhatsApp button) can build the same
 * links from props that the server components build directly.
 */

/** `tel:` href for an E.164 number. */
export function telHref(e164: string): string {
  return `tel:${e164.replace(/[^\d+]/g, "")}`;
}

/**
 * wa.me deep link with a prefilled message.
 *
 * `wa.me` wants the number without the leading `+`. The message is
 * percent-encoded, so an apostrophe or ampersand in the text cannot break out
 * of the query string.
 */
export function whatsappHref(e164: string, message: string): string {
  const digits = e164.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
