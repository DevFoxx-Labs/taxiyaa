import type { Metadata } from "next";
import { ContactPage } from "@/components/landing/contact-page";
import { siteConfig } from "@/data/siteConfig";
import { indexablePage } from "@/lib/seo";

const description =
  "गोरेगाँव वेस्ट, मुंबई में Taxiyaa से संपर्क करें: कैब, एयरपोर्ट टैक्सी, टेम्पो ट्रैवलर या बस बुक करने के लिए 24/7 कॉल या WhatsApp करें।";

export const metadata: Metadata = {
  ...indexablePage("/hi/contact", { enPath: "/contact", locale: "hi" }),
  title: "Taxiyaa से संपर्क, गोरेगाँव वेस्ट, मुंबई",
  description,
  openGraph: {
    type: "website",
    locale: "hi_IN",
    alternateLocale: ["en_IN"],
    url: `${siteConfig.url}/hi/contact`,
    title: "Taxiyaa से संपर्क",
    description,
    siteName: siteConfig.legalName,
    images: [{ url: "/contact/opengraph-image", width: 1200, height: 630, alt: "Contact Taxiyaa" }],
  },
};

export default function Page() {
  return <ContactPage locale="hi" />;
}
