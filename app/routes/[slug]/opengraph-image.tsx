import { notFound } from "next/navigation";
import { getRouteBySlug, routesData } from "@/data/routesData";
import { ogContentType, ogImageResponse, ogSize } from "@/lib/og";

export const alt = "Taxiyaa outstation cab route";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return routesData.map((routeItem) => ({ slug: routeItem.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const routeItem = getRouteBySlug(slug);

  if (!routeItem) notFound();

  return ogImageResponse({
    eyebrow: "Outstation route",
    title: routeItem.title,
    facts: [routeItem.distance, `about ${routeItem.duration}`, "Doorstep pickup"],
  });
}
