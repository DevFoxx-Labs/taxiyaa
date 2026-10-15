import { notFound } from "next/navigation";
import { getServiceBySlug } from "@/data/servicesData";
import ServiceDetailClient from "@/app/services/[slug]/ServiceDetailClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hire Luxury Bus on Rent (Volvo, Sleeper & Washroom Buses) · Taxiyaa",
  description:
    "Hire 40-56 seater luxury buses, Volvo multi-axle coaches, sleeper buses, and buses with washroom facilities for national tours, weddings, and pilgrim yatras.",
};

export default function HireLuxuryBusPage() {
  const service = getServiceBySlug("mini-bus-luxury-bus-hire");
  if (!service) notFound();
  return <ServiceDetailClient service={service} />;
}

