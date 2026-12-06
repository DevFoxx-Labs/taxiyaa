import type { Metadata } from "next";
import { MumbaiHub } from "@/components/landing/mumbai-hub";
import { siteConfig } from "@/data/siteConfig";
import { indexablePage } from "@/lib/seo";

const description =
  "Taxiyaa मुंबई की 24/7 कैब और कार रेंटल सर्विस है, गोरेगाँव वेस्ट से: एयरपोर्ट टैक्सी, आउटस्टेशन कैब, टेम्पो ट्रैवलर, बस और लग्ज़री कार।";

export const metadata: Metadata = {
  ...indexablePage("/hi/mumbai", { enPath: "/mumbai", locale: "hi" }),
  title: "मुंबई में टैक्सी और कैब सर्विस, 24/7",
  description,
  openGraph: {
    type: "website",
    locale: "hi_IN",
    alternateLocale: ["en_IN"],
    url: `${siteConfig.url}/hi/mumbai`,
    title: "Taxiyaa: मुंबई में टैक्सी और कैब सर्विस",
    description,
    siteName: siteConfig.legalName,
    images: [{ url: "/mumbai/opengraph-image", width: 1200, height: 630, alt: "Taxiyaa taxi and cab service in Mumbai" }],
  },
};

export default function Page() {
  return <MumbaiHub locale="hi" />;
}
