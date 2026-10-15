import { notFound } from "next/navigation";
import { getServiceBySlug } from "@/data/servicesData";
import ServiceDetailClient from "@/app/services/[slug]/ServiceDetailClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Corporate Travel & Staff Transportation Services in India · Taxiyaa",
  description:
    "End-to-end corporate employee commute logistics, executive leadership cars, and VIP airport pickups with monthly GST-compliant billing cycles across India.",
};

export default function CorporateTravelStaffTransportPage() {
  const service = getServiceBySlug("corporate-travel-solutions");
  if (!service) notFound();
  return <ServiceDetailClient service={service} />;
}

