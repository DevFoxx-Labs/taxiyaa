import { CtaBand, LinkCards, PageHero, Section } from "./blocks";
import { PageShell } from "./page-shell";
import { hasFare, routeDuration, routeText } from "./route-page";
import { routesData, type RouteItem } from "@/data/routesData";
import heroImage from "@/assets/scenes/trip-outstation.webp";
import { hiPlace, localHref, type Locale } from "@/lib/i18n";
import { canonicalUrl } from "@/lib/seo";

const copy = {
  en: {
    crumb: "Routes",
    eyebrow: "Outstation routes",
    title: "From Mumbai, to anywhere.",
    lead: "Distance, travel time and the starting sedan fare for our most-booked trips out of Mumbai. Every route has one-way and round-trip options, with pickup from your door.",
    message: "Hello Taxiyaa, I'd like a fare for an outstation trip from Mumbai.",
    facts: [`${routesData.length} routes`, "One-way & round trip", "Fare confirmed before you book"],
    groups: { expressway: "Cities & expressways", "hill-station": "Hill stations", coastal: "Beaches & the coast", pilgrimage: "Temples & pilgrimages" },
    ctaTitle: "Going somewhere else?",
    ctaBody: "These are only the popular ones. Send us any destination and we quote it.",
    listName: "Outstation routes from Mumbai",
  },
  hi: {
    crumb: "रूट",
    eyebrow: "आउटस्टेशन रूट",
    title: "मुंबई से, कहीं भी।",
    lead: "मुंबई से सबसे ज़्यादा बुक होने वाली यात्राओं की दूरी, समय और सेडान का शुरुआती किराया। हर रूट पर वन-वे और राउंड ट्रिप, दोनों विकल्प, घर से पिकअप के साथ।",
    message: "नमस्ते Taxiyaa, मुझे मुंबई से आउटस्टेशन यात्रा का किराया जानना है।",
    facts: [`${routesData.length} रूट`, "वन-वे और राउंड ट्रिप", "बुकिंग से पहले पक्का किराया"],
    groups: { expressway: "शहर और एक्सप्रेसवे", "hill-station": "हिल स्टेशन", coastal: "बीच और समुद्र किनारा", pilgrimage: "मंदिर और तीर्थ यात्रा" },
    ctaTitle: "कहीं और जाना है?",
    ctaBody: "ये सिर्फ़ लोकप्रिय रूट हैं। कोई भी जगह बताइए, हम किराया बताएँगे।",
    listName: "मुंबई से आउटस्टेशन रूट",
  },
};

const order: RouteItem["category"][] = ["expressway", "hill-station", "coastal", "pilgrimage"];

function card(r: RouteItem, locale: Locale) {
  const href = localHref(`/routes/${r.slug}`, locale);
  if (locale === "hi") {
    return {
      href,
      meta: "मुंबई से",
      title: hiPlace[r.to] ?? r.to,
      body: `${r.distance.replace(/Circuit/i, "सर्किट")} · ${routeDuration(r.duration, "hi")}${hasFare(r) ? ` · सेडान ${r.startingFare} से` : " · कस्टम कोटेशन"}`,
    };
  }
  return { href, meta: `${r.from} to`, title: r.to, body: `${r.distance} · ${r.duration}${hasFare(r) ? ` · sedan from ${r.startingFare}` : " · custom quote"}` };
}

/** /routes and /hi/routes. */
export function RoutesIndex({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const path = localHref("/routes", locale);
  const schema = [
    {
      "@type": "ItemList",
      name: t.listName,
      itemListElement: routesData.map((r, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: routeText(r, locale).title,
        url: canonicalUrl(localHref(`/routes/${r.slug}`, locale)),
      })),
    },
  ];

  return (
    <PageShell locale={locale} altHref={locale === "hi" ? "/routes" : "/hi/routes"} crumbs={[{ name: t.crumb, path }]} schema={schema}>
      <PageHero eyebrow={t.eyebrow} title={t.title} lead={t.lead} image={heroImage} focus="55% 50%" message={t.message} facts={t.facts} locale={locale} />
      {order.map((category, i) => {
        const items = routesData.filter((r) => r.category === category);
        if (items.length === 0) return null;
        return (
          <Section key={category} id={category} title={t.groups[category]} backdrop={i % 2 === 1 ? "grid" : "none"}>
            <LinkCards columns={4} locale={locale} items={items.map((r) => card(r, locale))} />
          </Section>
        );
      })}
      <CtaBand title={t.ctaTitle} body={t.ctaBody} message={t.message} locale={locale} />
    </PageShell>
  );
}
