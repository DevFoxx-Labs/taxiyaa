import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MumbaiKeywordPage } from "@/components/landing/mumbai-keyword";
import { getHiMumbaiPage, hiMumbaiSlugs } from "@/data/hi/mumbaiPages";
import { siteConfig } from "@/data/siteConfig";
import { indexablePage, metaDescription, pageTitle } from "@/lib/seo";

/** Hindi versions of the /mumbai keyword pages (SEO-26). Unknown slugs 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return hiMumbaiSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getHiMumbaiPage(slug);
  if (!page) return {};

  const enPath = `/mumbai/${page.slug}`;
  const description = metaDescription(page.metaLead, ["घर से पिकअप, 24/7 खुला।", "कॉल या WhatsApp करें।", "24/7 बुकिंग।"]);
  const ogTitle = `${page.metaTitle} | Taxiyaa`;

  return {
    ...indexablePage(`/hi${enPath}`, { enPath, locale: "hi" }),
    title: pageTitle(page.metaTitle),
    description,
    openGraph: {
      type: "website",
      locale: "hi_IN",
      alternateLocale: ["en_IN"],
      url: `${siteConfig.url}/hi${enPath}`,
      title: ogTitle,
      description,
      siteName: siteConfig.legalName,
      // The OG generator's font has no Devanagari, so the Hindi page shares
      // the English page's card instead of rendering empty boxes.
      images: [{ url: `${enPath}/opengraph-image`, width: 1200, height: 630, alt: page.enName }],
    },
    twitter: { card: "summary_large_image", title: ogTitle, description, images: [`${enPath}/opengraph-image`] },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getHiMumbaiPage(slug);
  if (!page) notFound();
  return <MumbaiKeywordPage page={page} locale="hi" />;
}
