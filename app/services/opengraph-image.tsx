import { ogContentType, ogImageResponse, ogSize } from "@/lib/og";

export const alt = "Taxiyaa services in Mumbai";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImageResponse({ eyebrow: "Our services", title: "Cabs, Tempo Travellers & Buses", facts: ["Open 24/7", "Goregaon West, Mumbai"] });
}
