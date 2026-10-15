import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCityBySlug, getCityService } from "@/data/citiesData";
import CityServiceView from "@/components/CityServiceView";

export async function generateStaticParams() {
  const city = getCityBySlug("delhi");
  if (!city) return [];
  return city.services.map((s) => ({
    service: s.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string }>;
}): Promise<Metadata> {
  const { service: serviceSlug } = await params;
  const result = getCityService("delhi", serviceSlug);
  if (!result) return { title: "Service Not Found" };

  return {
    title: `${result.service.title} | Taxiyaa Delhi NCR`,
    description: `${result.service.description} Starting from ${result.service.startingPrice}. Book 24/7 with zero surge pricing.`,
  };
}

export default async function DelhiServicePage({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service: serviceSlug } = await params;
  const result = getCityService("delhi", serviceSlug);
  if (!result) notFound();

  return <CityServiceView city={result.city} service={result.service} />;
}

