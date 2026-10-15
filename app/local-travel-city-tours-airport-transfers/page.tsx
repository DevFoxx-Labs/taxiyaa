import { notFound } from "next/navigation";
import { getServiceBySlug } from "@/data/servicesData";
import ServiceDetailClient from "@/app/services/[slug]/ServiceDetailClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Local Travel, City Tours & Airport Transfers · Taxiyaa",
  description:
    "24/7 dedicated airport cab transfers and flexible 4hr/8hr/12hr local city tour packages. Flight schedule tracking, chauffeur meet & greet, and zero surge pricing.",
};

export default function LocalTravelAirportTransfersPage() {
  const service = getServiceBySlug("airport-rental-car-transfer");
  if (!service) notFound();
  return <ServiceDetailClient service={service} />;
}

