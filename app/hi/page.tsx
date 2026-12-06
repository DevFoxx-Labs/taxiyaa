import type { Metadata } from "next";
import LandingPage from "@/components/landing/landing-page";
import { homeCopy } from "@/components/landing/home-copy";
import { siteConfig } from "@/data/siteConfig";
import { indexablePage } from "@/lib/seo";

/** The Hindi home page, /hi (SEO-26). Same page as "/", Hindi words. */
const description =
  "Taxiyaa मुंबई की 24/7 कैब सर्विस है: एयरपोर्ट टैक्सी, पुणे, शिरडी और गोवा के लिए आउटस्टेशन कैब, टेम्पो ट्रैवलर और बसें। WhatsApp या कॉल से बुक करें।";

export const metadata: Metadata = {
  ...indexablePage("/hi", { enPath: "/", locale: "hi" }),
  // Absolute: the brand is already in the title, so no " | Taxiyaa" suffix.
  title: { absolute: homeCopy.hi.meta.title },
  description,
  openGraph: {
    type: "website",
    locale: "hi_IN",
    alternateLocale: ["en_IN"],
    url: `${siteConfig.url}/hi`,
    title: homeCopy.hi.meta.title,
    description,
    siteName: siteConfig.legalName,
    // The OG font has no Devanagari, so the Hindi home shares the main card.
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Taxiyaa — 24/7 cabs in Mumbai" }],
  },
  twitter: { card: "summary_large_image", title: homeCopy.hi.meta.title, description, images: ["/opengraph-image"] },
};

export default function HindiHome() {
  return <LandingPage locale="hi" />;
}
