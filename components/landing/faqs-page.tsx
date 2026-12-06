import { CtaBand, FaqList, PageHero, Section } from "./blocks";
import { PageShell } from "./page-shell";
import { faqGroups, type FaqGroup } from "@/data/faqs";
import { hiFaqGroups } from "@/data/hi/faqs";
import heroImage from "@/assets/scenes/faq.webp";
import { faqPage } from "@/lib/jsonld";
import type { Locale } from "@/lib/i18n";

const copy = {
  en: {
    crumb: "FAQs",
    eyebrow: "FAQ",
    title: "Questions, answered.",
    lead: "Everything people usually ask before they book: how fares work, what is included, how to pay and what happens on the day.",
    message: "Hello Taxiyaa, I have a question about a booking.",
    topics: "FAQ topics",
    ctaTitle: "Still have a question?",
    ctaBody: "Call or WhatsApp us, any hour.",
  },
  hi: {
    crumb: "सवाल-जवाब",
    eyebrow: "सवाल-जवाब",
    title: "आपके सवाल, हमारे जवाब।",
    lead: "बुकिंग से पहले लोग जो पूछते हैं, सब यहाँ है: किराया कैसे बनता है, क्या शामिल है, पेमेंट कैसे करें और यात्रा के दिन क्या होता है।",
    message: "नमस्ते Taxiyaa, मुझे बुकिंग के बारे में एक सवाल पूछना है।",
    topics: "सवालों के विषय",
    ctaTitle: "अब भी कोई सवाल है?",
    ctaBody: "किसी भी समय कॉल या WhatsApp करें।",
  },
};

export const faqGroupsFor: Record<Locale, FaqGroup[]> = { en: faqGroups, hi: hiFaqGroups };

/** /faqs and /hi/faqs. */
export function FaqsPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const groups = faqGroupsFor[locale];
  const path = locale === "hi" ? "/hi/faqs" : "/faqs";

  return (
    <PageShell locale={locale} altHref={locale === "hi" ? "/faqs" : "/hi/faqs"} crumbs={[{ name: t.crumb, path }]} schema={[faqPage(groups.flatMap((g) => g.faqs))]}>
      <PageHero eyebrow={t.eyebrow} title={t.title} lead={t.lead} image={heroImage} focus="30% 50%" message={t.message} locale={locale} />
      <nav aria-label={t.topics} className="mx-auto max-w-6xl px-5">
        <ul className="flex flex-wrap gap-2">
          {groups.map((g) => (
            <li key={g.id}>
              <a href={`#${g.id}`} className="inline-flex h-10 items-center rounded-xl border border-line-strong px-4 text-sm text-white/80 hover:border-accent hover:text-accent">
                {g.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {groups.map((g) => (
        <Section key={g.id} id={g.id} title={g.title}>
          <FaqList faqs={g.faqs} />
        </Section>
      ))}
      <CtaBand title={t.ctaTitle} body={t.ctaBody} message={t.message} locale={locale} />
    </PageShell>
  );
}
