/**
 * One page per search query (SEO audit #3, gap SEO-25).
 *
 * These catalog services target the same searches as a /mumbai/* page
 * ("Mumbai airport taxi", "tempo traveller on rent in Mumbai" ...). Two pages
 * for one query split the ranking signals, so the /mumbai page is the one we
 * keep and the old /services URL (and its aliases) permanently redirects to it.
 *
 * The catalog entries stay in data/servicesData.ts: the /mumbai pages read
 * their vehicles and rates from them.
 *
 * No imports, on purpose: next.config.ts reads this file.
 */
export const serviceRedirects: Record<string, string> = {
  "car-rental-local-outstation": "/mumbai/car-rental",
  "airport-rental-car-transfer": "/mumbai/airport-taxi",
  "bus-tempo-traveller-booking": "/mumbai/tempo-traveller",
  "maharaja-tempo-traveller-force-urbania": "/mumbai/tempo-traveller",
  "luxury-car-suv-rental": "/mumbai/luxury-car-rental",
  "mini-bus-luxury-bus-hire": "/mumbai/bus-rental",
  "pilgrimage-temple-tour-packages": "/mumbai/pilgrimage-tours",
  "corporate-travel-solutions": "/mumbai/corporate-car-rental",
  "wedding-event-transportation": "/mumbai/wedding-car-rental",
};

/** Where a service now lives: the /mumbai page if it was merged, else its own page. */
export function serviceHref(slug: string): string {
  return serviceRedirects[slug] ?? `/services/${slug}`;
}
