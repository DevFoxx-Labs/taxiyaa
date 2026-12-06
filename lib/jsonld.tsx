import { siteConfig } from "@/data/siteConfig";

/**
 * Structured data helpers for the public pages.
 *
 * `JsonLd` escapes `<`, `>` and `&` as unicode escapes, so text from the
 * catalog or the admin settings can never close the `<script>` element early
 * (`</script>` inside a string would otherwise end it).
 */
export function JsonLd({ data }: { data: unknown }) {
  const json = JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export type Crumb = { name: string; path: string };

/** A BreadcrumbList node. The first crumb is always Home ("होम" on Hindi pages). */
export function breadcrumbList(crumbs: Crumb[], homeName = "Home", homePath = "/") {
  const all: Crumb[] = [{ name: homeName, path: homePath }, ...crumbs];
  return {
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${siteConfig.url}${c.path === "/" ? "" : c.path}`,
    })),
  };
}

export type Faq = { q: string; a: string };

/** An FAQPage node. Only use it when the same questions are visible on the page. */
export function faqPage(faqs: Faq[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** Points at the Organization node the root layout publishes. */
export const providerRef = { "@id": `${siteConfig.url}/#organization` };
