import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MumbaiKeywordPage } from "@/components/landing/mumbai-keyword";
import { getMumbaiPage, mumbaiPages } from "@/data/mumbaiPages";
import { siteConfig } from "@/data/siteConfig";
import { canonicalUrl, indexablePage, metaDescription, pageTitle } from "@/lib/seo";

/** Only the slugs in data/mumbaiPages.ts exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return mumbaiPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getMumbaiPage(slug);
  if (!page) return {};

  const path = `/mumbai/${page.slug}`;
  const title = pageTitle(page.metaTitle);
  const description = metaDescription(page.metaLead, [
    "Doorstep pickup, open 24/7.",
    "Call or WhatsApp to book.",
    "Fare confirmed before you book.",
    "Book 24/7.",
  ]);

  return {
    ...indexablePage(path, { enPath: path, locale: "en" }),
    title,
    description,
    openGraph: { type: "website", locale: "en_IN", url: canonicalUrl(path), title: `${page.metaTitle} | Taxiyaa`, description, siteName: siteConfig.legalName },
    twitter: { card: "summary_large_image", title: `${page.metaTitle} | Taxiyaa`, description },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getMumbaiPage(slug);
  if (!page) notFound();
  return <MumbaiKeywordPage page={page} locale="en" />;
}
