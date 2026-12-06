import type { Metadata } from "next";
import LandingPage from "@/components/landing/landing-page";
import { indexablePage } from "@/lib/seo";

// Server component so the homepage owns its canonical and robots directives
// (SEO-14), plus hreflang to its Hindi version at /hi (SEO-26). The title and
// description stay the root layout's defaults. The page body is
// components/landing/landing-page.tsx (docs/design/THEME.md).
export const metadata: Metadata = {
  ...indexablePage("/", { enPath: "/", locale: "en" }),
};

export default function Home() {
  return <LandingPage locale="en" />;
}
