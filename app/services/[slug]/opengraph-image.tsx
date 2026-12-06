import { notFound } from "next/navigation";
import { serviceRedirects } from "@/data/serviceRedirects";
import { getServiceBySlug, servicesData } from "@/data/servicesData";
import { ogContentType, ogImageResponse, ogSize } from "@/lib/og";

export const alt = "Taxiyaa cab and vehicle hire service in Mumbai";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  // Merged services redirect to /mumbai pages, which have their own images.
  return servicesData.filter((s) => !serviceRedirects[s.slug]).map((service) => ({ slug: service.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) notFound();

  return ogImageResponse({
    eyebrow: "Service / Mumbai",
    title: service.title,
    subtitle: service.subtitle,
  });
}
