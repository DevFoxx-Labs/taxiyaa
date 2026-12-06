import type { StaticImageData } from "next/image";
import { CheckList, CtaBand, FaqList, LinkCards, PageHero, Prose, Section, VehicleGrid } from "./blocks";
import { PageShell } from "./page-shell";
import { getMumbaiPage } from "@/data/mumbaiPages";
import { getHiMumbaiPage } from "@/data/hi/mumbaiPages";
import { hiRoutes } from "@/data/hi/routes";
import { routesData, type RouteItem } from "@/data/routesData";
import fleetSuv from "@/assets/scenes/fleet-suv.webp";
import tripGroups from "@/assets/scenes/trip-groups.webp";
import tripLocal from "@/assets/scenes/trip-local.webp";
import tripOutstation from "@/assets/scenes/trip-outstation.webp";
import { faqPage, providerRef, type Faq } from "@/lib/jsonld";
import { hiDuration, hiPlace, localHref, type Locale } from "@/lib/i18n";
import { canonicalUrl } from "@/lib/seo";

/*
 * Outstation route pages, /routes/[slug] and /hi/routes/[slug].
 *
 * Everything route-specific comes from data/routesData.ts; the Hindi words
 * for the same fields come from data/hi/routes.ts. The extra copy ("plan
 * your trip", the templated FAQs) is built from those same fields, so each
 * page states its own distance, time, fares and sights, and the policy
 * answers repeat only what the catalog already says.
 */

const sceneFor: Record<RouteItem["category"], { image: StaticImageData; focus: string }> = {
  expressway: { image: tripOutstation, focus: "55% 50%" },
  "hill-station": { image: fleetSuv, focus: "50% 50%" },
  coastal: { image: tripLocal, focus: "55% 50%" },
  pilgrimage: { image: tripGroups, focus: "45% 50%" },
};

const relatedFor: Record<RouteItem["category"], string[]> = {
  expressway: ["outstation-cabs", "car-rental", "airport-taxi"],
  "hill-station": ["outstation-cabs", "innova-crysta-on-rent", "tempo-traveller"],
  coastal: ["outstation-cabs", "car-rental", "tempo-traveller"],
  pilgrimage: ["pilgrimage-tours", "tempo-traveller", "bus-rental"],
};

export const hasFare = (r: RouteItem) => r.startingFare.startsWith("₹");

/** "3.0 Hours" → "3 hours" / "3 घंटे"; "2-3 Days" → "2-3 days" / "2-3 दिन". */
export function routeDuration(value: string, locale: Locale): string {
  if (locale === "hi") return hiDuration(value);
  const m = value.match(/^(\d+(?:\.\d+)?)\s*Hours?$/i);
  if (m) return `${Number(m[1])} hours`;
  return value.toLowerCase();
}

/** "650 km Circuit" → "650 km सर्किट". */
function routeDistance(value: string, locale: Locale): string {
  return locale === "hi" ? value.replace(/Circuit/i, "सर्किट") : value;
}

/** "Executive Sedan (4 Seats)" → "4 seats"; "Coach (32 Berths)" → "32 berths". */
function seats(type: string, locale: Locale): string {
  const m = type.match(/\((\d+(?:-\d+)?)\s*(Seats?|Berths?)\)/i);
  if (!m) return locale === "hi" ? "सीटें अलग-अलग" : "Seats vary";
  const berth = /berth/i.test(m[2]);
  if (locale === "hi") return `${m[1]} ${berth ? "बर्थ" : "सीट"}`;
  return `${m[1]} ${berth ? "berths" : "seats"}`;
}

const hiRouteType: Record<string, string> = {
  Sedan: "सेडान",
  SUV: "SUV",
  "Luxury SUV": "लग्ज़री SUV",
  "Family SUV": "फ़ैमिली SUV",
  "Executive Sedan": "एग्ज़ीक्यूटिव सेडान",
  "Group Minibus": "ग्रुप मिनी बस",
  "Premium Van": "प्रीमियम वैन",
  Coach: "कोच",
};

/** "₹2,499 Flat / ₹12 per km" → "₹2,499 फ़िक्स्ड / ₹12 प्रति km". */
function hiFare(fare: string): string {
  return fare
    .replace(/Custom Package/i, "कस्टम पैकेज")
    .replace(/\bFlat\b/i, "फ़िक्स्ड")
    .replace(/per km/i, "प्रति km");
}

function place(name: string, locale: Locale) {
  return locale === "hi" ? (hiPlace[name] ?? name) : name;
}

const copy = {
  en: {
    routes: "Routes",
    crumb: (to: string) => `Mumbai to ${to}`,
    eyebrow: (to: string) => `Outstation · Mumbai to ${to}`,
    about: (t: string) => `About ${t}`,
    sedanFrom: (f: string) => `Sedan from ${f}`,
    customQuote: "Custom quote",
    glanceEyebrow: "At a glance",
    glanceTitle: "The trip in numbers",
    from: "From",
    to: "To",
    distance: "Distance",
    driveTime: "Drive time",
    fleetEyebrow: "Fleet & fares",
    fleetTitle: (to: string) => `Cars for Mumbai to ${to}`,
    planEyebrow: "Plan your trip",
    planTitle: (to: string) => `Planning the drive to ${to}`,
    plan: (r: RouteItem, to: string, time: string) => [
      `${to} is about ${r.distance} from Mumbai, roughly ${time} on the road. Your driver picks you up from your home, hotel or office anywhere in Mumbai, so there is no need to get to a bus stand or station first.`,
      hasFare(r)
        ? `Fares start at ${r.startingFare} for a sedan. Outstation fares are worked out by distance for your car, plus the driver allowance and toll charges, and the quote tells you exactly what is included before you confirm. A driver night allowance applies to highway journeys between 11 pm and 6 am.`
        : "This is a multi-day circuit, so we quote it as a package: tell us your group size, the number of days and the temples or places you want to cover, and we plan the route and the vehicle.",
      "For four people or fewer, a sedan is the most economical. Families of six or seven, or anyone with a lot of luggage, are more comfortable in an Ertiga or Innova Crysta, and larger groups can take a tempo traveller.",
    ],
    sightsEyebrow: "On the way & at the destination",
    sightsTitle: (to: string) => `Places to see around ${to}`,
    faqEyebrow: "FAQ",
    faqTitle: (to: string) => `Mumbai to ${to}: questions`,
    moreEyebrow: "More from Mumbai",
    moreTitle: "Other popular routes",
    cardMeta: (from: string) => `${from} to`,
    cardBody: (o: RouteItem) => `${o.distance} · about ${routeDuration(o.duration, "en")}${hasFare(o) ? ` · sedan from ${o.startingFare}` : ""}`,
    ctaTitle: (to: string) => `Going to ${to}?`,
    ctaBody: "Tell us the date, time and number of people. We reply with the fare and the car.",
    message: (to: string) => `Hello Taxiyaa, I'd like a cab from Mumbai to ${to}.`,
    generated: (r: RouteItem, to: string, time: string): Faq[] => [
      { q: `How far is ${to} from Mumbai by road?`, a: `About ${r.distance}. The drive takes about ${time}, depending on traffic, the time of day and how often you stop.` },
      hasFare(r)
        ? {
            q: `What is the cab fare from Mumbai to ${to}?`,
            a: `A sedan starts from ${r.startingFare}. ${r.recommendedFleet
              .filter((v) => v.fare.startsWith("₹"))
              .map((v) => `${v.vehicle}: ${v.fare}`)
              .join("; ")}. The quote confirms the full fare and what it includes before you book.`,
          }
        : { q: `How much does the ${to} trip cost?`, a: "It is a multi-day circuit, so it is quoted as a custom package for your vehicle, group size and number of days." },
      { q: `Can I book a one-way cab from Mumbai to ${to}?`, a: "Yes. We do one-way drops as well as round trips, with pickup from your door anywhere in Mumbai." },
      { q: "Are night charges extra?", a: "A driver night allowance applies to highway journeys between 11 pm and 6 am." },
    ],
  },
  hi: {
    routes: "रूट",
    crumb: (to: string) => `मुंबई से ${to}`,
    eyebrow: (to: string) => `आउटस्टेशन · मुंबई से ${to}`,
    about: (t: string) => `लगभग ${t}`,
    sedanFrom: (f: string) => `सेडान ${f} से`,
    customQuote: "कस्टम कोटेशन",
    glanceEyebrow: "एक नज़र में",
    glanceTitle: "यात्रा की जानकारी",
    from: "कहाँ से",
    to: "कहाँ तक",
    distance: "दूरी",
    driveTime: "ड्राइव का समय",
    fleetEyebrow: "गाड़ियाँ और किराया",
    fleetTitle: (to: string) => `मुंबई से ${to} के लिए गाड़ियाँ`,
    planEyebrow: "यात्रा की योजना",
    planTitle: (to: string) => `${to} की ड्राइव की तैयारी`,
    plan: (r: RouteItem, to: string, time: string) => [
      `${to} मुंबई से लगभग ${routeDistance(r.distance, "hi")} दूर है, सड़क से करीब ${time}। ड्राइवर आपको मुंबई में कहीं भी घर, होटल या ऑफ़िस से लेता है, इसलिए पहले बस स्टैंड या स्टेशन जाने की ज़रूरत नहीं।`,
      hasFare(r)
        ? `सेडान का किराया ${r.startingFare} से शुरू होता है। आउटस्टेशन किराया आपकी गाड़ी के हिसाब से दूरी पर बनता है, साथ में ड्राइवर अलाउंस और टोल, और बुकिंग पक्की करने से पहले कोटेशन में साफ़ लिखा होता है कि क्या-क्या शामिल है। रात 11 बजे से सुबह 6 बजे के बीच हाईवे की यात्रा पर ड्राइवर का नाइट अलाउंस लगता है।`
        : "यह कई दिनों की यात्रा है, इसलिए हम इसे पैकेज में बताते हैं: ग्रुप में कितने लोग हैं, कितने दिन हैं और कौन-से मंदिर या जगहें देखनी हैं, यह बताइए, हम रूट और गाड़ी तय कर देंगे।",
      "चार या उससे कम लोगों के लिए सेडान सबसे किफ़ायती है। छह-सात लोगों के परिवार, या ज़्यादा सामान हो, तो अर्टिगा या इनोवा क्रिस्टा ज़्यादा आरामदायक है, और बड़े ग्रुप टेम्पो ट्रैवलर ले सकते हैं।",
    ],
    sightsEyebrow: "रास्ते में और मंज़िल पर",
    sightsTitle: (to: string) => `${to} के आसपास घूमने की जगहें`,
    faqEyebrow: "सवाल-जवाब",
    faqTitle: (to: string) => `मुंबई से ${to}: सवाल-जवाब`,
    moreEyebrow: "मुंबई से और रूट",
    moreTitle: "दूसरे लोकप्रिय रूट",
    cardMeta: () => "मुंबई से",
    cardBody: (o: RouteItem) => `${routeDistance(o.distance, "hi")} · लगभग ${routeDuration(o.duration, "hi")}${hasFare(o) ? ` · सेडान ${o.startingFare} से` : ""}`,
    ctaTitle: (to: string) => `${to} जा रहे हैं?`,
    ctaBody: "तारीख, समय और कितने लोग हैं, बताइए। हम किराया और गाड़ी बताएँगे।",
    message: (to: string) => `नमस्ते Taxiyaa, मुझे मुंबई से ${to} के लिए कैब चाहिए।`,
    generated: (r: RouteItem, to: string, time: string): Faq[] => [
      { q: `सड़क से मुंबई से ${to} कितनी दूर है?`, a: `लगभग ${routeDistance(r.distance, "hi")}। ट्रैफ़िक, समय और आप कितनी बार रुकते हैं, उसके हिसाब से ड्राइव में करीब ${time} लगते हैं।` },
      hasFare(r)
        ? {
            q: `मुंबई से ${to} का कैब किराया कितना है?`,
            a: `सेडान ${r.startingFare} से शुरू होती है। ${r.recommendedFleet
              .filter((v) => v.fare.startsWith("₹"))
              .map((v) => `${v.vehicle}: ${hiFare(v.fare)}`)
              .join("; ")}। बुकिंग से पहले कोटेशन में पूरा किराया और उसमें क्या शामिल है, पक्का होता है।`,
          }
        : { q: `${to} यात्रा का ख़र्च कितना है?`, a: "यह कई दिनों की यात्रा है, इसलिए आपकी गाड़ी, ग्रुप और दिनों के हिसाब से कस्टम पैकेज में बताई जाती है।" },
      { q: `क्या मुंबई से ${to} के लिए वन-वे कैब बुक कर सकते हैं?`, a: "हाँ। हम वन-वे ड्रॉप और राउंड ट्रिप दोनों करते हैं, मुंबई में कहीं भी घर से पिकअप के साथ।" },
      { q: "क्या रात का चार्ज अलग से लगता है?", a: "रात 11 बजे से सुबह 6 बजे के बीच हाईवे की यात्रा पर ड्राइवर का नाइट अलाउंस लगता है।" },
    ],
  },
};

/** Route text in the page's language. Hindi falls back to English per field. */
export function routeText(r: RouteItem, locale: Locale) {
  const hi = locale === "hi" ? hiRoutes[r.slug] : undefined;
  return {
    title: hi?.title ?? r.title,
    description: hi?.description ?? r.description,
    highlights: hi?.highlights ?? r.highlights,
    keyAttractions: hi?.keyAttractions ?? r.keyAttractions,
    faqs: hi?.faqs ?? r.faqs.map((f) => ({ q: f.question, a: f.answer })),
  };
}

export function routeFaqs(r: RouteItem, locale: Locale): Faq[] {
  const t = copy[locale];
  const to = place(r.to, locale);
  const own = routeText(r, locale).faqs;
  const generated = t.generated(r, to, routeDuration(r.duration, locale));
  // Catalog FAQs first; drop a generated question the catalog already answers.
  const seen = new Set(own.map((f) => f.q.toLowerCase()));
  return [...own, ...generated.filter((f) => !seen.has(f.q.toLowerCase()))];
}

export function RoutePage({ route: r, locale }: { route: RouteItem; locale: Locale }) {
  const t = copy[locale];
  const text = routeText(r, locale);
  const enPath = `/routes/${r.slug}`;
  const path = localHref(enPath, locale);
  const to = place(r.to, locale);
  const scene = sceneFor[r.category];
  const faqs = routeFaqs(r, locale);
  const time = routeDuration(r.duration, locale);
  const message = t.message(to);
  const others = [...routesData.filter((o) => o.slug !== r.slug && o.category === r.category), ...routesData.filter((o) => o.category !== r.category)].slice(0, 4);
  const related = relatedFor[r.category]
    .map((slug) => (locale === "hi" ? getHiMumbaiPage(slug) : getMumbaiPage(slug)))
    .filter((p) => p !== undefined);

  const schema = [
    {
      "@type": "Trip",
      "@id": `${canonicalUrl(path)}#trip`,
      name: text.title,
      description: text.description,
      url: canonicalUrl(path),
      inLanguage: locale === "hi" ? "hi-IN" : "en-IN",
      itinerary: {
        "@type": "ItemList",
        numberOfItems: 2,
        itemListElement: [
          { "@type": "ListItem", position: 1, item: { "@type": "City", name: r.from } },
          { "@type": "ListItem", position: 2, item: { "@type": "Place", name: r.to } },
        ],
      },
      provider: providerRef,
      ...(hasFare(r)
        ? { offers: { "@type": "Offer", priceCurrency: "INR", price: r.startingFare.replace(/[^\d]/g, ""), description: "Starting sedan fare" } }
        : {}),
    },
    faqPage(faqs),
  ];

  const vehicles = r.recommendedFleet.map((v) => {
    const type = v.type.replace(/\s*\([^)]*\)/, "");
    return {
      name: v.vehicle,
      type: locale === "hi" ? (hiRouteType[type] ?? type) : type,
      capacity: seats(v.type, locale),
      price: locale === "hi" ? hiFare(v.fare) : v.fare,
    };
  });

  return (
    <PageShell
      locale={locale}
      altHref={locale === "hi" ? enPath : `/hi${enPath}`}
      crumbs={[
        { name: t.routes, path: localHref("/routes", locale) },
        { name: t.crumb(to), path },
      ]}
      schema={schema}
    >
      <PageHero
        eyebrow={t.eyebrow(to)}
        title={text.title}
        lead={text.description}
        image={scene.image}
        focus={scene.focus}
        message={message}
        facts={[routeDistance(r.distance, locale), t.about(time), hasFare(r) ? t.sedanFrom(r.startingFare) : t.customQuote]}
        locale={locale}
      />

      <Section id="glance" eyebrow={t.glanceEyebrow} title={t.glanceTitle}>
        <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            [t.from, place(r.from, locale)],
            [t.to, to],
            [t.distance, routeDistance(r.distance, locale)],
            [t.driveTime, t.about(time)],
          ].map(([k, v]) => (
            <div key={k} className="rounded-2xl border border-line bg-card p-5">
              <dt className="text-xs uppercase tracking-[0.16em] text-muted">{k}</dt>
              <dd className="font-wide mt-2 text-xl font-black uppercase">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8">
          <CheckList items={text.highlights} />
        </div>
      </Section>

      <Section id="vehicles" eyebrow={t.fleetEyebrow} title={t.fleetTitle(to)} backdrop="grid">
        <VehicleGrid vehicles={vehicles} locale={locale} />
      </Section>

      <Section id="plan" eyebrow={t.planEyebrow} title={t.planTitle(to)}>
        <Prose paragraphs={t.plan(r, to, time)} />
      </Section>

      {text.keyAttractions.length > 0 && (
        <Section id="sights" eyebrow={t.sightsEyebrow} title={t.sightsTitle(to)} backdrop="grid">
          <CheckList columns={3} items={text.keyAttractions} />
        </Section>
      )}

      <Section id="faq" eyebrow={t.faqEyebrow} title={t.faqTitle(to)}>
        <FaqList faqs={faqs} />
      </Section>

      <Section id="more" eyebrow={t.moreEyebrow} title={t.moreTitle} backdrop="grid">
        <LinkCards
          columns={4}
          locale={locale}
          items={others.map((o) => ({ href: localHref(`/routes/${o.slug}`, locale), meta: t.cardMeta(o.from), title: place(o.to, locale), body: t.cardBody(o) }))}
        />
        {related.length > 0 && (
          <div className="mt-10">
            <LinkCards columns={3} locale={locale} items={related.map((p) => ({ href: localHref(`/mumbai/${p.slug}`, locale), title: p.name, body: p.metaLead }))} />
          </div>
        )}
      </Section>

      <CtaBand title={t.ctaTitle(to)} body={t.ctaBody} message={message} locale={locale} />
    </PageShell>
  );
}
