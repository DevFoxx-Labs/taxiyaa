import type { Metadata } from "next";
import { FaqsPage } from "@/components/landing/faqs-page";
import { siteConfig } from "@/data/siteConfig";
import { indexablePage } from "@/lib/seo";

const description =
  "मुंबई में Taxiyaa कैब बुक करने के बारे में जवाब: किराया, टोल, रात का चार्ज, पेमेंट, सामान, एयरपोर्ट पिकअप, ग्रुप, शादी और तीर्थ यात्रा।";

export const metadata: Metadata = {
  ...indexablePage("/hi/faqs", { enPath: "/faqs", locale: "hi" }),
  title: "सवाल-जवाब: बुकिंग, किराया और पेमेंट",
  description,
  openGraph: {
    type: "website",
    locale: "hi_IN",
    alternateLocale: ["en_IN"],
    url: `${siteConfig.url}/hi/faqs`,
    title: "Taxiyaa: सवाल-जवाब",
    description,
    siteName: siteConfig.legalName,
    images: [{ url: "/faqs/opengraph-image", width: 1200, height: 630, alt: "Taxiyaa frequently asked questions" }],
  },
};

export default function Page() {
  return <FaqsPage locale="hi" />;
}
