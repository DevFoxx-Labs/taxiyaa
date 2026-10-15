import { notFound } from "next/navigation";
import { getServiceBySlug } from "@/data/servicesData";
import ServiceDetailClient from "@/app/services/[slug]/ServiceDetailClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vacations, Holidays & Pilgrimage Bus Rental · Taxiyaa",
  description:
    "Specialized cabs and buses on rent for family vacations, hill station holiday packages, and spiritual yatras: Char Dham, Shirdi, Ashtavinayak, and Jyotirlinga circuits.",
};

export default function VacationsPilgrimageBusRentalPage() {
  const service = getServiceBySlug("pilgrimage-temple-tour-packages");
  if (!service) notFound();
  return <ServiceDetailClient service={service} />;
}

