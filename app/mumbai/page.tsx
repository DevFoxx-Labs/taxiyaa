import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCityBySlug } from "@/data/citiesData";
import CityHubView from "@/components/CityHubView";

export const metadata: Metadata = {
  title: "Best Car, SUV & Tempo Traveller Rental in Mumbai | Taxiyaa",
  description:
    "Official Mumbai cab hub. Book Swift Dzire, Innova Crysta, Force Urbania, and Tempo Travellers in Mumbai, Goregaon, BKC, and Navi Mumbai with zero surge pricing.",
};

export default function MumbaiCityPage() {
  const city = getCityBySlug("mumbai");
  if (!city) notFound();
  return <CityHubView city={city} />;
}

