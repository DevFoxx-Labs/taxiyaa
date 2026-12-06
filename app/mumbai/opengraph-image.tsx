import { ogContentType, ogImageResponse, ogSize } from "@/lib/og";

export const alt = "Taxiyaa taxi and cab service in Mumbai";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImageResponse({ eyebrow: "Taxiyaa · Mumbai", title: "Taxi & Cab Service in Mumbai", facts: ["Open 24/7", "Goregaon West, Mumbai"] });
}
