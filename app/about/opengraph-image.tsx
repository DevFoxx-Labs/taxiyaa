import { ogContentType, ogImageResponse, ogSize } from "@/lib/og";

export const alt = "About Taxiyaa";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImageResponse({ eyebrow: "About Taxiyaa", title: "A Mumbai Cab Company With Its Own Fleet", facts: ["Open 24/7", "Goregaon West, Mumbai"] });
}
