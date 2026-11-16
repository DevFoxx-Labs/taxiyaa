import { ogContentType, ogImageResponse, ogSize } from "@/lib/og";

export const alt =
  "Taxiyaa — 24/7 cabs, outstation taxis and CSMIA airport transfers in Mumbai";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImageResponse({
    eyebrow: "Mumbai / Goregaon West",
    title: "24/7 Cabs, Outstation Taxis & Airport Transfers",
    subtitle: "CSMIA transfers, Pune / Shirdi / Goa drops, Tempo Travellers & luxury vans",
  });
}
