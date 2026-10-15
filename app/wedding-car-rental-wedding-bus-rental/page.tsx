import { notFound } from "next/navigation";
import { getServiceBySlug } from "@/data/servicesData";
import ServiceDetailClient from "@/app/services/[slug]/ServiceDetailClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wedding Car Rental & Wedding Bus Rental · Taxiyaa",
  description:
    "Decorated bridal cars, luxury groom sedans (Mercedes, BMW, Audi), guest convoys (Innova Crysta), and large baraat buses with on-site wedding transport coordination.",
};

export default function WeddingCarBusRentalPage() {
  const service = getServiceBySlug("wedding-event-transportation");
  if (!service) notFound();
  return <ServiceDetailClient service={service} />;
}

