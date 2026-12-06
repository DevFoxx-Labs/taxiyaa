import type { Metadata } from "next";
import { ContactPage } from "@/components/landing/contact-page";
import { siteConfig } from "@/data/siteConfig";
import { canonicalUrl, indexablePage } from "@/lib/seo";

const path = "/contact";
const description =
  "Contact Taxiyaa in Goregaon West, Mumbai: call or WhatsApp us 24/7 to book a cab, airport taxi, tempo traveller or bus, or email us. Office address and map.";

export const metadata: Metadata = {
  ...indexablePage(path, { enPath: path, locale: "en" }),
  title: "Contact Taxiyaa, Goregaon West, Mumbai",
  description,
  openGraph: { type: "website", locale: "en_IN", url: canonicalUrl(path), title: "Contact Taxiyaa", description, siteName: siteConfig.legalName },
};

export default function Page() {
  return <ContactPage locale="en" />;
}
