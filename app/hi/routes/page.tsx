import type { Metadata } from "next";
import { RoutesIndex } from "@/components/landing/routes-index";
import { siteConfig } from "@/data/siteConfig";
import { indexablePage } from "@/lib/seo";

const description =
  "मुंबई से आउटस्टेशन कैब रूट, दूरी, समय और सेडान किराये के साथ: पुणे, लोनावला, नाशिक, शिरडी, गोवा, महाबलेश्वर, अलीबाग और मंदिर यात्राएँ।";

export const metadata: Metadata = {
  ...indexablePage("/hi/routes", { enPath: "/routes", locale: "hi" }),
  title: "मुंबई से आउटस्टेशन कैब रूट",
  description,
  openGraph: {
    type: "website",
    locale: "hi_IN",
    alternateLocale: ["en_IN"],
    url: `${siteConfig.url}/hi/routes`,
    title: "मुंबई से आउटस्टेशन कैब रूट | Taxiyaa",
    description,
    siteName: siteConfig.legalName,
    images: [{ url: "/routes/opengraph-image", width: 1200, height: 630, alt: "Taxiyaa outstation cab routes from Mumbai" }],
  },
};

export default function Page() {
  return <RoutesIndex locale="hi" />;
}
