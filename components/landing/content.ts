import type { StaticImageData } from "next/image";
import type { IconSvgElement } from "@hugeicons/react";
import {
  AirplaneTakeOff01Icon,
  Bus01Icon,
  Car01Icon,
  Clock01Icon,
  Route02Icon,
} from "@hugeicons/core-free-icons";
import { routesData, type RouteItem } from "@/data/routesData";
import { siteConfig } from "@/data/siteConfig";
import tripAirport from "@/assets/scenes/trip-airport.webp";
import tripGroups from "@/assets/scenes/trip-groups.webp";
import tripLocal from "@/assets/scenes/trip-local.webp";
import tripOutstation from "@/assets/scenes/trip-outstation.webp";
import fleetLuxury from "@/assets/scenes/fleet-luxury.webp";
import fleetSedan from "@/assets/scenes/fleet-sedan.webp";
import fleetSuv from "@/assets/scenes/fleet-suv.webp";
import fleetTempo from "@/assets/scenes/fleet-tempo.webp";
import step1 from "@/assets/scenes/step-1.webp";
import step2 from "@/assets/scenes/step-2.webp";
import step3 from "@/assets/scenes/step-3.webp";

/*
 * Landing page copy. Every fact here comes from the existing catalog
 * (`data/servicesData.ts`, `data/routesData.ts`, `data/siteConfig.ts`) or from
 * what the owner has confirmed (own white fleet, PRD D4). Claims the owner
 * has not confirmed (ratings, customer counts, client names, "verified
 * drivers") are deliberately left out. See docs/owner-todo.md.
 */

export const routeMarquee = ["Mumbai → Pune", "Lonavala", "Nashik", "Shirdi", "Goa", "Mahabaleshwar", "Alibaug", "Airport 24/7", "Ashtavinayak", "Tempo Travellers"];

/** Smallest and largest seat counts in the catalog: sedan to tourist coach. */
const SEATS_MIN = 4;
const SEATS_MAX = 52;

export const highlights = [
  { value: "24/7", label: "Bookings, pickups & airport runs" },
  { value: String(routesData.length), label: "Popular routes from Mumbai" },
  { value: `${SEATS_MIN}–${SEATS_MAX}`, label: "Seats: sedan to tourist coach" },
  { value: "1", label: "WhatsApp message to book" },
];

export type Trip = {
  id?: string;
  image: StaticImageData;
  focus: string;
  icon: IconSvgElement;
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
  href: string;
  linkLabel: string;
  alt: string;
};

export const trips: Trip[] = [
  {
    id: "trips",
    image: tripOutstation,
    focus: "55% 50%",
    icon: Route02Icon,
    eyebrow: "Outstation cabs",
    title: "Mumbai to anywhere.",
    body: "One-way drops and round trips to Pune, Lonavala, Nashik, Shirdi, Goa and beyond, with pickup from your door.",
    points: ["One-way & round trip", "Doorstep pickup", "Sedan, SUV or tempo traveller", "Day or night departures"],
    href: "/mumbai/outstation-cabs",
    linkLabel: "Outstation cabs",
    alt: "A white Taxiyaa cab on a highway",
  },
  {
    image: tripAirport,
    focus: "50% 50%",
    icon: AirplaneTakeOff01Icon,
    eyebrow: "Airport transfers",
    title: "Flights at 4 am? Fine.",
    body: "Pickups and drops at Mumbai airport, Terminal 1 and Terminal 2, around the clock, with room for your luggage.",
    points: ["Terminal 1 & Terminal 2", "Pickups & drops 24/7", "Fixed airport packages", "Sedan to Innova Crysta"],
    href: "/mumbai/airport-taxi",
    linkLabel: "Airport transfers",
    alt: "A chauffeur loading luggage into a cab at the airport",
  },
  {
    image: tripLocal,
    focus: "55% 50%",
    icon: Clock01Icon,
    eyebrow: "Local, by the hour",
    title: "A car and driver, for as long as you need.",
    body: "Meetings, shopping, hospital visits or a day around Mumbai: hire a cab with a driver by the hour and make as many stops as you like.",
    points: ["Hourly local hire", "Multiple stops", "Sedan to luxury car", "Anywhere in Mumbai"],
    href: "/mumbai/car-rental",
    linkLabel: "Local car rental",
    alt: "A white sedan on a Mumbai road",
  },
  {
    image: tripGroups,
    focus: "50% 50%",
    icon: Bus01Icon,
    eyebrow: "Groups & pilgrimages",
    title: "Bring the whole family.",
    body: "Tempo travellers, Force Urbania vans and buses for family trips, weddings and pilgrimages such as Ashtavinayak, Shirdi and the Jyotirlinga circuit.",
    points: ["Tempo traveller 12 & 17 seats", "Force Urbania vans", "Buses up to 52 seats", "Temple tour packages"],
    href: "/mumbai/tempo-traveller",
    linkLabel: "Tempo travellers & buses",
    alt: "A white passenger van at night",
  },
];

export type FleetClass = {
  image: StaticImageData;
  plate: string;
  title: string;
  models: string;
  from: string;
  alt: string;
};

/** Rates are the per-km figures already published in data/servicesData.ts. */
export const fleet: FleetClass[] = [
  { image: fleetSedan, plate: "Sedan · 4 seats", title: "Sedan", models: "Swift Dzire, Etios or similar", from: "₹12/km", alt: "White sedan taxi" },
  { image: fleetSuv, plate: "SUV · 6–7 seats", title: "SUV & MPV", models: "Ertiga, Innova Crysta or similar", from: "₹15/km", alt: "White Innova Crysta" },
  { image: fleetTempo, plate: "Van · 9–17 seats", title: "Tempo traveller & vans", models: "Tempo traveller, Force Urbania", from: "₹20/km", alt: "White passenger van" },
  { image: fleetLuxury, plate: "Luxury · coaches", title: "Luxury cars & buses", models: "Fortuner, Mercedes-Benz, mini bus, AC coach", from: "₹30/km", alt: "Black luxury sedan" },
];

export type RouteCard = {
  slug: string;
  from: string;
  to: string;
  distance: string;
  duration: string;
  fare: string | null;
  category: RouteItem["category"];
  /** Places on the way, shown as "highlights" on the card (as on the live site). */
  keyAttractions: string[];
};

/** "3.0 Hours" → "3 h", "2.5 Hours" → "2.5 h", "2-3 Days" stays. */
function shortDuration(value: string): string {
  const m = value.match(/^(\d+(?:\.\d+)?)\s*Hours?$/i);
  return m ? `${Number(m[1])} h` : value.replace(/Days?/i, "days");
}

export const routes: RouteCard[] = routesData.map((r) => ({
  slug: r.slug,
  from: r.from,
  to: r.to,
  distance: r.distance,
  duration: shortDuration(r.duration),
  // "Custom Quote" routes (multi-day circuits) show no price.
  fare: r.startingFare.startsWith("₹") ? r.startingFare : null,
  category: r.category,
  keyAttractions: r.keyAttractions,
}));

export const steps = [
  { image: step1, alt: "", title: "Doorstep pickup", body: "Your cab comes to your home, office or hotel, at the time you asked for." },
  { image: step2, alt: "", title: "Sit back and ride", body: "A clean car and a driver who knows the road. Stop for chai whenever you like." },
  {
    image: step3,
    alt: "",
    title: "Pay the way you like",
    // Same methods as siteConfig.paymentAccepted.
    body: "UPI, debit or credit card, net banking or cash. Whatever suits you.",
  },
];

export const vehicleOptions = ["Sedan (Dzire / Etios)", "SUV (Ertiga)", "Innova Crysta", "Fortuner / luxury car", "Tempo traveller", "Force Urbania", "Bus", "Not sure — suggest one"];

export const faqs = [
  {
    q: "How do I book a cab?",
    a: "Fill in the booking form at the top of this page, which opens WhatsApp with your trip details, or call us. We reply with the fare and confirm your car.",
  },
  {
    q: "How are outstation fares worked out?",
    a: "By distance (per km) for your car, plus the driver allowance and toll charges. We tell you the fare and what it covers before you confirm.",
  },
  {
    q: "Can I book a one-way drop?",
    a: "Yes. We do one-way outstation drops from Mumbai to Pune, Lonavala, Nashik, Shirdi, Goa and more, as well as round trips.",
  },
  {
    q: "Are night charges extra?",
    a: "A driver night allowance applies to highway journeys between 11 pm and 6 am.",
  },
  {
    q: "Do you pick up from Mumbai airport?",
    a: "Yes, from Terminal 1 and Terminal 2, for both pickups and drops, at any hour.",
  },
  {
    q: "How can I pay?",
    a: `${siteConfig.paymentAccepted.join(", ")}.`,
  },
];

export const tripIcon = Car01Icon;
