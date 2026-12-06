import type { Metadata } from "next";
import { FaqsPage } from "@/components/landing/faqs-page";
import { siteConfig } from "@/data/siteConfig";
import { canonicalUrl, indexablePage } from "@/lib/seo";

const path = "/faqs";
const description =
  "Answers about booking a Taxiyaa cab in Mumbai: fares, tolls, night charges, payment, luggage, airport pickups, groups, weddings and pilgrimage tours.";

export const metadata: Metadata = {
  ...indexablePage(path, { enPath: path, locale: "en" }),
  title: "FAQs: Booking, Fares & Payment",
  description,
  openGraph: { type: "website", locale: "en_IN", url: canonicalUrl(path), title: "Taxiyaa FAQs", description, siteName: siteConfig.legalName },
};

export default function Page() {
  return <FaqsPage locale="en" />;
}
