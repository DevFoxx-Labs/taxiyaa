import { CheckList, CtaBand, FaqList, LinkCards, PageHero, PhotoGallery, Prose, Section, VehicleGrid } from "./blocks";
import { PageShell } from "./page-shell";
import { mumbaiPagePhotos } from "@/data/fleetPhotos";
import { getMumbaiPage, vehiclesFrom, type MumbaiPage } from "@/data/mumbaiPages";
import { getHiMumbaiPage } from "@/data/hi/mumbaiPages";
import { getRouteBySlug, type RouteItem } from "@/data/routesData";
import { faqPage, providerRef } from "@/lib/jsonld";
import { hiDuration, hiPlace, localHref, type Locale } from "@/lib/i18n";
import { canonicalUrl } from "@/lib/seo";

const copy = {
  en: {
    mumbai: "Mumbai",
    fleet: "Fleet & fares",
    routesEyebrow: "Popular from Mumbai",
    routesTitle: "Places people go",
    faq: "FAQ",
    faqTitle: "Questions, answered",
    relatedEyebrow: "Also in Mumbai",
    relatedTitle: "More ways to travel",
    ctaTitle: "Ready when you are.",
    ctaBody: "Tell us where and when. We reply with the fare and the car.",
  },
  hi: {
    mumbai: "मुंबई",
    fleet: "गाड़ियाँ और किराया",
    routesEyebrow: "मुंबई से लोकप्रिय",
    routesTitle: "लोग कहाँ जाते हैं",
    faq: "सवाल-जवाब",
    faqTitle: "आपके सवाल, हमारे जवाब",
    relatedEyebrow: "मुंबई में और भी",
    relatedTitle: "सफ़र के और तरीक़े",
    ctaTitle: "जब आप तैयार, हम तैयार।",
    ctaBody: "कहाँ और कब जाना है, बताइए। हम किराया और गाड़ी बताएँगे।",
  },
};

function routeCard(r: RouteItem, locale: Locale) {
  const fare = r.startingFare.startsWith("₹");
  if (locale === "hi") {
    return {
      href: localHref(`/routes/${r.slug}`, locale),
      meta: "मुंबई से",
      title: hiPlace[r.to] ?? r.to,
      body: `${r.distance} · ${hiDuration(r.duration)}${fare ? ` · सेडान ${r.startingFare} से` : ""}`,
    };
  }
  return {
    href: localHref(`/routes/${r.slug}`, locale),
    meta: `${r.from} to`,
    title: r.to,
    body: `${r.distance} · ${r.duration}${fare ? ` · sedan from ${r.startingFare}` : ""}`,
  };
}

/** One /mumbai keyword page, in either language. */
export function MumbaiKeywordPage({ page, locale }: { page: MumbaiPage; locale: Locale }) {
  const t = copy[locale];
  const enPath = `/mumbai/${page.slug}`;
  const path = localHref(enPath, locale);
  const vehicles = vehiclesFrom(page.vehicleSources);
  const photoSets = mumbaiPagePhotos[page.slug] ?? [];
  const routes = page.routeSlugs.map(getRouteBySlug).filter((r): r is RouteItem => Boolean(r));
  const related = page.related
    .map((slug) => (locale === "hi" ? getHiMumbaiPage(slug) : getMumbaiPage(slug)))
    .filter((p) => p !== undefined);

  const schema = [
    {
      "@type": "Service",
      "@id": `${canonicalUrl(path)}#service`,
      name: page.name,
      serviceType: page.serviceType,
      description: page.lead,
      url: canonicalUrl(path),
      inLanguage: locale === "hi" ? "hi-IN" : "en-IN",
      provider: providerRef,
      areaServed: { "@type": "City", name: "Mumbai" },
    },
    faqPage(page.faqs),
  ];

  return (
    <PageShell
      locale={locale}
      altHref={locale === "hi" ? enPath : `/hi${enPath}`}
      crumbs={[
        { name: t.mumbai, path: localHref("/mumbai", locale) },
        { name: page.name, path },
      ]}
      schema={schema}
    >
      <PageHero
        eyebrow={page.eyebrow}
        title={page.h1}
        lead={page.lead}
        image={page.image}
        focus={page.focus}
        message={page.message}
        facts={page.facts}
        locale={locale}
      />

      <Section id="vehicles" eyebrow={t.fleet} title={page.vehiclesTitle}>
        <VehicleGrid vehicles={vehicles} locale={locale} />
      </Section>

      {photoSets.map((set, i) => (
        <Section
          key={set.title.en}
          id={i === 0 ? "photos" : `photos-${i + 1}`}
          eyebrow={set.eyebrow[locale]}
          title={set.title[locale]}
          backdrop={i % 2 === 0 ? "grid" : "none"}
        >
          <PhotoGallery photos={set.photos.map((p) => ({ image: p.image, alt: p.alt[locale] }))} />
        </Section>
      ))}

      {page.sections.map((s, i) => (
        <Section key={s.title} id={`s${i + 1}`} title={s.title} backdrop={i % 2 === 1 ? "grid" : "none"}>
          {s.paragraphs && <Prose paragraphs={s.paragraphs} />}
          {s.bullets && (
            <div className={s.paragraphs ? "mt-6" : ""}>
              <CheckList items={s.bullets} />
            </div>
          )}
        </Section>
      ))}

      {routes.length > 0 && (
        <Section id="routes" eyebrow={t.routesEyebrow} title={t.routesTitle} backdrop="grid">
          <LinkCards columns={4} locale={locale} items={routes.map((r) => routeCard(r, locale))} />
        </Section>
      )}

      <Section id="faq" eyebrow={t.faq} title={t.faqTitle}>
        <FaqList faqs={page.faqs} />
      </Section>

      {related.length > 0 && (
        <Section id="related" eyebrow={t.relatedEyebrow} title={t.relatedTitle}>
          <LinkCards
            columns={4}
            locale={locale}
            items={related.map((r) => ({ href: localHref(`/mumbai/${r.slug}`, locale), title: r.name, body: r.metaLead }))}
          />
        </Section>
      )}

      <CtaBand title={t.ctaTitle} body={t.ctaBody} message={page.message} locale={locale} />
    </PageShell>
  );
}
