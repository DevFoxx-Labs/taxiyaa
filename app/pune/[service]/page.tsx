import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCityBySlug, getCityService } from "@/data/citiesData";
import CityServiceView from "@/components/CityServiceView";

export async function generateStaticParams() {
  const city = getCityBySlug("pune");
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
  const result = getCityService("pune", serviceSlug);
  if (!result) return { title: "Service Not Found" };

  return {
    title: `${result.service.title} | Taxiyaa Pune`,
    description: `${result.service.description} Starting from ${result.service.startingPrice}. Book 24/7 with zero surge pricing.`,
  };
}

export default async function PuneServicePage({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service: serviceSlug } = await params;
  const result = getCityService("pune", serviceSlug);
  if (!result) notFound();

  return <CityServiceView city={result.city} service={result.service} />;
}

