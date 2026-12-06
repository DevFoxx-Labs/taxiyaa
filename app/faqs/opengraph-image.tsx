import { ogContentType, ogImageResponse, ogSize } from "@/lib/og";

export const alt = "Taxiyaa frequently asked questions";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImageResponse({ eyebrow: "FAQ", title: "Booking, Fares & Payment", facts: ["Open 24/7", "Goregaon West, Mumbai"] });
}
