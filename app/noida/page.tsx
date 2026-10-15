import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCityBySlug } from "@/data/citiesData";
import CityHubView from "@/components/CityHubView";

export const metadata: Metadata = {
  title: "Car & Tempo Traveller Rental in Noida & Greater Noida | Taxiyaa",
  description:
    "Reliable cab rentals, Yamuna Expressway outstation cabs to Agra, and airport transfers across Noida Sectors 18, 62, 137, and Greater Noida Pari Chowk.",
};

export default function NoidaCityPage() {
  const city = getCityBySlug("noida");
  if (!city) notFound();
  return <CityHubView city={city} />;
}

