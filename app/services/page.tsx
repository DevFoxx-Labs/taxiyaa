import { Metadata } from "next";
import ServicesDirectoryClient from "./ServicesDirectoryClient";

export const metadata: Metadata = {
  title: "Vehicle Rental Services & Fleets Directory | Taxiyaa",
  description: "Browse Taxiyaa's complete range of passenger vehicle rentals: Sedans, SUVs, Tempo Travellers, Maharaja 1x1 Recliners, Luxury Buses, Corporate Employee Transport, and Wedding Rentals.",
  keywords: [
    "car rental services",
    "tempo traveller on rent",
    "maharaja tempo traveller",
    "luxury bus rental",
    "corporate employee transportation",
    "wedding car rental",
    "airport taxi transfer",
    "taxiyaa services"
  ]
};

export default function ServicesPage() {
  return <ServicesDirectoryClient />;
}

