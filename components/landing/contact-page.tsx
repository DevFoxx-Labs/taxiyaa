import { Call02Icon, Clock01Icon, Location01Icon, Mail01Icon, WhatsappIcon } from "@hugeicons/core-free-icons";
import { CtaBand, PageHero, Section } from "./blocks";
import { HELLO } from "./chrome";
import { Icon } from "./icon";
import { PageShell } from "./page-shell";
import { siteConfig } from "@/data/siteConfig";
import heroImage from "@/assets/scenes/contact.webp";
import { providerRef } from "@/lib/jsonld";
import type { Locale } from "@/lib/i18n";
import { canonicalUrl } from "@/lib/seo";
import { telHref, whatsappHref } from "@/lib/settings/links";
import { getSettings } from "@/lib/settings/service";

const copy = {
  en: {
    crumb: "Contact",
    eyebrow: "Contact",
    title: "Dispatch never sleeps.",
    lead: "Call or WhatsApp us at any hour to book, change a booking or ask a question. Or visit our office in Goregaon West.",
    facts: ["Open 24 hours, 7 days"],
    hello: HELLO,
    reachEyebrow: "Reach us",
    reachTitle: "Call, WhatsApp or email",
    whatsappLabel: "WhatsApp",
    messageUs: "Message us",
    email: "Email",
    officeEyebrow: "Visit",
    officeTitle: "Our office",
    hours: "Open 24 hours, 7 days a week for bookings and pickups.",
    maps: "Open in Google Maps",
    ctaTitle: "Ready to book?",
    ctaBody: "Send the trip details on WhatsApp and we reply with the fare.",
    pageName: "Contact Taxiyaa",
  },
  hi: {
    crumb: "संपर्क",
    eyebrow: "संपर्क",
    title: "हमारी टीम कभी नहीं सोती।",
    lead: "बुकिंग करनी हो, बदलनी हो या कुछ पूछना हो — किसी भी समय कॉल या WhatsApp करें। या गोरेगाँव वेस्ट में हमारे ऑफ़िस आएँ।",
    facts: ["24 घंटे, सातों दिन खुला"],
    hello: "नमस्ते Taxiyaa, मुझे कैब बुक करनी है।",
    reachEyebrow: "हमसे बात करें",
    reachTitle: "कॉल, WhatsApp या ईमेल",
    whatsappLabel: "WhatsApp",
    messageUs: "मैसेज करें",
    email: "ईमेल",
    officeEyebrow: "मिलने आएँ",
    officeTitle: "हमारा ऑफ़िस",
    hours: "बुकिंग और पिकअप के लिए 24 घंटे, सातों दिन खुला।",
    maps: "Google Maps में खोलें",
    ctaTitle: "बुक करने के लिए तैयार?",
    ctaBody: "यात्रा की जानकारी WhatsApp पर भेजें, हम किराया बताएँगे।",
    pageName: "Taxiyaa से संपर्क",
  },
};

const card = "flex items-center gap-4 rounded-2xl border border-line bg-card p-5 transition hover:border-accent/60";
const iconBox = "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl";

/** /contact and /hi/contact. Numbers and address come from the admin settings. */
export async function ContactPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const contact = await getSettings("contact");
  const path = locale === "hi" ? "/hi/contact" : "/contact";
  const schema = [
    { "@type": "ContactPage", "@id": `${canonicalUrl(path)}#webpage`, url: canonicalUrl(path), name: t.pageName, inLanguage: locale === "hi" ? "hi-IN" : "en-IN", about: providerRef },
  ];

  return (
    <PageShell locale={locale} altHref={locale === "hi" ? "/contact" : "/hi/contact"} crumbs={[{ name: t.crumb, path }]} schema={schema}>
      <PageHero eyebrow={t.eyebrow} title={t.title} lead={t.lead} image={heroImage} focus="60% 50%" message={t.hello} facts={t.facts} locale={locale} />

      <Section id="reach" eyebrow={t.reachEyebrow} title={t.reachTitle}>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {contact.phones.map((p) => (
            <li key={p.e164} className="min-w-0">
              <a href={telHref(p.e164)} className={card}>
                <span className={`${iconBox} bg-accent text-ink`}>
                  <Icon icon={Call02Icon} size={22} />
                </span>
                <span className="min-w-0 break-words">
                  <span className="block text-xs text-muted">{p.label}</span>
                  <span className="font-wide block text-lg font-bold">{p.display}</span>
                </span>
              </a>
            </li>
          ))}
          {contact.whatsapp.map((w) => (
            <li key={w.e164} className="min-w-0">
              <a href={whatsappHref(w.e164, t.hello)} target="_blank" rel="noopener noreferrer" className={card}>
                <span className={`${iconBox} bg-surface text-accent ring-1 ring-line-strong`}>
                  <Icon icon={WhatsappIcon} size={22} />
                </span>
                <span className="min-w-0 break-words">
                  <span className="block text-xs text-muted">
                    {t.whatsappLabel} · {w.label}
                  </span>
                  <span className="block text-lg font-bold">{t.messageUs}</span>
                </span>
              </a>
            </li>
          ))}
          <li className="min-w-0">
            <a href={`mailto:${contact.supportEmail}`} className={card}>
              <span className={`${iconBox} bg-surface text-accent ring-1 ring-line-strong`}>
                <Icon icon={Mail01Icon} size={22} />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-muted">{t.email}</span>
                <span className="block truncate text-lg font-bold">{contact.supportEmail}</span>
              </span>
            </a>
          </li>
        </ul>
      </Section>

      <Section id="office" eyebrow={t.officeEyebrow} title={t.officeTitle} backdrop="grid">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex items-start gap-3 text-white/80">
            <Icon icon={Location01Icon} size={22} className="mt-0.5 shrink-0 text-accent" />
            <address className="not-italic leading-relaxed">
              <strong className="block text-white">{siteConfig.legalName}</strong>
              {contact.address.streetAddress}, {contact.address.locality}, {contact.address.region} {contact.address.postalCode}
            </address>
          </div>
          <p className="flex items-start gap-3 text-white/80">
            <Icon icon={Clock01Icon} size={22} className="mt-0.5 shrink-0 text-accent" />
            <span>{t.hours}</span>
          </p>
        </div>
        {contact.address.mapsUrl && (
          <a
            href={contact.address.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex h-11 items-center gap-2 rounded-xl border border-white/15 px-5 text-sm font-semibold hover:border-accent hover:text-accent"
          >
            <Icon icon={Location01Icon} size={18} /> {t.maps}
          </a>
        )}
      </Section>

      <CtaBand title={t.ctaTitle} body={t.ctaBody} message={t.hello} locale={locale} />
    </PageShell>
  );
}
