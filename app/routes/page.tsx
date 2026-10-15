import { Metadata } from "next";
import RoutesDirectoryClient from "./RoutesDirectoryClient";

export const metadata: Metadata = {
  title: "Outstation Cabs & Intercity Taxi Routes Directory | Taxiyaa",
  description: "Browse all 29+ popular outstation cab routes across Delhi NCR, Mumbai, Pune, Himachal, Uttarakhand, and South India. Zero surge pricing, verified chauffeurs, sanitized cabs.",
  keywords: [
    "outstation cab routes",
    "intercity taxi directory",
    "delhi to agra cab",
    "delhi to jaipur cab",
    "mumbai to pune cab",
    "mumbai to shirdi cab",
    "char dham yatra cab",
    "taxiyaa routes"
  ]
};

export default function RoutesPage() {
  return <RoutesDirectoryClient />;
}

