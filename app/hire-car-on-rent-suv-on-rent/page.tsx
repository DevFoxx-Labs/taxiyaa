import { notFound } from "next/navigation";
import { getServiceBySlug } from "@/data/servicesData";
import ServiceDetailClient from "@/app/services/[slug]/ServiceDetailClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hire Car on Rent & SUV on Rent · Taxiyaa India",
  description:
    "Hire sedans and SUVs on rent for local city commute and outstation highway travel. Swift Dzire, Maruti Ertiga, and Toyota Innova Crysta at fixed per-km pricing.",
};

export default function HireCarOnRentPage() {
  const service = getServiceBySlug("car-rental-local-outstation");
  if (!service) notFound();
  return <ServiceDetailClient service={service} />;
}

