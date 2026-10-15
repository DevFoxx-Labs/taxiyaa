import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCityBySlug } from "@/data/citiesData";
import CityHubView from "@/components/CityHubView";

export const metadata: Metadata = {
  title: "Corporate Cabs & Luxury Car Rental in Gurugram (Gurgaon) | Taxiyaa",
  description:
    "Premium corporate car rental, IGI airport transfers, and outstation cabs in Gurugram, Cyber City, Golf Course Road, and Sohna Road.",
};

export default function GurugramCityPage() {
  const city = getCityBySlug("gurugram");
  if (!city) notFound();
  return <CityHubView city={city} />;
}

