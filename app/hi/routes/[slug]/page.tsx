import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasFare, RoutePage, routeDuration, routeText } from "@/components/landing/route-page";
import { hiRouteSlugs } from "@/data/hi/routes";
import { getRouteBySlug } from "@/data/routesData";
import { siteConfig } from "@/data/siteConfig";
import { indexablePage, metaDescription, pageTitle } from "@/lib/seo";

/** Hindi outstation route pages (SEO-26). Only slugs with Hindi text exist. */
export const dynamicParams = false;

export function generateStaticParams() {
  return hiRouteSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const r = getRouteBySlug(slug);
  if (!r || !hiRouteSlugs.includes(r.slug)) return {};

  const text = routeText(r, "hi");
  const enPath = `/routes/${r.slug}`;
  const distance = r.distance.replace(/Circuit/i, "सर्किट");
  const description = metaDescription(`Taxiyaa से ${text.title} बुक करें: ${distance}, लगभग ${routeDuration(r.duration, "hi")}।`, [
    hasFare(r) ? `सेडान ${r.startingFare} से।` : "कस्टम पैकेज कोटेशन।",
    "वन-वे और राउंड ट्रिप, घर से पिकअप।",
    "कॉल या WhatsApp करें।",
    "24/7 बुकिंग।",
  ]);
  const ogTitle = `${text.title} | Taxiyaa`;

  return {
    ...indexablePage(`/hi${enPath}`, { enPath, locale: "hi" }),
    title: pageTitle(text.title, hasFare(r) ? ["— किराया", "किराया"] : []),
    description,
    openGraph: {
      type: "website",
      locale: "hi_IN",
      alternateLocale: ["en_IN"],
      url: `${siteConfig.url}/hi${enPath}`,
      title: ogTitle,
      description,
      siteName: siteConfig.legalName,
      // The OG font has no Devanagari, so share the English route card.
      images: [{ url: `${enPath}/opengraph-image`, width: 1200, height: 630, alt: r.title }],
    },
    twitter: { card: "summary_large_image", title: ogTitle, description, images: [`${enPath}/opengraph-image`] },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = getRouteBySlug(slug);
  // getRouteBySlug also matches ids ("route1"); only the real slug is a Hindi page.
  if (!r || r.slug !== slug || !hiRouteSlugs.includes(r.slug)) notFound();
  return <RoutePage route={r} locale="hi" />;
}
