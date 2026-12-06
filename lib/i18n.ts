/**
 * Public-site languages (SEO-26).
 *
 * English is the default and lives at the root. Hindi pages live under /hi
 * and exist only where a translated page exists. `HI_PATHS` is the one list
 * of them, used for hreflang, the sitemap, the language switch and links.
 *
 * The Hindi text is a first draft written for Taxiyaa. It must be reviewed
 * by a fluent Hindi speaker on the owner's side before launch
 * (owner-todo 2026-12-01 #9).
 */

import { siteConfig } from "@/data/siteConfig";

export type Locale = "en" | "hi";

/** English paths that have a Hindi version at `/hi${path}` (the home page "/" pairs with "/hi"). */
export const HI_PATHS = [
  "/",
  "/mumbai",
  "/mumbai/car-rental",
  "/mumbai/airport-taxi",
  "/mumbai/outstation-cabs",
  "/mumbai/tempo-traveller",
  "/mumbai/mini-bus",
  "/mumbai/bus-rental",
  "/mumbai/luxury-car-rental",
  "/mumbai/wedding-car-rental",
  "/mumbai/corporate-car-rental",
  "/mumbai/mumbai-darshan-cab",
  "/mumbai/pilgrimage-tours",
  "/mumbai/innova-crysta-on-rent",
  "/faqs",
  "/contact",
  "/routes",
  "/routes/mumbai-to-pune-cab",
  "/routes/mumbai-to-lonavala-cab",
  "/routes/mumbai-to-nashik-taxi",
  "/routes/mumbai-to-shirdi-taxi",
  "/routes/mumbai-to-goa-outstation",
  "/routes/mumbai-to-mahabaleshwar-cab",
  "/routes/mumbai-to-alibaug-cab",
  "/routes/mumbai-to-surat-taxi",
  "/routes/mumbai-to-ashtavinayak-tour",
  "/routes/mumbai-to-jyotirlinga-circuit",
  "/routes/mumbai-to-kolhapur-mahalaxmi",
  "/routes/mumbai-to-igatpuri-matheran",
] as const;

const hiSet = new Set<string>(HI_PATHS);

export function hasHindi(enPath: string): boolean {
  return hiSet.has(enPath);
}

/** The Hindi path of an English path: "/" → "/hi", "/faqs" → "/hi/faqs". */
export function hiPath(enPath: string): string {
  return enPath === "/" ? "/hi" : `/hi${enPath}`;
}

/** A link target in the given language: the Hindi page if it exists, else the English one. */
export function localHref(enPath: string, locale: Locale): string {
  return locale === "hi" && hasHindi(enPath) ? hiPath(enPath) : enPath;
}

/** Absolute URL; the home page has no trailing slash, as its canonical always had. */
export function absoluteUrl(path: string): string {
  return path === "/" ? siteConfig.url : `${siteConfig.url}${path}`;
}

/**
 * Canonical + hreflang for a page that exists in both languages.
 * `x-default` is the English page.
 */
export function languageAlternates(enPath: string, locale: Locale) {
  const en = absoluteUrl(enPath);
  const hi = absoluteUrl(hiPath(enPath));
  return {
    canonical: locale === "hi" ? hi : en,
    languages: { "en-IN": en, "hi-IN": hi, "x-default": en },
  };
}

export const ui = {
  en: {
    home: "Home",
    skip: "Skip to content",
    breadcrumb: "Breadcrumb",
    openMenu: "Open menu",
    bookCab: "Book a cab",
    call: "Call",
    whatsapp: "WhatsApp",
    quickActions: "Quick actions",
    nav: [
      { href: "/mumbai", label: "Mumbai cabs" },
      { href: "/services", label: "Services" },
      { href: "/routes", label: "Routes" },
      { href: "/faqs", label: "FAQs" },
      { href: "/contact", label: "Contact" },
    ],
    /** Header dropdowns (the live site's Vehicles / Services / Routes menus). */
    menu: {
      vehicles: {
        label: "Our vehicles",
        href: "/#fleet",
        heading: "Sedan to 52-seat coach",
        all: "See the whole fleet",
        items: [
          { href: "/mumbai/car-rental", label: "Sedans (Swift Dzire / Etios)" },
          { href: "/mumbai/car-rental#vehicles", label: "Family SUV (Maruti Ertiga)" },
          { href: "/mumbai/innova-crysta-on-rent", label: "Toyota Innova Crysta" },
          { href: "/mumbai/tempo-traveller", label: "Tempo traveller (12 & 17 seats)" },
          { href: "/mumbai/tempo-traveller#vehicles", label: "Force Urbania van" },
          { href: "/mumbai/luxury-car-rental", label: "Luxury cars (Mercedes / BMW / Fortuner)" },
          { href: "/mumbai/mini-bus", label: "Mini bus (20–35 seats)" },
          { href: "/mumbai/bus-rental", label: "Luxury coach & washroom bus" },
        ],
      },
      services: {
        label: "Services",
        href: "/services",
        heading: "Travel services",
        all: "All services",
        items: [
          { href: "/mumbai", label: "Mumbai cabs: overview" },
          { href: "/mumbai/car-rental", label: "Car rental, local & outstation" },
          { href: "/mumbai/airport-taxi", label: "Airport taxi (T1 & T2)" },
          { href: "/mumbai/outstation-cabs", label: "Outstation cabs" },
          { href: "/mumbai/tempo-traveller", label: "Tempo traveller & Force Urbania" },
          { href: "/mumbai/mini-bus", label: "Mini bus hire" },
          { href: "/mumbai/bus-rental", label: "Luxury bus hire" },
          { href: "/mumbai/luxury-car-rental", label: "Luxury car & SUV hire" },
          { href: "/mumbai/pilgrimage-tours", label: "Pilgrimage & temple tours" },
          { href: "/mumbai/mumbai-darshan-cab", label: "Mumbai Darshan" },
          { href: "/mumbai/corporate-car-rental", label: "Corporate travel" },
          { href: "/services/employee-transportation", label: "Employee transport" },
          { href: "/mumbai/wedding-car-rental", label: "Wedding & event transport" },
          { href: "/services/flight-air-ticket-booking", label: "Flight tickets" },
          { href: "/services/other-customized-services", label: "Custom trips" },
        ],
      },
      routes: {
        label: "Outstation routes",
        href: "/routes",
        heading: "Popular expressways & circuits",
        all: "All routes",
      },
    },
    links: [
      { href: "/about", label: "About us" },
      { href: "/faqs", label: "FAQs" },
      { href: "/contact", label: "Contact" },
    ],
    topBadge: "24/7 cab service",
    topText: "Mumbai airport (CSMIA) drops · Outstation cabs · Force Urbania & minibuses",
    credit: "Designed & developed by",
    footerBlurb: "Outstation cabs, airport transfers, local hire, tempo travellers and buses from Goregaon West, Mumbai. Day or night.",
    open247: "Open 24 hours, 7 days",
    colMumbai: "Mumbai",
    colMore: "More services",
    colRoutes: "Routes",
    colCompany: "Company",
    colContact: "Contact",
    mumbaiLinks: [
      { href: "/mumbai/car-rental", label: "Car on rent" },
      { href: "/mumbai/airport-taxi", label: "Airport taxi" },
      { href: "/mumbai/outstation-cabs", label: "Outstation cabs" },
      { href: "/mumbai/tempo-traveller", label: "Tempo traveller" },
      { href: "/mumbai/mini-bus", label: "Mini bus" },
      { href: "/mumbai/bus-rental", label: "Bus rental" },
      { href: "/mumbai/luxury-car-rental", label: "Luxury cars" },
      { href: "/mumbai/mumbai-darshan-cab", label: "Mumbai Darshan" },
    ],
    moreServices: [
      { href: "/mumbai/innova-crysta-on-rent", label: "Innova Crysta on rent" },
      { href: "/mumbai/wedding-car-rental", label: "Weddings" },
      { href: "/mumbai/corporate-car-rental", label: "Corporate travel" },
      { href: "/mumbai/pilgrimage-tours", label: "Pilgrimage tours" },
      { href: "/services/employee-transportation", label: "Employee transport" },
      { href: "/services/flight-air-ticket-booking", label: "Flight tickets" },
      { href: "/services/other-customized-services", label: "Custom trips" },
    ],
    companyLinks: [
      { href: "/about", label: "About Taxiyaa" },
      { href: "/contact", label: "Contact" },
      { href: "/faqs", label: "FAQs" },
      { href: "/get-a-quote", label: "Get a quote" },
      { href: "/services", label: "All services" },
      { href: "/routes", label: "All routes" },
    ],
    rights: "All rights reserved.",
    ctaWhatsapp: "WhatsApp for a fare",
    callPrefix: "Call",
    whatsappUs: "WhatsApp us",
    readMore: "Read more",
    fromPrefix: "From ",
    vehicleNote:
      "Models are examples of each class; you get that class or a similar car. Your fare, and what it includes, is confirmed before you book.",
    switchLabel: "हिंदी",
    switchAria: "हिंदी में पढ़ें",
    wa: {
      launcher: "Chat on WhatsApp",
      close: "Close WhatsApp chat",
      greeting: "Hi! Where would you like to go?",
      hint: "Pick a trip and WhatsApp opens with your message ready. Nothing is sent until you press send.",
      options: [
        { label: "Airport taxi", message: "Hello Taxiyaa, I'd like to book an airport taxi." },
        { label: "Outstation trip", message: "Hello Taxiyaa, I'd like a fare for an outstation trip." },
        { label: "Local hire in Mumbai", message: "Hello Taxiyaa, I'd like to hire a car locally in Mumbai." },
        { label: "Tempo traveller or bus", message: "Hello Taxiyaa, I'd like a fare for a tempo traveller or bus." },
        { label: "Something else", message: "Hello Taxiyaa, I have a question." },
      ],
    },
  },
  hi: {
    home: "होम",
    skip: "सीधे मुख्य हिस्से पर जाएँ",
    breadcrumb: "आप यहाँ हैं",
    openMenu: "मेन्यू खोलें",
    bookCab: "कैब बुक करें",
    call: "कॉल",
    whatsapp: "WhatsApp",
    quickActions: "तुरंत संपर्क",
    nav: [
      { href: "/mumbai", label: "मुंबई कैब" },
      { href: "/services", label: "सेवाएँ" },
      { href: "/routes", label: "रूट" },
      { href: "/faqs", label: "सवाल-जवाब" },
      { href: "/contact", label: "संपर्क" },
    ],
    menu: {
      vehicles: {
        label: "हमारी गाड़ियाँ",
        href: "/#fleet",
        heading: "सेडान से 52 सीट कोच तक",
        all: "सारी गाड़ियाँ देखें",
        items: [
          { href: "/mumbai/car-rental", label: "सेडान (Swift Dzire / Etios)" },
          { href: "/mumbai/car-rental#vehicles", label: "फ़ैमिली SUV (Maruti Ertiga)" },
          { href: "/mumbai/innova-crysta-on-rent", label: "टोयोटा इनोवा क्रिस्टा" },
          { href: "/mumbai/tempo-traveller", label: "टेम्पो ट्रैवलर (12 और 17 सीट)" },
          { href: "/mumbai/tempo-traveller#vehicles", label: "फ़ोर्स अर्बेनिया वैन" },
          { href: "/mumbai/luxury-car-rental", label: "लग्ज़री कार (Mercedes / BMW / Fortuner)" },
          { href: "/mumbai/mini-bus", label: "मिनी बस (20–35 सीट)" },
          { href: "/mumbai/bus-rental", label: "लग्ज़री कोच और वॉशरूम वाली बस" },
        ],
      },
      services: {
        label: "सेवाएँ",
        href: "/services",
        heading: "हमारी सेवाएँ",
        all: "सभी सेवाएँ (English)",
        items: [
          { href: "/mumbai", label: "मुंबई कैब: एक नज़र में" },
          { href: "/mumbai/car-rental", label: "किराये पर कार, लोकल और आउटस्टेशन" },
          { href: "/mumbai/airport-taxi", label: "एयरपोर्ट टैक्सी (T1 और T2)" },
          { href: "/mumbai/outstation-cabs", label: "आउटस्टेशन कैब" },
          { href: "/mumbai/tempo-traveller", label: "टेम्पो ट्रैवलर और फ़ोर्स अर्बेनिया" },
          { href: "/mumbai/mini-bus", label: "मिनी बस किराये पर" },
          { href: "/mumbai/bus-rental", label: "लग्ज़री बस किराये पर" },
          { href: "/mumbai/luxury-car-rental", label: "लग्ज़री कार और SUV" },
          { href: "/mumbai/pilgrimage-tours", label: "तीर्थ और मंदिर यात्रा" },
          { href: "/mumbai/mumbai-darshan-cab", label: "मुंबई दर्शन" },
          { href: "/mumbai/corporate-car-rental", label: "कॉर्पोरेट ट्रैवल" },
          { href: "/services/employee-transportation", label: "Employee transport (English)" },
          { href: "/mumbai/wedding-car-rental", label: "शादी और इवेंट ट्रांसपोर्ट" },
          { href: "/services/flight-air-ticket-booking", label: "Flight tickets (English)" },
          { href: "/services/other-customized-services", label: "Custom trips (English)" },
        ],
      },
      routes: {
        label: "आउटस्टेशन रूट",
        href: "/routes",
        heading: "लोकप्रिय एक्सप्रेसवे और सर्किट",
        all: "सभी रूट",
      },
    },
    links: [
      { href: "/about", label: "हमारे बारे में" },
      { href: "/faqs", label: "सवाल-जवाब" },
      { href: "/contact", label: "संपर्क" },
    ],
    topBadge: "24/7 कैब सर्विस",
    topText: "मुंबई एयरपोर्ट (CSMIA) ड्रॉप · आउटस्टेशन कैब · फ़ोर्स अर्बेनिया और मिनी बस",
    credit: "डिज़ाइन और डेवलपमेंट:",
    footerBlurb: "गोरेगाँव वेस्ट, मुंबई से आउटस्टेशन कैब, एयरपोर्ट ट्रांसफ़र, लोकल किराये की कार, टेम्पो ट्रैवलर और बस। दिन हो या रात।",
    open247: "24 घंटे, सातों दिन खुला",
    colMumbai: "मुंबई",
    colMore: "और सेवाएँ",
    colRoutes: "रूट",
    colCompany: "कंपनी",
    colContact: "संपर्क",
    mumbaiLinks: [
      { href: "/mumbai/car-rental", label: "किराये पर कार" },
      { href: "/mumbai/airport-taxi", label: "एयरपोर्ट टैक्सी" },
      { href: "/mumbai/outstation-cabs", label: "आउटस्टेशन कैब" },
      { href: "/mumbai/tempo-traveller", label: "टेम्पो ट्रैवलर" },
      { href: "/mumbai/mini-bus", label: "मिनी बस" },
      { href: "/mumbai/bus-rental", label: "बस किराये पर" },
      { href: "/mumbai/luxury-car-rental", label: "लग्ज़री कार" },
      { href: "/mumbai/mumbai-darshan-cab", label: "मुंबई दर्शन" },
    ],
    moreServices: [
      { href: "/mumbai/innova-crysta-on-rent", label: "इनोवा क्रिस्टा किराये पर" },
      { href: "/mumbai/wedding-car-rental", label: "शादी के लिए गाड़ियाँ" },
      { href: "/mumbai/corporate-car-rental", label: "कॉर्पोरेट ट्रैवल" },
      { href: "/mumbai/pilgrimage-tours", label: "तीर्थ यात्रा" },
      { href: "/services/employee-transportation", label: "Employee transport (English)" },
      { href: "/services/flight-air-ticket-booking", label: "Flight tickets (English)" },
    ],
    companyLinks: [
      { href: "/contact", label: "संपर्क" },
      { href: "/faqs", label: "सवाल-जवाब" },
      { href: "/about", label: "About Taxiyaa (English)" },
      { href: "/get-a-quote", label: "किराया पूछें (English)" },
      { href: "/routes", label: "सभी रूट" },
    ],
    rights: "सर्वाधिकार सुरक्षित।",
    ctaWhatsapp: "किराया जानने के लिए WhatsApp करें",
    callPrefix: "कॉल करें",
    whatsappUs: "WhatsApp करें",
    readMore: "और पढ़ें",
    fromPrefix: "शुरुआत ",
    vehicleNote:
      "मॉडल हर क्लास के उदाहरण हैं; आपको उसी क्लास की यही या मिलती-जुलती गाड़ी मिलेगी। बुकिंग से पहले आपका किराया और उसमें क्या-क्या शामिल है, यह पक्का बता दिया जाता है।",
    switchLabel: "English",
    switchAria: "Read in English",
    wa: {
      launcher: "WhatsApp पर बात करें",
      close: "WhatsApp चैट बंद करें",
      greeting: "नमस्ते! आप कहाँ जाना चाहते हैं?",
      hint: "यात्रा चुनें, WhatsApp आपका संदेश लिखा हुआ खोलेगा। जब तक आप भेजें नहीं दबाते, कुछ नहीं जाता।",
      options: [
        { label: "एयरपोर्ट टैक्सी", message: "नमस्ते Taxiyaa, मुझे एयरपोर्ट टैक्सी बुक करनी है।" },
        { label: "आउटस्टेशन यात्रा", message: "नमस्ते Taxiyaa, मुझे आउटस्टेशन यात्रा का किराया जानना है।" },
        { label: "मुंबई में लोकल कार", message: "नमस्ते Taxiyaa, मुझे मुंबई में लोकल के लिए कार चाहिए।" },
        { label: "टेम्पो ट्रैवलर या बस", message: "नमस्ते Taxiyaa, मुझे टेम्पो ट्रैवलर या बस का किराया जानना है।" },
        { label: "कुछ और", message: "नमस्ते Taxiyaa, मेरा एक सवाल है।" },
      ],
    },
  },
} as const;

export type Ui = (typeof ui)[Locale];

/** "₹12/km" stays; English vehicle labels from the catalog get a Hindi form. */
const hiCapacity = (capacity: string) => capacity.replace(/Seats?/i, "सीट");

const hiPrice: Record<string, string> = {
  "Fixed Airport Package": "तय एयरपोर्ट पैकेज",
  "Corporate Tariff": "कॉर्पोरेट रेट",
  "Monthly Contract": "मासिक कॉन्ट्रैक्ट",
  "Wedding Package": "शादी पैकेज",
  "Custom Package": "कस्टम पैकेज",
  "Custom Quote": "कस्टम कोटेशन",
  "Bundled Discount": "पैकेज छूट",
};

const hiType: Record<string, string> = {
  "Executive Sedan": "एग्ज़ीक्यूटिव सेडान",
  "Family SUV": "फ़ैमिली SUV",
  "Luxury SUV": "लग्ज़री SUV",
  "Luxury Minibus": "लग्ज़री मिनी बस",
  "Executive Coach": "एग्ज़ीक्यूटिव कोच",
  "Full Coach": "बड़ी बस",
  "Luxury Monocoque Van": "लग्ज़री वैन",
  "Premium Van": "प्रीमियम वैन",
  "VIP Luxury Coach": "VIP लग्ज़री कोच",
  "Luxury Sedan": "लग्ज़री सेडान",
  "VIP Lounge MPV": "VIP लाउंज MPV",
  "Executive Bus": "एग्ज़ीक्यूटिव बस",
  "Volvo Coach": "लग्ज़री कोच",
  "Restroom Coach": "वॉशरूम वाली बस",
  "Family Pilgrimage SUV": "तीर्थ यात्रा के लिए SUV",
  "Group Devotional Coach": "ग्रुप तीर्थ यात्रा कोच",
  "Executive SUV": "एग्ज़ीक्यूटिव SUV",
  "Corporate Sedan": "कॉर्पोरेट सेडान",
  "Shift Commute Cab": "शिफ़्ट कैब",
  "Staff Shuttle": "स्टाफ़ शटल",
  "Luxury Guest Convoy": "मेहमानों के लिए लग्ज़री कार",
  "Barat & Guest Coach": "बारात और मेहमानों की बस",
  "Custom Tour Vehicle": "कस्टम टूर गाड़ी",
};

export type VehicleText = { name: string; type: string; capacity: string; price: string };

export function localVehicle(v: VehicleText, locale: Locale): VehicleText {
  if (locale === "en") return v;
  return { name: v.name, type: hiType[v.type] ?? v.type, capacity: hiCapacity(v.capacity), price: hiPrice[v.price] ?? v.price };
}

/** Route destinations in Devanagari, for the Hindi route cards. */
export const hiPlace: Record<string, string> = {
  Mumbai: "मुंबई",
  Pune: "पुणे",
  Lonavala: "लोनावला",
  Nashik: "नाशिक",
  Shirdi: "शिरडी",
  Goa: "गोवा",
  Mahabaleshwar: "महाबलेश्वर",
  Alibaug: "अलीबाग",
  Surat: "सूरत",
  "Ashtavinayak Circuit": "अष्टविनायक",
  "Jyotirlinga Shrines": "ज्योतिर्लिंग",
  Kolhapur: "कोल्हापुर",
  "Igatpuri / Matheran": "इगतपुरी / माथेरान",
};

/** "3.0 Hours" → "3 घंटे", "2-3 Days" → "2-3 दिन". */
export function hiDuration(value: string): string {
  const h = value.match(/^(\d+(?:\.\d+)?)\s*Hours?$/i);
  if (h) return `${Number(h[1])} घंटे`;
  return value.replace(/Days?/i, "दिन");
}
