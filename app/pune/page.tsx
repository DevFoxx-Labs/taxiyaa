import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCityBySlug } from "@/data/citiesData";
import CityHubView from "@/components/CityHubView";

export const metadata: Metadata = {
  title: "Best Car & Tempo Traveller Rental in Pune | Taxiyaa Cabs",
  description:
    "Reliable car hire, tempo traveller rental, and airport transfers in Pune, Hinjewadi, Baner, and Wakad. Outstation cabs to Mumbai, Mahabaleshwar, and Shirdi.",
};

export default function PuneCityPage() {
  const city = getCityBySlug("pune");
  if (!city) notFound();
  return <CityHubView city={city} />;
}

