import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCityBySlug } from "@/data/citiesData";
import CityHubView from "@/components/CityHubView";

export const metadata: Metadata = {
  title: "Best Car, SUV & Bus Rental in Delhi NCR | Taxiyaa Cabs",
  description:
    "Book sedans, SUVs, luxury cars, tempo travellers, and buses in Delhi NCR. 24/7 IGI Airport transfers, corporate rentals, and outstation cabs to Agra, Jaipur, and Shimla.",
};

export default function DelhiCityPage() {
  const city = getCityBySlug("delhi");
  if (!city) notFound();
  return <CityHubView city={city} />;
}

