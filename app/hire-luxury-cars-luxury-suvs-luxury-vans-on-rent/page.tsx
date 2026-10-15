import { notFound } from "next/navigation";
import { getServiceBySlug } from "@/data/servicesData";
import ServiceDetailClient from "@/app/services/[slug]/ServiceDetailClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hire Luxury Cars, Luxury SUVs & Luxury Vans on Rent · Taxiyaa",
  description:
    "Rent Mercedes-Benz, BMW, Audi, Toyota Fortuner, and Toyota Vellfire luxury lounge vans with executive uniformed chauffeurs for VIP events and weddings.",
};

export default function HireLuxuryCarsPage() {
  const service = getServiceBySlug("luxury-car-suv-rental");
  if (!service) notFound();
  return <ServiceDetailClient service={service} />;
}

