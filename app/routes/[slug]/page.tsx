import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasFare, RoutePage, routeDuration } from "@/components/landing/route-page";
import { getRouteBySlug, routesData } from "@/data/routesData";
import { siteConfig } from "@/data/siteConfig";
import { canonicalUrl, indexablePage, metaDescription, pageTitle } from "@/lib/seo";

/** Outstation route pages in English. The page body is components/landing/route-page.tsx. */
export const dynamicParams = false;

export function generateStaticParams() {
  return routesData.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const r = getRouteBySlug(slug);
  if (!r) return {};

  const path = `/routes/${r.slug}`;
  // A custom-quote circuit has no fare table, so no "Fares" qualifier.
  const title = pageTitle(r.title, hasFare(r) ? ["— Fares", "Fares"] : []);
  const description = metaDescription(`Book a ${r.title} with Taxiyaa: ${r.distance}, about ${routeDuration(r.duration, "en")}.`, [
    hasFare(r) ? `Sedan from ${r.startingFare}.` : "Custom package quote.",
    "One-way & round trip, doorstep pickup.",
    "Call or WhatsApp to book.",
    "Book 24/7.",
  ]);

  return {
    ...indexablePage(path, { enPath: path, locale: "en" }),
    title,
    description,
    openGraph: { type: "website", locale: "en_IN", url: canonicalUrl(path), title: `${r.title} | Taxiyaa`, description, siteName: siteConfig.legalName },
    twitter: { card: "summary_large_image", title: `${r.title} | Taxiyaa`, description },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = getRouteBySlug(slug);
  if (!r) notFound();
  return <RoutePage route={r} locale="en" />;
}
