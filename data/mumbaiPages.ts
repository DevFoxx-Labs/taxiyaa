import type { StaticImageData } from "next/image";
import corporateScene from "@/assets/scenes/corporate.webp";
import fleetLuxury from "@/assets/scenes/fleet-luxury.webp";
import fleetSedan from "@/assets/scenes/fleet-sedan.webp";
import fleetSuv from "@/assets/scenes/fleet-suv.webp";
import fleetTempo from "@/assets/scenes/fleet-tempo.webp";
import tripAirport from "@/assets/scenes/trip-airport.webp";
import tripGroups from "@/assets/scenes/trip-groups.webp";
import tripLocal from "@/assets/scenes/trip-local.webp";
import tripOutstation from "@/assets/scenes/trip-outstation.webp";
import { getServiceBySlug, type ServiceItem } from "./servicesData";
import type { Faq } from "@/lib/jsonld";

/*
 * Mumbai keyword pages (/mumbai/[slug]).
 *
 * Original copy written for Taxiyaa. It is NOT copied from any competitor:
 * copied text is a copyright problem, and Google filters duplicate pages out
 * of results anyway.
 *
 * Fact rules (same as the home page, see components/landing/content.ts):
 * - vehicles, seat counts and per-km rates come from data/servicesData.ts via
 *   `vehiclesFrom`, so a price change is made in one place;
 * - no ratings, customer counts, client names, years in business, "verified"
 *   or "guaranteed" claims until the owner confirms them (docs/owner-todo.md);
 * - policy answers (tolls, night allowance, payment) repeat what the catalog
 *   already says, and otherwise say the quote states it.
 */

export type MumbaiSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type MumbaiPage = {
  slug: string;
  /** Short name for breadcrumbs, nav and cards. */
  name: string;
  /** <title> core; the layout appends " | Taxiyaa". Keep it ≤ 49 characters. */
  metaTitle: string;
  /** Lead for the meta description; lib/seo pads it into 150–160 characters. */
  metaLead: string;
  eyebrow: string;
  h1: string;
  lead: string;
  image: StaticImageData;
  focus?: string;
  /** schema.org Service.serviceType */
  serviceType: string;
  facts: string[];
  /** Catalog services whose vehicles this page lists. */
  vehicleSources: string[];
  vehiclesTitle: string;
  sections: MumbaiSection[];
  /** Route slugs from data/routesData.ts to link to. */
  routeSlugs: string[];
  faqs: Faq[];
  /** Other /mumbai slugs to link to. */
  related: string[];
  /** Prefilled WhatsApp message. */
  message: string;
};

/** Vehicles from one or more catalog services, de-duplicated by name. */
export function vehiclesFrom(serviceSlugs: string[]): ServiceItem["recommendedVehicles"] {
  const seen = new Set<string>();
  const out: ServiceItem["recommendedVehicles"] = [];
  for (const slug of serviceSlugs) {
    for (const v of getServiceBySlug(slug)?.recommendedVehicles ?? []) {
      if (seen.has(v.name)) continue;
      seen.add(v.name);
      out.push(v);
    }
  }
  return out;
}

const commonBooking: Faq = {
  q: "How do I book?",
  a: "Send us your pickup point, destination, date, time and number of passengers on WhatsApp, use the quote form, or call us. We reply with the fare and the car, and confirm once you agree.",
};

const commonPayment: Faq = {
  q: "How can I pay?",
  a: "UPI, debit or credit card, net banking or cash.",
};

export const mumbaiPages: MumbaiPage[] = [
  {
    slug: "car-rental",
    name: "Car on rent in Mumbai",
    metaTitle: "Car on Rent in Mumbai with Driver",
    metaLead: "Hire a car on rent in Mumbai with a driver: sedan, Ertiga or Innova Crysta for local, airport and outstation trips.",
    eyebrow: "Car rental · Mumbai",
    h1: "Car on rent in Mumbai, with a driver.",
    lead: "A clean sedan, Ertiga or Innova Crysta and a driver who knows the city, for a few hours, a full day or a trip out of town. Picked up from your door anywhere in Mumbai.",
    image: fleetSedan,
    serviceType: "Chauffeur-driven car rental",
    facts: ["Open 24/7", "Sedan from ₹12/km", "Local, airport & outstation"],
    vehicleSources: ["car-rental-local-outstation"],
    vehiclesTitle: "Cars for every group size",
    sections: [
      {
        title: "Why hire a car instead of hailing one",
        paragraphs: [
          "An app cab is fine for one short hop. A rented car with a driver is better when the day has several stops: a meeting in BKC, lunch in Lower Parel, a client in Powai, back home to Goregaon. The car waits for you, your bags stay in the boot, and you are not re-booking and re-negotiating at every stop.",
          "It also suits trips where you want the same car and driver from start to finish: a hospital visit with an elderly parent, a family function across town, or a weekend run to Lonavala.",
        ],
      },
      {
        title: "Ways to hire",
        bullets: [
          "Local hire by the hour: as many stops as you like within Mumbai",
          "Airport transfers to and from Terminal 1 and Terminal 2",
          "One-way outstation drops to Pune, Nashik, Shirdi, Goa and more",
          "Round trips and multi-day trips with the same driver",
          "Railway station pickups and drops: CSMT, Dadar, Bandra Terminus, LTT",
        ],
      },
      {
        title: "Which car should you choose?",
        paragraphs: [
          "Up to four people with normal luggage: a sedan such as the Swift Dzire or Etios is the most economical. Five or six people, or a family with suitcases: the Ertiga gives a third row. Seven people, long highway drives or when comfort matters most: the Innova Crysta has the most legroom and a smooth, quiet ride. For a group larger than seven, see our tempo traveller page.",
        ],
      },
    ],
    routeSlugs: ["mumbai-to-pune-cab", "mumbai-to-lonavala-cab", "mumbai-to-shirdi-taxi", "mumbai-to-mahabaleshwar-cab", "mumbai-to-alibaug-cab", "mumbai-to-nashik-taxi"],
    faqs: [
      { q: "What is the per-km rate for a car on rent in Mumbai?", a: "Our published outstation rates start at ₹12/km for a sedan, ₹15/km for an Ertiga and ₹18/km for an Innova Crysta. Local hire is quoted by the hour. Your quote shows the final fare before you confirm." },
      { q: "Is the driver included?", a: "Yes. Every Taxiyaa car comes with a driver. We do not offer self-drive cars." },
      { q: "Are tolls and driver allowance included?", a: "Outstation fares are worked out by distance for your car, plus the driver allowance and toll charges. The quote says which of these are included, so there are no surprises." },
      { q: "Are night charges extra?", a: "A driver night allowance applies to highway journeys between 11 pm and 6 am." },
      { q: "Can I book a one-way car from Mumbai?", a: "Yes. We do one-way drops to Pune, Lonavala, Nashik, Shirdi, Goa and other cities, as well as round trips." },
      commonBooking,
      commonPayment,
    ],
    related: ["airport-taxi", "outstation-cabs", "luxury-car-rental", "tempo-traveller"],
    message: "Hello Taxiyaa, I'd like a car on rent in Mumbai.",
  },
  {
    slug: "airport-taxi",
    name: "Mumbai airport taxi",
    metaTitle: "Mumbai Airport Taxi, T1 & T2, 24/7",
    metaLead: "Book a Mumbai airport taxi for pickups and drops at Terminal 1 and Terminal 2, any hour, with fixed airport packages.",
    eyebrow: "Airport transfers · Mumbai",
    h1: "Mumbai airport taxi, day or night.",
    lead: "Pickups and drops at Chhatrapati Shivaji Maharaj International Airport, Terminal 1 and Terminal 2, around the clock. Book ahead and your car is waiting when you land.",
    image: tripAirport,
    serviceType: "Airport transfer",
    facts: ["Terminal 1 & Terminal 2", "Pickups & drops 24/7", "Fixed airport packages"],
    vehicleSources: ["airport-rental-car-transfer"],
    vehiclesTitle: "Cars for airport runs",
    sections: [
      {
        title: "Arriving in Mumbai",
        paragraphs: [
          "Send us your flight number and arrival time when you book. Your driver calls you after you land and meets you at the arrival pickup area of your terminal. If the flight is late, we adjust the pickup to the new time.",
          "International arrivals often come with two or three large suitcases per person. Tell us how many bags you have, and we send a car with a boot that fits them, usually an Innova Crysta for families.",
        ],
      },
      {
        title: "Catching a flight",
        paragraphs: [
          "Mumbai traffic is hard to predict, so we plan pickups with a buffer. A 5 am flight from Terminal 2 needs a pickup in the small hours, and that is exactly when app cabs are hardest to find. Book the night before and the car comes to your door at the time you chose.",
        ],
      },
      {
        title: "Where we pick up from",
        bullets: [
          "Western suburbs: Goregaon, Malad, Andheri, Jogeshwari, Borivali, Kandivali",
          "Bandra, Khar, Santacruz, Juhu and Vile Parle",
          "South Mumbai, BKC, Lower Parel and Worli",
          "Powai, Thane, Navi Mumbai and beyond",
          "Hotels and offices: give us the address and the time",
        ],
      },
    ],
    routeSlugs: ["mumbai-to-pune-cab", "mumbai-to-lonavala-cab", "mumbai-to-nashik-taxi"],
    faqs: [
      { q: "What if my flight is delayed?", a: "Share your flight number when you book. We follow the arrival time and send the driver for when you actually land." },
      { q: "Where will the driver meet me?", a: "Your driver calls you after landing and meets you at the official arrival pickup area of Terminal 1 or Terminal 2." },
      { q: "Can I go straight from the airport to Pune or Nashik?", a: "Yes. We do direct airport-to-city drops, for example from the airport to Hinjewadi, Baner or Wakad in Pune." },
      { q: "Is the airport fare fixed?", a: "Yes. Airport runs are quoted as a fixed package for your car class, confirmed before you book." },
      commonBooking,
      commonPayment,
    ],
    related: ["car-rental", "outstation-cabs", "luxury-car-rental", "corporate-car-rental"],
    message: "Hello Taxiyaa, I'd like to book a Mumbai airport taxi.",
  },
  {
    slug: "outstation-cabs",
    name: "Outstation cabs from Mumbai",
    metaTitle: "Outstation Cabs from Mumbai, One-way",
    metaLead: "Outstation cabs from Mumbai: one-way drops and round trips to Pune, Lonavala, Nashik, Shirdi, Goa and Mahabaleshwar.",
    eyebrow: "Outstation · from Mumbai",
    h1: "Outstation cabs from Mumbai.",
    lead: "One-way drops and round trips to Pune, Lonavala, Nashik, Shirdi, Mahabaleshwar, Goa and beyond. Doorstep pickup, a driver who knows the highway, and the fare confirmed before you leave.",
    image: tripOutstation,
    focus: "55% 50%",
    serviceType: "Outstation taxi",
    facts: ["One-way & round trip", "Doorstep pickup", "Day or night departures"],
    vehicleSources: ["car-rental-local-outstation", "bus-tempo-traveller-booking"],
    vehiclesTitle: "Pick the right car for the road",
    sections: [
      {
        title: "How outstation fares work",
        paragraphs: [
          "Outstation fares are based on the distance for your car class, plus the driver allowance and toll charges. A one-way drop is priced for the drop; a round trip is priced for the full journey and the days you keep the car. We give you the complete fare, and what it covers, before you confirm.",
          "Driving at night? A driver night allowance applies to highway journeys between 11 pm and 6 am.",
        ],
      },
      {
        title: "Popular weekend and pilgrimage trips",
        bullets: [
          "Hill stations: Lonavala, Khandala, Mahabaleshwar, Panchgani, Matheran, Igatpuri",
          "Beaches: Alibaug, Nagaon, Goa",
          "Temples: Shirdi, Trimbakeshwar, Ashtavinayak, Kolhapur Mahalaxmi",
          "Cities: Pune, Nashik, Surat",
        ],
      },
    ],
    routeSlugs: ["mumbai-to-pune-cab", "mumbai-to-lonavala-cab", "mumbai-to-nashik-taxi", "mumbai-to-shirdi-taxi", "mumbai-to-goa-outstation", "mumbai-to-mahabaleshwar-cab", "mumbai-to-alibaug-cab", "mumbai-to-surat-taxi", "mumbai-to-kolhapur-mahalaxmi", "mumbai-to-igatpuri-matheran"],
    faqs: [
      { q: "Do you do one-way outstation drops?", a: "Yes, one-way drops as well as round trips, to Pune, Lonavala, Nashik, Shirdi, Goa and other cities." },
      { q: "How is the outstation fare calculated?", a: "By distance (per km) for your car, plus the driver allowance and toll charges. The quote lists the full fare before you book." },
      { q: "Can I stop on the way?", a: "Yes. Tell us about planned stops when you book; short breaks for food or a view point are normal on any trip." },
      { q: "Are night charges extra?", a: "A driver night allowance applies to highway journeys between 11 pm and 6 am." },
      commonBooking,
      commonPayment,
    ],
    related: ["car-rental", "tempo-traveller", "pilgrimage-tours", "airport-taxi"],
    message: "Hello Taxiyaa, I'd like an outstation cab from Mumbai.",
  },
  {
    slug: "tempo-traveller",
    name: "Tempo traveller on rent in Mumbai",
    metaTitle: "Tempo Traveller on Rent in Mumbai",
    metaLead: "Tempo traveller on rent in Mumbai: 12 and 17 seat AC travellers and the Force Urbania van, with a driver, for family trips and tours.",
    eyebrow: "Tempo traveller · Mumbai",
    h1: "Tempo traveller on rent in Mumbai.",
    lead: "Keep the whole group in one vehicle. 12 and 17 seat AC tempo travellers and the Force Urbania van, with a driver, for weekend trips, weddings and pilgrimages.",
    image: fleetTempo,
    serviceType: "Tempo traveller rental",
    facts: ["12 & 17 seats", "Tempo traveller & Force Urbania", "From ₹20/km"],
    vehicleSources: ["bus-tempo-traveller-booking", "maharaja-tempo-traveller-force-urbania"],
    vehiclesTitle: "Tempo travellers and the Force Urbania",
    sections: [
      {
        title: "Tempo traveller or Force Urbania?",
        paragraphs: [
          "The tempo traveller is the most economical way to move 10 to 17 people. Ours has AC with roof vents, leatherette seats with seat belts, curtains, LED cabin lights and overhead luggage racks. The Force Urbania is a newer, quieter van with a car-like ride, popular for corporate groups and weddings. The photos below are of our own vehicles.",
        ],
      },
      {
        title: "Good for",
        bullets: [
          "Family trips to Lonavala, Mahabaleshwar, Goa or Alibaug",
          "Pilgrimages: Shirdi, Ashtavinayak, Trimbakeshwar",
          "Wedding guests and baraat movement",
          "Office outings and airport groups",
        ],
      },
      {
        title: "Plan your seats",
        paragraphs: [
          "Count luggage as well as people. A 12 seater carrying 12 adults with weekend bags is comfortable; the same group with airport suitcases is better in a 17 seater. Tell us the group size and the bags, and we suggest the right vehicle.",
        ],
      },
    ],
    routeSlugs: ["mumbai-to-shirdi-taxi", "mumbai-to-ashtavinayak-tour", "mumbai-to-lonavala-cab", "mumbai-to-goa-outstation", "mumbai-to-mahabaleshwar-cab"],
    faqs: [
      { q: "What is the tempo traveller rent per km in Mumbai?", a: "Published rates start at ₹20/km for a 12 seater and ₹24/km for a 17 seater. The Force Urbania starts at ₹28/km. The quote confirms the full fare." },
      { q: "What is the difference between a tempo traveller and a Force Urbania?", a: "Both seat a group with a driver. The tempo traveller is the more economical choice and has overhead luggage racks. The Force Urbania is newer, quieter and rides more like a car." },
      { q: "Can we take a tempo traveller out of Maharashtra?", a: "Yes. Tell us the full route when you book, for example to Goa or Gujarat, and the quote includes it." },
      { q: "Are driver allowances included?", a: "Our group quotes are itemised and include fuel, the driver allowance and toll estimates." },
      commonBooking,
      commonPayment,
    ],
    related: ["mini-bus", "bus-rental", "pilgrimage-tours", "wedding-car-rental"],
    message: "Hello Taxiyaa, I'd like a tempo traveller on rent in Mumbai.",
  },
  {
    slug: "mini-bus",
    name: "Mini bus on rent in Mumbai",
    metaTitle: "Mini Bus on Rent in Mumbai, 20–35 Seats",
    metaLead: "Mini bus on rent in Mumbai: 20, 25 and 35 seat AC mini buses with a driver for weddings, office trips, schools and tours.",
    eyebrow: "Mini bus · Mumbai",
    h1: "Mini bus on rent in Mumbai.",
    lead: "When a tempo traveller is too small and a full coach is too big. AC mini buses with 20, 25 and 35 seats, with an experienced driver, for weddings, office trips, school outings and tours.",
    image: tripGroups,
    serviceType: "Mini bus rental",
    facts: ["20, 25 & 35 seats", "AC with push-back seats", "From ₹30/km"],
    vehicleSources: ["mini-bus-luxury-bus-hire"],
    vehiclesTitle: "Mini buses and coaches",
    sections: [
      {
        title: "When a mini bus makes sense",
        paragraphs: [
          "For 18 to 35 people, one mini bus is usually cheaper per seat than two tempo travellers, and it keeps the group together: one arrival time, one driver to coordinate with, and no one left waiting for the second vehicle.",
        ],
      },
      {
        title: "Popular uses",
        bullets: [
          "Wedding guest shuttles between hotel and venue",
          "Corporate offsites to Lonavala, Karjat or Alibaug",
          "School and college trips",
          "Society and family group pilgrimages",
          "Mumbai Darshan for a large group",
        ],
      },
    ],
    routeSlugs: ["mumbai-to-lonavala-cab", "mumbai-to-shirdi-taxi", "mumbai-to-ashtavinayak-tour", "mumbai-to-igatpuri-matheran"],
    faqs: [
      { q: "What is the mini bus rent per km in Mumbai?", a: "Published rates start at ₹30/km for a 20 or 25 seat AC mini bus. Your quote confirms the full fare, including the driver allowance and tolls." },
      { q: "How early should I book a mini bus?", a: "As early as you can for weddings and holiday weekends, when demand is highest. For other dates, a few days ahead is usually enough." },
      { q: "Can the bus make several pickups?", a: "Yes. Share the pickup points and times when you book and we plan the route." },
      commonBooking,
      commonPayment,
    ],
    related: ["tempo-traveller", "bus-rental", "wedding-car-rental", "corporate-car-rental"],
    message: "Hello Taxiyaa, I'd like a mini bus on rent in Mumbai.",
  },
  {
    slug: "bus-rental",
    name: "Bus rental in Mumbai",
    metaTitle: "Bus Rental in Mumbai, 45–52 Seat Coaches",
    metaLead: "Bus rental in Mumbai: 45 and 52 seat luxury coaches, buses with washroom and sleeper coaches for tours, weddings and events.",
    eyebrow: "Bus hire · Mumbai",
    h1: "Bus rental in Mumbai for big groups.",
    lead: "Luxury tourist coaches with 45 to 52 seats, buses with an onboard washroom, and sleeper coaches for overnight trips. One booking, one driver, the whole group together.",
    image: tripGroups,
    focus: "60% 50%",
    serviceType: "Bus rental",
    facts: ["45 & 52 seat coaches", "Buses with washroom", "Sleeper coaches"],
    vehicleSources: ["mini-bus-luxury-bus-hire", "bus-tempo-traveller-booking"],
    vehiclesTitle: "Buses and coaches",
    sections: [
      {
        title: "Which bus for which trip",
        bullets: [
          "Day trips and events: a luxury AC coach with push-back seats",
          "Long pilgrimages with elderly travellers: a bus with an onboard washroom, so you stop less often",
          "Overnight interstate trips: a sleeper coach with berths",
          "Smaller groups: a mini bus or tempo traveller",
        ],
      },
      {
        title: "Planning a group trip",
        paragraphs: [
          "Send us the number of passengers, the dates, the pickup points and the places you plan to visit. We suggest the bus size, plan the route and send one fare covering the whole trip.",
        ],
      },
    ],
    routeSlugs: ["mumbai-to-shirdi-taxi", "mumbai-to-goa-outstation", "mumbai-to-ashtavinayak-tour", "mumbai-to-jyotirlinga-circuit"],
    faqs: [
      { q: "What is the bus rental rate per km in Mumbai?", a: "Published rates start at ₹40/km for a luxury tourist bus, ₹45/km for a 45 or 52 seat coach and ₹50/km for a bus with a washroom. The quote confirms the full fare." },
      { q: "Do you have buses with a washroom?", a: "Yes, 35 to 45 seat coaches with an onboard washroom, popular for long family and pilgrimage tours." },
      { q: "Do you have sleeper buses?", a: "Yes, sleeper coaches with berths for overnight interstate travel." },
      commonBooking,
      commonPayment,
    ],
    related: ["mini-bus", "tempo-traveller", "pilgrimage-tours", "wedding-car-rental"],
    message: "Hello Taxiyaa, I'd like to hire a bus in Mumbai.",
  },
  {
    slug: "luxury-car-rental",
    name: "Luxury car rental in Mumbai",
    metaTitle: "Luxury Car Rental in Mumbai with Chauffeur",
    metaLead: "Luxury car rental in Mumbai with a chauffeur: Mercedes-Benz, BMW, Fortuner and Toyota Vellfire for weddings, VIPs and events.",
    eyebrow: "Luxury cars · Mumbai",
    h1: "Luxury car rental in Mumbai.",
    lead: "Mercedes-Benz, BMW, Toyota Fortuner and the Toyota Vellfire, with a chauffeur, for a wedding entry, a VIP airport pickup, a product launch or a day when the car has to make an impression.",
    image: fleetLuxury,
    serviceType: "Luxury car rental",
    facts: ["Mercedes-Benz & BMW", "Fortuner & Vellfire", "With chauffeur"],
    vehicleSources: ["luxury-car-suv-rental"],
    vehiclesTitle: "Luxury cars, SUVs and MPVs",
    sections: [
      {
        title: "Popular for",
        bullets: [
          "Groom and bride cars, with flower and ribbon styling on request",
          "VIP and leadership airport pickups",
          "Corporate delegations and roadshows",
          "Film, fashion and brand events",
          "Anniversaries and special family days",
        ],
      },
      {
        title: "Book early for wedding dates",
        paragraphs: [
          "Luxury cars are limited, and the busy wedding months fill up first. Send us the date, the venue and the timings as early as you can, and tell us if you need decoration so we can plan it.",
        ],
      },
    ],
    routeSlugs: ["mumbai-to-pune-cab", "mumbai-to-alibaug-cab", "mumbai-to-lonavala-cab"],
    faqs: [
      { q: "Which luxury cars can I rent in Mumbai?", a: "Mercedes-Benz E-Class and BMW 5 Series sedans, the Toyota Fortuner 4x4, and Toyota Vellfire or Mercedes V-Class lounge MPVs." },
      { q: "What is the luxury car rate per km?", a: "Published rates start at ₹35/km for a Fortuner, ₹55/km for a Mercedes-Benz E-Class or BMW 5 Series and ₹75/km for a Vellfire or V-Class. Your quote confirms the full fare." },
      { q: "Can you decorate the wedding car?", a: "Yes, we arrange flower and ribbon decoration for bride and groom cars on request." },
      commonBooking,
      commonPayment,
    ],
    related: ["wedding-car-rental", "corporate-car-rental", "airport-taxi", "car-rental"],
    message: "Hello Taxiyaa, I'd like to rent a luxury car in Mumbai.",
  },
  {
    slug: "wedding-car-rental",
    name: "Wedding car rental in Mumbai",
    metaTitle: "Wedding Car & Bus Rental in Mumbai",
    metaLead: "Wedding car rental in Mumbai: decorated groom cars, guest cars, tempo travellers and buses for baraat, venues and airport guests.",
    eyebrow: "Weddings · Mumbai",
    h1: "Wedding cars and guest transport in Mumbai.",
    lead: "A decorated car for the couple, a convoy of Innovas for family, tempo travellers for the baraat and buses for guests between hotel and venue. One team plans all of it.",
    image: fleetLuxury,
    focus: "40% 50%",
    serviceType: "Wedding transportation",
    facts: ["Decorated couple cars", "Guest shuttles", "Airport & station pickups"],
    vehicleSources: ["wedding-event-transportation", "luxury-car-suv-rental"],
    vehiclesTitle: "Vehicles for the wedding",
    sections: [
      {
        title: "What we handle",
        bullets: [
          "The bride and groom car, decorated with flowers and ribbons",
          "Family cars between homes, hotels and venues",
          "Tempo travellers and buses for the baraat",
          "Guest shuttles on a fixed schedule",
          "Airport and railway station pickups for out-of-town guests",
        ],
      },
      {
        title: "How to plan it with us",
        paragraphs: [
          "Send us the dates, the venues, the hotels and a rough guest count. We suggest a fleet, a schedule for the shuttles and one quote for all of it, so you have a single number to call on the day instead of ten drivers.",
        ],
      },
    ],
    routeSlugs: ["mumbai-to-alibaug-cab", "mumbai-to-lonavala-cab", "mumbai-to-goa-outstation"],
    faqs: [
      { q: "Can we get a decorated car for the groom?", a: "Yes, we offer flower and ribbon decoration for bride and groom cars, including luxury cars." },
      { q: "Can you move guests from the airport to the venue?", a: "Yes. Share arrival times and we schedule airport and station pickups for your guests." },
      { q: "Do you handle destination weddings outside Mumbai?", a: "Yes, for example in Lonavala, Alibaug or Goa. Tell us the location and dates for a quote." },
      commonBooking,
      commonPayment,
    ],
    related: ["luxury-car-rental", "tempo-traveller", "mini-bus", "bus-rental"],
    message: "Hello Taxiyaa, I'd like a quote for wedding transport in Mumbai.",
  },
  {
    slug: "corporate-car-rental",
    name: "Corporate car rental in Mumbai",
    metaTitle: "Corporate Car Rental & Staff Transport Mumbai",
    metaLead: "Corporate car rental in Mumbai: executive cars, airport runs for visitors, delegation transport and employee shift commute.",
    eyebrow: "Corporate · Mumbai",
    h1: "Corporate car rental and staff transport in Mumbai.",
    lead: "Executive sedans and Innova Crystas for visiting clients, delegations and roadshows, and cabs and shuttles for daily employee commutes. GST invoices for business bookings.",
    image: corporateScene,
    focus: "40% 50%",
    serviceType: "Corporate car rental",
    facts: ["GST invoices", "Executive sedans & Innova Crysta", "Employee shift commute"],
    vehicleSources: ["corporate-travel-solutions", "employee-transportation"],
    vehiclesTitle: "Cars for business travel",
    sections: [
      {
        title: "Business travel",
        bullets: [
          "Airport pickups for visiting clients and leadership",
          "Cars for a full day of meetings across BKC, Lower Parel, Powai and Goregaon",
          "Delegation and event transport with several cars",
          "Intercity business trips to Pune, Nashik and Surat",
        ],
      },
      {
        title: "Employee transportation",
        paragraphs: [
          "Daily pickups and drops for office shifts, with cabs for small teams and tempo travellers as staff shuttles. Share your shift timings and pickup areas, and we propose routes and vehicles on a monthly contract.",
        ],
      },
    ],
    routeSlugs: ["mumbai-to-pune-cab", "mumbai-to-surat-taxi", "mumbai-to-nashik-taxi"],
    faqs: [
      { q: "Do you give GST invoices?", a: "Yes, business bookings come with GST-compliant tax invoices." },
      { q: "Do you offer monthly contracts for employee transport?", a: "Yes. Employee commute is quoted as a monthly contract based on your shifts, routes and vehicles." },
      { q: "Can you send several cars for an event?", a: "Yes. Tell us the number of guests, the timings and the venues, and we plan the fleet." },
      commonBooking,
    ],
    related: ["airport-taxi", "luxury-car-rental", "car-rental", "mini-bus"],
    message: "Hello Taxiyaa, I'd like a quote for corporate car rental in Mumbai.",
  },
  {
    slug: "mumbai-darshan-cab",
    name: "Mumbai Darshan cab",
    metaTitle: "Mumbai Darshan by Cab: City Sightseeing",
    metaLead: "See Mumbai by cab: Gateway of India, Marine Drive, Haji Ali, Siddhivinayak, Bandra-Worli Sea Link and Juhu with a local driver.",
    eyebrow: "Sightseeing · Mumbai",
    h1: "Mumbai Darshan by cab.",
    lead: "See the city at your own pace with a car and a local driver: the Gateway of India, Marine Drive, Haji Ali, Siddhivinayak, the Sea Link and Juhu, with stops wherever you like.",
    image: tripLocal,
    focus: "55% 50%",
    serviceType: "City sightseeing tour",
    facts: ["Hire by the hour", "Stop where you like", "Sedan to tempo traveller"],
    vehicleSources: ["car-rental-local-outstation", "bus-tempo-traveller-booking"],
    vehiclesTitle: "Cars for a day in the city",
    sections: [
      {
        title: "A classic Mumbai day",
        bullets: [
          "Gateway of India and the Taj Mahal Palace hotel, with ferries to Elephanta Caves",
          "Chhatrapati Shivaji Maharaj Terminus (CSMT), a UNESCO World Heritage Site",
          "Marine Drive, the Queen's Necklace, and Girgaon Chowpatty",
          "Haji Ali Dargah and Mahalaxmi Temple",
          "Siddhivinayak Temple in Prabhadevi",
          "Bandra-Worli Sea Link, Bandstand and Mount Mary Church",
          "Juhu Beach for the evening",
        ],
      },
      {
        title: "Tips for the day",
        paragraphs: [
          "Start early: South Mumbai is easiest before the office rush, and the Gateway of India is calm in the morning. Leave temples for the times that suit you, since weekends and Tuesdays at Siddhivinayak are busy. End at Juhu or Bandstand for the sunset. With a hired car you can change the plan at any point, and your bags stay safely in the boot.",
        ],
      },
    ],
    routeSlugs: ["mumbai-to-alibaug-cab", "mumbai-to-lonavala-cab", "mumbai-to-igatpuri-matheran"],
    faqs: [
      { q: "How long does Mumbai Darshan take?", a: "Most families see the main sights in one full day. Tell us what you want to see and we suggest the hours to book." },
      { q: "Can we choose our own places?", a: "Yes. It is your car for the day, so you decide the stops and the order." },
      { q: "Do you have vehicles for a group?", a: "Yes, from a sedan for four people to tempo travellers and mini buses for larger groups." },
      commonBooking,
      commonPayment,
    ],
    related: ["car-rental", "tempo-traveller", "mini-bus", "airport-taxi"],
    message: "Hello Taxiyaa, I'd like a cab for Mumbai Darshan.",
  },
  {
    slug: "pilgrimage-tours",
    name: "Pilgrimage tours from Mumbai",
    metaTitle: "Pilgrimage Tours from Mumbai by Cab & Bus",
    metaLead: "Pilgrimage tours from Mumbai by cab, tempo traveller or bus: Shirdi, Ashtavinayak, Trimbakeshwar, Jyotirlingas and Kolhapur.",
    eyebrow: "Pilgrimage · from Mumbai",
    h1: "Pilgrimage tours from Mumbai.",
    lead: "Shirdi and Shani Shingnapur, the eight Ashtavinayak temples, Trimbakeshwar, Bhimashankar and Grishneshwar, and Kolhapur Mahalaxmi, by car, tempo traveller or bus, at a pace that suits the elders in your family.",
    image: tripGroups,
    focus: "45% 50%",
    serviceType: "Pilgrimage tour",
    facts: ["Door-to-door from Mumbai", "1 to 3 day trips", "Cars to washroom buses"],
    vehicleSources: ["pilgrimage-temple-tour-packages", "bus-tempo-traveller-booking"],
    vehiclesTitle: "Vehicles for a yatra",
    sections: [
      {
        title: "Popular circuits",
        bullets: [
          "Shirdi Sai Baba with Shani Shingnapur",
          "Ashtavinayak: the eight Ganesh temples, in 2 or 3 days",
          "Trimbakeshwar Jyotirlinga with Nashik",
          "Bhimashankar and Grishneshwar Jyotirlingas",
          "Kolhapur Mahalaxmi, with Pandharpur on request",
        ],
      },
      {
        title: "Travelling with elders",
        paragraphs: [
          "Plan fewer temples per day and more rest stops. An Ertiga or Innova Crysta is comfortable for a family of six or seven; for larger groups a tempo traveller or a bus with a washroom means fewer roadside halts. Tell us about darshan timings you want to keep and we plan the departure around them.",
        ],
      },
    ],
    routeSlugs: ["mumbai-to-shirdi-taxi", "mumbai-to-ashtavinayak-tour", "mumbai-to-jyotirlinga-circuit", "mumbai-to-nashik-taxi", "mumbai-to-kolhapur-mahalaxmi"],
    faqs: [
      { q: "How many days does the Ashtavinayak yatra take?", a: "The eight-temple circuit can be done comfortably in 2 or 3 days, depending on your pace." },
      { q: "Can we combine Shirdi with Shani Shingnapur and Trimbakeshwar?", a: "Yes, it is a common combination. Tell us how many days you have and we plan the route." },
      { q: "Is the pilgrimage priced as a package?", a: "Yes. Multi-day temple circuits are quoted as a custom package for your vehicle and days." },
      commonBooking,
      commonPayment,
    ],
    related: ["tempo-traveller", "bus-rental", "outstation-cabs", "car-rental"],
    message: "Hello Taxiyaa, I'd like to plan a pilgrimage tour from Mumbai.",
  },
  {
    slug: "innova-crysta-on-rent",
    name: "Innova Crysta on rent in Mumbai",
    metaTitle: "Innova Crysta on Rent in Mumbai",
    metaLead: "Rent a Toyota Innova Crysta in Mumbai with a driver: 7 seats, from ₹18/km, for families, airport runs and outstation trips.",
    eyebrow: "Innova Crysta · Mumbai",
    h1: "Innova Crysta on rent in Mumbai.",
    lead: "Seven seats, a big boot and a smooth, quiet ride. The Toyota Innova Crysta, with a driver, for family trips, airport runs with heavy luggage and long highway drives.",
    image: fleetSuv,
    serviceType: "Innova Crysta rental",
    facts: ["7 seats", "From ₹18/km", "With driver"],
    vehicleSources: ["car-rental-local-outstation"],
    vehiclesTitle: "Compare our cars",
    sections: [
      {
        title: "Why families choose the Crysta",
        paragraphs: [
          "The Innova Crysta has proper legroom in all three rows and room for suitcases even with seven people on board. On long drives to Goa, Mahabaleshwar or Shirdi, that comfort is the difference between arriving tired and arriving ready.",
        ],
      },
      {
        title: "Crysta or Ertiga?",
        paragraphs: [
          "Both seat six or seven. The Ertiga is more economical, from ₹15/km, and fine for city use and shorter trips. The Crysta, from ₹18/km, is bigger, quieter and better for long highway journeys and airport runs with a lot of luggage.",
        ],
      },
    ],
    routeSlugs: ["mumbai-to-goa-outstation", "mumbai-to-mahabaleshwar-cab", "mumbai-to-shirdi-taxi", "mumbai-to-pune-cab"],
    faqs: [
      { q: "What is the Innova Crysta rent per km in Mumbai?", a: "Our published rate starts at ₹18/km for outstation trips. Local and airport trips are quoted separately. The quote confirms the full fare." },
      { q: "How many people fit in an Innova Crysta?", a: "Up to seven passengers plus the driver, with luggage space behind the third row." },
      { q: "Can I get an Innova Crysta for an airport pickup?", a: "Yes, it is our most popular car for airport runs with families and heavy bags." },
      commonBooking,
      commonPayment,
    ],
    related: ["car-rental", "airport-taxi", "outstation-cabs", "tempo-traveller"],
    message: "Hello Taxiyaa, I'd like an Innova Crysta on rent in Mumbai.",
  },
];

export function getMumbaiPage(slug: string): MumbaiPage | undefined {
  return mumbaiPages.find((p) => p.slug === slug);
}
