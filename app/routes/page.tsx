import type { Metadata } from "next";
import { RoutesIndex } from "@/components/landing/routes-index";
import { siteConfig } from "@/data/siteConfig";
import { canonicalUrl, indexablePage } from "@/lib/seo";

const path = "/routes";
const description =
  "Outstation cab routes from Mumbai with distance, travel time and sedan fares: Pune, Lonavala, Nashik, Shirdi, Goa, Mahabaleshwar, Alibaug and temple circuits.";

export const metadata: Metadata = {
  ...indexablePage(path, { enPath: path, locale: "en" }),
  title: "Outstation Cab Routes from Mumbai",
  description,
  openGraph: { type: "website", locale: "en_IN", url: canonicalUrl(path), title: "Outstation Cab Routes from Mumbai | Taxiyaa", description, siteName: siteConfig.legalName },
};

export default function Page() {
  return <RoutesIndex locale="en" />;
}
