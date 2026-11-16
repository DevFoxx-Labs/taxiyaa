import type { Metadata } from "next";
import HomePage from "@/components/HomePage";
import { indexablePage } from "@/lib/seo";

// Server component so the homepage owns its canonical and robots directives
// (SEO-14); all interactivity lives in components/HomePage.tsx.
export const metadata: Metadata = {
  ...indexablePage("/"),
};

export default function Home() {
  return <HomePage />;
}
