import type { Metadata } from "next";
import { MumbaiHub } from "@/components/landing/mumbai-hub";
import { siteConfig } from "@/data/siteConfig";
import { canonicalUrl, indexablePage } from "@/lib/seo";

const path = "/mumbai";
const description =
  "Taxiyaa is a 24/7 cab and car rental service in Mumbai, based in Goregaon West: airport taxis, outstation cabs, tempo travellers, buses and luxury cars.";

export const metadata: Metadata = {
  ...indexablePage(path, { enPath: path, locale: "en" }),
  title: "Taxi & Cab Service in Mumbai, 24/7",
  description,
  openGraph: { type: "website", locale: "en_IN", url: canonicalUrl(path), title: "Taxiyaa: Taxi & Cab Service in Mumbai", description, siteName: siteConfig.legalName },
};

export default function Page() {
  return <MumbaiHub locale="en" />;
}
