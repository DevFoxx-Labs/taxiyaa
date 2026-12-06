import { ogContentType, ogImageResponse, ogSize } from "@/lib/og";

export const alt = "Get a cab fare from Taxiyaa";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImageResponse({ eyebrow: "Get a quote", title: "Your Fare in One Message", facts: ["Open 24/7", "Goregaon West, Mumbai"] });
}
