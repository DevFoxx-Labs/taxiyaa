import { notFound } from "next/navigation";
import { getServiceBySlug } from "@/data/servicesData";
import ServiceDetailClient from "@/app/services/[slug]/ServiceDetailClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hire Tempo Traveller on Rent (12, 17, 26 Seater) · Taxiyaa",
  description:
    "Hire AC Tempo Travellers on rent for family holidays, corporate offsites, and pilgrimage tours. Push-back reclining seats, dual AC, and experienced highway drivers.",
};

export default function HireTempoTravellerPage() {
  const service = getServiceBySlug("bus-tempo-traveller-booking");
  if (!service) notFound();
  return <ServiceDetailClient service={service} />;
}

