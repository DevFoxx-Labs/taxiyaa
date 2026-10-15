import { notFound } from "next/navigation";
import { getServiceBySlug } from "@/data/servicesData";
import ServiceDetailClient from "@/app/services/[slug]/ServiceDetailClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Maharaja Tempo Traveller on Rent (1x1 VIP Recliner & Force Urbania) · Taxiyaa",
  description:
    "Book ultra-luxury 1x1 Maharaja Tempo Travellers and Force Urbania luxury vans. Extra-wide plush recliners, individual climate control, ambient LED lighting, and Smart TV.",
};

export default function MaharajaTempoTravellerPage() {
  const service = getServiceBySlug("maharaja-tempo-traveller-force-urbania");
  if (!service) notFound();
  return <ServiceDetailClient service={service} />;
}

