import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";
import { hasHindi, languageAlternates, type Locale } from "@/lib/i18n";

/**
 * SEO text budgets.
 *
 * Google truncates titles at roughly 60 characters and descriptions at roughly
 * 160. The root layout appends BRAND_SUFFIX via its title template, so the
 * per-page title budget is 60 minus that suffix (SEO-02).
 */
export const BRAND_SUFFIX = ` | ${siteConfig.name}`;
export const TITLE_MAX = 60;
export const TITLE_BUDGET = TITLE_MAX - BRAND_SUFFIX.length;
export const DESCRIPTION_MIN = 150;
export const DESCRIPTION_MAX = 160;

/** Trims to `max` characters on a word boundary, without leaving dangling punctuation. */
function clamp(text: string, max: number): string {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= max) return normalized;

  const cut = normalized.slice(0, max + 1);
  const lastSpace = cut.lastIndexOf(" ");
  return cut.slice(0, lastSpace > 0 ? lastSpace : max).replace(/[\s,.;:—-]+$/, "");
}

/**
 * Builds a page title that still fits in 60 characters after the brand suffix.
 * `core` is kept whole; the first `qualifier` that fits is appended, so long
 * page names simply ship without a qualifier instead of being truncated.
 */
export function pageTitle(core: string, qualifiers: string[] = []): string {
  const base = core.replace(/\s+/g, " ").trim();
  if (base.length > TITLE_BUDGET) return clamp(base, TITLE_BUDGET);

  for (const qualifier of qualifiers) {
    const candidate = `${base} ${qualifier}`.trim();
    if (candidate.length <= TITLE_BUDGET) return candidate;
  }
  return base;
}

/**
 * Builds a description that lands inside the 150-160 character window.
 *
 * `lead` is always kept. The fillers are then packed best-fit: on each pass the
 * longest filler that still fits is appended, which gets much closer to the
 * upper bound than appending them in declaration order. Supply a few short
 * fallback fillers so the 150 floor is reachable for short leads.
 */
export function metaDescription(lead: string, fillers: string[] = []): string {
  let text = lead.replace(/\s+/g, " ").trim();
  const remaining = fillers.map((f) => f.replace(/\s+/g, " ").trim());

  for (;;) {
    if (text.length >= DESCRIPTION_MIN) break;

    let bestIndex = -1;
    let bestLength = -1;
    remaining.forEach((filler, index) => {
      const length = text.length + 1 + filler.length;
      if (length <= DESCRIPTION_MAX && filler.length > bestLength) {
        bestIndex = index;
        bestLength = filler.length;
      }
    });

    if (bestIndex === -1) break;
    text = `${text} ${remaining[bestIndex]}`;
    remaining.splice(bestIndex, 1);
  }

  return clamp(text, DESCRIPTION_MAX);
}

/** Absolute canonical URL for a path such as "/" or "/routes/mumbai-to-pune-cab". */
export function canonicalUrl(path: string): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${clean}`;
}

/**
 * Indexing directives. These live on pages rather than the root layout, so that
 * 404s and other non-page responses do not inherit "index, follow" (SEO-14).
 */
export const indexableRobots: Metadata["robots"] = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-video-preview": -1,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
};

/**
 * Canonical + robots block shared by every indexable page.
 *
 * `bilingual` is the English path of a page that also exists in Hindi
 * (lib/i18n HI_PATHS). Both versions then publish the same hreflang set:
 * en-IN, hi-IN and x-default (English). Each version's canonical is itself,
 * never the other language (SEO-26).
 */
export function indexablePage(path: string, bilingual?: { enPath: string; locale: Locale }): Metadata {
  if (bilingual && hasHindi(bilingual.enPath)) {
    return { alternates: languageAlternates(bilingual.enPath, bilingual.locale), robots: indexableRobots };
  }
  return {
    alternates: { canonical: canonicalUrl(path) },
    robots: indexableRobots,
  };
}
