import type { MetadataRoute } from "next";
import { mumbaiPages } from "@/data/mumbaiPages";
import { routesData } from "@/data/routesData";
import { serviceRedirects } from "@/data/serviceRedirects";
import { servicesData } from "@/data/servicesData";
import { siteConfig } from "@/data/siteConfig";
import { absoluteUrl, hasHindi, hiPath, HI_PATHS } from "@/lib/i18n";

/**
 * Date the page copy last changed. A real date, not the build time: a
 * `lastModified` that moves on every deploy teaches Google to ignore it.
 * Bump it when the catalog or page copy changes.
 */
const CONTENT_UPDATED = new Date("2026-12-01");

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;

  /** Bilingual pages list both versions under each URL (hreflang in the sitemap). */
  const languagesFor = (enPath: string) =>
    hasHindi(enPath) ? { languages: { "en-IN": absoluteUrl(enPath), "hi-IN": absoluteUrl(hiPath(enPath)) } } : undefined;

  const entry = (path: string, priority: number, enPath = path): MetadataRoute.Sitemap[number] => ({
    url: `${base}${path}`,
    lastModified: CONTENT_UPDATED,
    changeFrequency: "weekly",
    priority,
    alternates: languagesFor(enPath),
  });

  return [
    entry("", 1.0, "/"),
    entry("/mumbai", 0.9),
    ...mumbaiPages.map((p) => entry(`/mumbai/${p.slug}`, 0.9)),
    // Hindi versions (SEO-26).
    ...HI_PATHS.map((p) => entry(hiPath(p), p === "/" ? 0.9 : p.startsWith("/mumbai") || p.startsWith("/routes") ? 0.8 : 0.5, p)),
    entry("/services", 0.8),
    // Merged services redirect to their /mumbai page, which is listed above.
    ...servicesData.filter((s) => !serviceRedirects[s.slug]).map((s) => entry(`/services/${s.slug}`, 0.8)),
    entry("/routes", 0.8),
    ...routesData.map((r) => entry(`/routes/${r.slug}`, 0.8)),
    entry("/get-a-quote", 0.7),
    entry("/faqs", 0.6),
    entry("/about", 0.5),
    entry("/contact", 0.6),
  ];
}
