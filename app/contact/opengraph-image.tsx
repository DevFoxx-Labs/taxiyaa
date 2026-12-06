import { ogContentType, ogImageResponse, ogSize } from "@/lib/og";

export const alt = "Contact Taxiyaa";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImageResponse({ eyebrow: "Contact", title: "Call or WhatsApp, Any Hour", facts: ["Open 24/7", "Goregaon West, Mumbai"] });
}
