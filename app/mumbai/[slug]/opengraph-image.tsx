import { notFound } from "next/navigation";
import { getMumbaiPage, mumbaiPages } from "@/data/mumbaiPages";
import { ogContentType, ogImageResponse, ogSize } from "@/lib/og";

export const alt = "Taxiyaa cab service in Mumbai";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return mumbaiPages.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getMumbaiPage(slug);
  if (!page) notFound();

  return ogImageResponse({ eyebrow: page.eyebrow, title: page.name, facts: page.facts });
}
