/**
 * Single source of truth for brand, NAP (name/address/phone) and trust claims.
 *
 * Everything that appears in metadata, JSON-LD, the footer, the contact section
 * and the OG images reads from here, so those can never drift apart.
 *
 * IMPORTANT: anything marked UNVERIFIED must be confirmed by the business owner
 * against the live Google Business Profile before it is shown or marked up.
 * See docs/owner-todo.md.
 */

export const siteConfig = {
  /**
   * The host Vercel actually serves. The bare domain 308-redirects to www, so
   * canonicals, the sitemap and JSON-LD must say www too; a canonical that
   * points at a redirect splits ranking signals (SEO-24). If the primary
   * domain is ever switched in Vercel, change this one line to match.
   */
  url: "https://www.taxiyaa.com",
  name: "Taxiyaa",
  legalName: "Taxiyaa Travels",
  alternateNames: [
    "Taxiyaa Travels",
    "Taxiyaa Mumbai",
    "Taxiyaa Goregaon West",
    "Taxiyaa Cab Services",
  ],
  tagline: "24/7 Cabs, Outstation Taxis & Airport Transfers in Mumbai",

  phones: {
    primary: { display: "+91 63927 67985", e164: "+91-6392767985", role: "reservations" },
    secondary: { display: "+91 88085 27577", e164: "+91-8808527577", role: "customer service" },
  },
  whatsapp: "916392767985",
  email: "support@taxiyaa.com",

  address: {
    streetAddress: "Kaveri Mahima Soc, Maharaja Agrasen Marg, Bangur Nagar",
    locality: "Goregaon West, Mumbai",
    region: "Maharashtra",
    postalCode: "400104",
    country: "IN",
    full: "Kaveri Mahima Soc, Maharaja Agrasen Marg, Bangur Nagar, Goregaon West, Mumbai, Maharashtra 400104",
  },
  geo: { latitude: 19.1677, longitude: 72.8144 },

  areaServed: [
    { type: "City", name: "Mumbai" },
    { type: "City", name: "Thane" },
    { type: "City", name: "Navi Mumbai" },
    { type: "City", name: "Pune" },
    { type: "City", name: "Nashik" },
    { type: "City", name: "Lonavala" },
    { type: "City", name: "Shirdi" },
    { type: "State", name: "Goa" },
  ] as const,

  /**
   * Official profiles of this business (Google Business Profile share link,
   * Instagram, Facebook, JustDial, YouTube...). Published as `sameAs` in the
   * Organization JSON-LD so Google ties the brand "Taxiyaa" to this site.
   * Only real, owner-confirmed URLs. Empty until the owner sends them
   * (owner-todo 2026-12-01 #6).
   */
  sameAs: [] as string[],

  languages: ["English", "Hindi", "Marathi"],
  paymentAccepted: ["Cash", "Credit Card", "Debit Card", "UPI", "Net Banking"],
  priceRange: "₹₹",
  currency: "INR",

  verification: {
    google: "TZtcnKllcjzbrVscnWV9CHHXb0cXOBih3xENMIGaWsM",
  },

  logo: {
    light: "/taxiyaa-logo-light.webp",
    dark: "/taxiyaa-logo-dark.webp",
  },

  theme: {
    background: "#0b0c10",
    surface: "#13151b",
    border: "#1e222d",
    brand: "#FAB304",
  },

  /**
   * Ratings and volume claims.
   *
   * `rating` is intentionally null: the previous hardcoded 4.9 / 480 figure was
   * self-serving AggregateRating markup, which Google's structured-data policy
   * disallows for a business marking up its own reviews (SEO-01).
   *
   * Rules once the owner supplies real numbers:
   *  - display as plain UI text only; do NOT add aggregateRating to the
   *    LocalBusiness/Organization JSON-LD node
   *  - the value must match the live Google Business Profile at all times
   *
   * UNVERIFIED — awaiting owner confirmation.
   */
  reviews: {
    rating: null as number | null,
    count: null as number | null,
    sources: [] as string[],
    /** Google Business Profile review URL — add once available. */
    profileUrl: null as string | null,
  },

  /**
   * Volume claims ("10,000+ passengers" etc.). Null until the owner can
   * substantiate them from booking records. UNVERIFIED.
   */
  stats: {
    passengersServed: null as number | null,
  },
} as const;

export const phoneLinks = {
  primaryTel: `tel:${siteConfig.phones.primary.e164.replace(/-/g, "")}`,
  secondaryTel: `tel:${siteConfig.phones.secondary.e164.replace(/-/g, "")}`,
};

/** Builds a WhatsApp deep link with a prefilled message. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}
