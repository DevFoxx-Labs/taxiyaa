import { ogContentType, ogImageResponse, ogSize } from "@/lib/og";

export const alt = "Taxiyaa outstation cab routes from Mumbai";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImageResponse({ eyebrow: "Outstation routes", title: "Outstation Cabs from Mumbai", facts: ["Open 24/7", "Goregaon West, Mumbai"] });
}
