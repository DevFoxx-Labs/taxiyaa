import { notFound } from "next/navigation";
import { getServiceBySlug } from "@/data/servicesData";
import ServiceDetailClient from "@/app/services/[slug]/ServiceDetailClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hire Minibus on Rent (20, 25 & 35 Seater AC Coaches) · Taxiyaa",
  description:
    "Hire comfortable AC minibuses for wedding guest transfers, school excursions, and corporate shuttles. Punctual, sanitized, and driven by experienced highway captains.",
};

export default function HireMinibusPage() {
  const service = getServiceBySlug("mini-bus-luxury-bus-hire");
  if (!service) notFound();
  return <ServiceDetailClient service={service} />;
}

