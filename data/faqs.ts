import type { Faq } from "@/lib/jsonld";
import { siteConfig } from "./siteConfig";

/*
 * The /faqs page. Answers repeat facts already published in the catalog
 * (data/servicesData.ts) and the site config. Where a policy has not been
 * confirmed by the owner (how kilometres are counted, waiting, extra luggage,
 * breakdowns, cancellations), the answer says the quote states it, rather
 * than inventing a rule. See docs/owner-todo.md 2026-12-01 (SEO pages).
 */

export type FaqGroup = { id: string; title: string; faqs: Faq[] };

export const faqGroups: FaqGroup[] = [
  {
    id: "booking",
    title: "Booking",
    faqs: [
      { q: "How do I book a Taxiyaa cab?", a: "Send your pickup point, destination, date, time and number of passengers on WhatsApp, use the quote form, or call us. We reply with the fare and the car, and confirm once you agree." },
      { q: "Can I book for right now?", a: "Yes, call us. We are open 24 hours, and if a car is free near you we send it. For early flights and long trips, booking the day before is safer." },
      { q: "Which cities do you serve?", a: `We are based in Mumbai and pick up across Mumbai, Thane and Navi Mumbai. Outstation trips go to ${siteConfig.areaServed.filter((a) => a.name !== "Mumbai").map((a) => a.name).join(", ")} and beyond.` },
      { q: "Will I get the driver's details?", a: "Yes. You get the driver's name, number and car plate before pickup." },
      { q: "Is there a self-drive option?", a: "No. Every Taxiyaa vehicle comes with a driver." },
    ],
  },
  {
    id: "fares",
    title: "Fares & payment",
    faqs: [
      { q: "How are outstation fares worked out?", a: "By distance (per km) for your car, plus the driver allowance and toll charges. We tell you the full fare, and what it covers, before you confirm." },
      { q: "How are kilometres counted?", a: "Your quote states how kilometres are counted for your trip and how many are included, so you know the full fare before you travel." },
      { q: "Who pays tolls, state taxes and parking?", a: "The quote says whether tolls, interstate taxes and parking are included in the fare or paid as per actuals during the trip." },
      { q: "Are night charges extra?", a: "A driver night allowance applies to highway journeys between 11 pm and 6 am." },
      { q: "How can I pay?", a: `${siteConfig.paymentAccepted.join(", ")}.` },
      { q: "Do you give GST invoices?", a: "Yes, business bookings come with GST-compliant tax invoices." },
    ],
  },
  {
    id: "trip",
    title: "On the trip",
    faqs: [
      { q: "What if I have a lot of luggage?", a: "Tell us the number and size of bags when you book. We suggest a car with enough boot space, for example an Innova Crysta instead of a sedan." },
      { q: "Can we stop on the way?", a: "Yes. Short stops for food, rest or a view point are normal. Tell us about longer planned stops when you book so the quote includes them." },
      { q: "What happens if the car breaks down?", a: "Call us straight away on the number in your booking. Our team arranges help or another vehicle so you can continue your trip." },
      { q: "Can I change my booking?", a: "Yes, message or call us as early as you can with the new time or route and we update it." },
    ],
  },
  {
    id: "airport",
    title: "Airport transfers",
    faqs: [
      { q: "Do you pick up from Mumbai airport?", a: "Yes, from Terminal 1 and Terminal 2, for pickups and drops, at any hour." },
      { q: "What if my flight is delayed?", a: "Share your flight number when you book. We follow the arrival time and send the driver for when you actually land." },
      { q: "Where will the driver meet me?", a: "Your driver calls you after landing and meets you at the official arrival pickup area." },
    ],
  },
  {
    id: "groups",
    title: "Groups, weddings & tours",
    faqs: [
      { q: "What is the biggest vehicle you have?", a: "Luxury tourist coaches with up to 52 seats. We also have mini buses, tempo travellers, Force Urbania vans and buses with a washroom." },
      { q: "Do you plan pilgrimage tours?", a: "Yes: Shirdi, Ashtavinayak, Trimbakeshwar, the Jyotirlinga circuit and Kolhapur, quoted as a custom package for your vehicle and days." },
      { q: "Can you handle transport for a wedding?", a: "Yes, from a decorated car for the couple to guest shuttles, baraat tempo travellers and airport pickups." },
    ],
  },
];

export const allFaqs: Faq[] = faqGroups.flatMap((g) => g.faqs);
