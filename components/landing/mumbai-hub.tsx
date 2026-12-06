import { CheckList, CtaBand, FaqList, LinkCards, PageHero, Prose, Section } from "./blocks";
import { PageShell } from "./page-shell";
import { mumbaiPages } from "@/data/mumbaiPages";
import { getHiMumbaiPage } from "@/data/hi/mumbaiPages";
import { routesData } from "@/data/routesData";
import { siteConfig } from "@/data/siteConfig";
import heroImage from "@/assets/scenes/trip-local.webp";
import { faqPage, providerRef, type Faq } from "@/lib/jsonld";
import { hiDuration, hiPlace, localHref, type Locale } from "@/lib/i18n";
import { canonicalUrl } from "@/lib/seo";
import { getSettings } from "@/lib/settings/service";

/*
 * The Mumbai city hub, /mumbai and /hi/mumbai. Both languages state the same
 * facts; the Hindi text is a draft for owner review (owner-todo #9).
 */

type HubCopy = {
  eyebrow: string;
  title: string;
  lead: string;
  message: string;
  facts: string[];
  servicesEyebrow: string;
  servicesTitle: string;
  whyEyebrow: string;
  whyTitle: string;
  why: string[];
  promises: string[];
  areasEyebrow: string;
  areasTitle: string;
  areas: { title: string; places: string }[];
  routesEyebrow: string;
  routesTitle: string;
  officeEyebrow: string;
  officeTitle: string;
  maps: string;
  faqEyebrow: string;
  faqTitle: string;
  faqs: Faq[];
  ctaTitle: string;
  ctaBody: string;
  pageName: string;
  listName: string;
};

const en: HubCopy = {
  eyebrow: "Taxiyaa · Mumbai",
  title: "Taxi and cab service in Mumbai.",
  lead: "Taxiyaa runs cabs, tempo travellers and buses from Goregaon West, around the clock. Airport runs, a car for the day, a weekend out of town or transport for a whole wedding: one message on WhatsApp and we take it from there.",
  message: "Hello Taxiyaa, I'd like to book a cab in Mumbai.",
  facts: ["Open 24/7", "Our own fleet", `${routesData.length} routes from Mumbai`],
  servicesEyebrow: "What we do",
  servicesTitle: "Every kind of trip in Mumbai",
  whyEyebrow: "Why Taxiyaa",
  whyTitle: "A Mumbai cab company, not an app",
  why: [
    "Taxiyaa is a Mumbai travel company with its own fleet, based in Bangur Nagar, Goregaon West. When you book with us, you talk to a person who knows the roads, you get a fare before you travel, and the car that comes is one we run and maintain.",
    "You get the driver's name, number and car plate before pickup. You can call or WhatsApp us at any hour, and the same team handles your booking from the first message to the drop.",
  ],
  promises: [
    "Open 24 hours, 7 days a week",
    "Our own cars, not random cars from an app",
    "Driver details before pickup",
    "Fare confirmed before you book",
    "Sedans to 52 seat coaches",
    "UPI, cards, net banking or cash",
  ],
  areasEyebrow: "Coverage",
  areasTitle: "Areas we pick up from",
  areas: [
    { title: "Western suburbs", places: "Goregaon, Malad, Kandivali, Borivali, Dahisar, Jogeshwari, Andheri, Vile Parle, Santacruz, Khar, Bandra" },
    { title: "South & central Mumbai", places: "Colaba, Fort, Churchgate, Marine Lines, Worli, Lower Parel, Dadar, Prabhadevi, Mahim, Sion, BKC" },
    { title: "Eastern suburbs", places: "Kurla, Ghatkopar, Vikhroli, Powai, Bhandup, Mulund, Chembur" },
    { title: "Beyond Mumbai", places: "Thane, Navi Mumbai, Vashi, Panvel, Mira Road, Bhayandar, Vasai, Virar" },
  ],
  routesEyebrow: "Out of town",
  routesTitle: "Popular routes from Mumbai",
  officeEyebrow: "Visit us",
  officeTitle: "Our office in Goregaon West",
  maps: "Open in Google Maps",
  faqEyebrow: "FAQ",
  faqTitle: "Questions about Taxiyaa in Mumbai",
  faqs: [
    { q: "Is Taxiyaa available 24 hours in Mumbai?", a: "Yes. Bookings, pickups and airport runs are available 24 hours a day, 7 days a week." },
    { q: "Where is Taxiyaa based?", a: `Our office is at ${siteConfig.address.full}.` },
    { q: "Which areas of Mumbai do you cover?", a: "All of Mumbai, from Colaba to Dahisar and Mulund, plus Thane, Navi Mumbai, Mira-Bhayandar and Vasai-Virar." },
    { q: "Do you only do outstation trips?", a: "No. We do local hire by the hour, airport transfers, Mumbai Darshan, outstation trips, weddings, corporate travel and group tours." },
    { q: "How do I book a Taxiyaa cab?", a: "WhatsApp or call us with your trip details, or use the quote form. We reply with the fare and confirm your car." },
  ],
  ctaTitle: "Need a cab in Mumbai?",
  ctaBody: "Day or night, tell us where and when. We reply with the fare and the car.",
  pageName: "Taxi & cab service in Mumbai",
  listName: "Taxiyaa services in Mumbai",
};

const hi: HubCopy = {
  eyebrow: "Taxiyaa · मुंबई",
  title: "मुंबई में टैक्सी और कैब सर्विस।",
  lead: "Taxiyaa गोरेगाँव वेस्ट से चौबीसों घंटे कैब, टेम्पो ट्रैवलर और बसें चलाता है। एयरपोर्ट जाना हो, दिन भर के लिए गाड़ी चाहिए, शहर से बाहर वीकेंड हो या पूरी शादी का ट्रांसपोर्ट — WhatsApp पर एक मैसेज कीजिए, बाक़ी हम संभाल लेंगे।",
  message: "नमस्ते Taxiyaa, मुझे मुंबई में कैब बुक करनी है।",
  facts: ["24/7 खुला", "अपनी गाड़ियाँ", `मुंबई से ${routesData.length} रूट`],
  servicesEyebrow: "हम क्या करते हैं",
  servicesTitle: "मुंबई में हर तरह का सफ़र",
  whyEyebrow: "Taxiyaa क्यों",
  whyTitle: "मुंबई की कैब कंपनी, कोई ऐप नहीं",
  why: [
    "Taxiyaa मुंबई की ट्रैवल कंपनी है जिसकी अपनी गाड़ियाँ हैं, और इसका ऑफ़िस बांगुर नगर, गोरेगाँव वेस्ट में है। हमसे बुक करने पर आप ऐसे व्यक्ति से बात करते हैं जो रास्ते जानता है, यात्रा से पहले किराया पता होता है, और जो गाड़ी आती है उसे हम ख़ुद चलाते और संभालते हैं।",
    "पिकअप से पहले आपको ड्राइवर का नाम, नंबर और गाड़ी का नंबर मिल जाता है। किसी भी समय कॉल या WhatsApp कर सकते हैं, और पहले मैसेज से ड्रॉप तक एक ही टीम आपकी बुकिंग देखती है।",
  ],
  promises: [
    "24 घंटे, सातों दिन खुला",
    "अपनी गाड़ियाँ, ऐप की अनजान गाड़ियाँ नहीं",
    "पिकअप से पहले ड्राइवर की जानकारी",
    "बुकिंग से पहले पक्का किराया",
    "सेडान से 52 सीट कोच तक",
    "UPI, कार्ड, नेट बैंकिंग या कैश",
  ],
  areasEyebrow: "कवरेज",
  areasTitle: "हम कहाँ से पिकअप करते हैं",
  areas: [
    { title: "वेस्टर्न सबर्ब", places: "गोरेगाँव, मलाड, कांदिवली, बोरीवली, दहिसर, जोगेश्वरी, अंधेरी, विले पार्ले, सांताक्रूज़, खार, बांद्रा" },
    { title: "साउथ और सेंट्रल मुंबई", places: "कोलाबा, फ़ोर्ट, चर्चगेट, मरीन लाइंस, वर्ली, लोअर परेल, दादर, प्रभादेवी, माहिम, सायन, BKC" },
    { title: "ईस्टर्न सबर्ब", places: "कुर्ला, घाटकोपर, विक्रोली, पवई, भांडुप, मुलुंड, चेंबूर" },
    { title: "मुंबई से आगे", places: "ठाणे, नवी मुंबई, वाशी, पनवेल, मीरा रोड, भायंदर, वसई, विरार" },
  ],
  routesEyebrow: "शहर से बाहर",
  routesTitle: "मुंबई से लोकप्रिय रूट",
  officeEyebrow: "हमसे मिलें",
  officeTitle: "गोरेगाँव वेस्ट में हमारा ऑफ़िस",
  maps: "Google Maps में खोलें",
  faqEyebrow: "सवाल-जवाब",
  faqTitle: "मुंबई में Taxiyaa के बारे में सवाल",
  faqs: [
    { q: "क्या Taxiyaa मुंबई में 24 घंटे मिलता है?", a: "हाँ। बुकिंग, पिकअप और एयरपोर्ट ट्रांसफ़र दिन के 24 घंटे, हफ़्ते के सातों दिन मिलते हैं।" },
    { q: "Taxiyaa का ऑफ़िस कहाँ है?", a: `हमारा ऑफ़िस यहाँ है: ${siteConfig.address.full}।` },
    { q: "आप मुंबई के किन इलाक़ों में आते हैं?", a: "कोलाबा से दहिसर और मुलुंड तक पूरी मुंबई, साथ में ठाणे, नवी मुंबई, मीरा-भायंदर और वसई-विरार।" },
    { q: "क्या आप सिर्फ़ आउटस्टेशन ट्रिप करते हैं?", a: "नहीं। हम घंटे के हिसाब से लोकल, एयरपोर्ट ट्रांसफ़र, मुंबई दर्शन, आउटस्टेशन, शादी, कॉर्पोरेट ट्रैवल और ग्रुप टूर, सब करते हैं।" },
    { q: "Taxiyaa कैब कैसे बुक करें?", a: "यात्रा की जानकारी के साथ WhatsApp या कॉल करें। हम किराया बताकर आपकी गाड़ी पक्की करते हैं।" },
  ],
  ctaTitle: "मुंबई में कैब चाहिए?",
  ctaBody: "दिन हो या रात, कहाँ और कब जाना है बताइए। हम किराया और गाड़ी बताएँगे।",
  pageName: "मुंबई में टैक्सी और कैब सर्विस",
  listName: "मुंबई में Taxiyaa की सेवाएँ",
};

export const hubCopy = { en, hi };

export async function MumbaiHub({ locale }: { locale: Locale }) {
  const t = hubCopy[locale];
  const contact = await getSettings("contact");
  const path = localHref("/mumbai", locale);

  const services = mumbaiPages.map((p) => {
    const page = locale === "hi" ? (getHiMumbaiPage(p.slug) ?? p) : p;
    return { href: localHref(`/mumbai/${p.slug}`, locale), title: page.name, body: page.metaLead };
  });

  const routes = routesData.map((r) => {
    const fare = r.startingFare.startsWith("₹");
    return locale === "hi"
      ? { href: localHref(`/routes/${r.slug}`, locale), meta: "मुंबई से", title: hiPlace[r.to] ?? r.to, body: `${r.distance} · ${hiDuration(r.duration)}${fare ? ` · सेडान ${r.startingFare} से` : ""}` }
      : { href: localHref(`/routes/${r.slug}`, locale), meta: `${r.from} to`, title: r.to, body: `${r.distance} · ${r.duration}${fare ? ` · sedan from ${r.startingFare}` : ""}` };
  });

  const schema = [
    {
      "@type": "ItemList",
      name: t.listName,
      itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, url: canonicalUrl(s.href) })),
    },
    {
      "@type": "WebPage",
      "@id": `${canonicalUrl(path)}#webpage`,
      url: canonicalUrl(path),
      name: t.pageName,
      inLanguage: locale === "hi" ? "hi-IN" : "en-IN",
      about: providerRef,
    },
    faqPage(t.faqs),
  ];

  return (
    <PageShell locale={locale} altHref={locale === "hi" ? "/mumbai" : "/hi/mumbai"} crumbs={[{ name: locale === "hi" ? "मुंबई" : "Mumbai", path }]} schema={schema}>
      <PageHero eyebrow={t.eyebrow} title={t.title} lead={t.lead} image={heroImage} focus="55% 50%" message={t.message} facts={t.facts} locale={locale} />

      <Section id="services" eyebrow={t.servicesEyebrow} title={t.servicesTitle}>
        <LinkCards columns={4} locale={locale} items={services} />
      </Section>

      <Section id="why" eyebrow={t.whyEyebrow} title={t.whyTitle} backdrop="grid">
        <Prose paragraphs={t.why} />
        <div className="mt-8">
          <CheckList columns={3} items={t.promises} />
        </div>
      </Section>

      <Section id="areas" eyebrow={t.areasEyebrow} title={t.areasTitle}>
        <dl className="grid gap-6 sm:grid-cols-2">
          {t.areas.map((a) => (
            <div key={a.title} className="rounded-2xl border border-line bg-card p-5">
              <dt className="font-wide text-lg font-black uppercase">{a.title}</dt>
              <dd className="mt-2 leading-relaxed text-white/70">{a.places}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="routes" eyebrow={t.routesEyebrow} title={t.routesTitle} backdrop="grid">
        <LinkCards columns={4} locale={locale} items={routes} />
      </Section>

      <Section id="office" eyebrow={t.officeEyebrow} title={t.officeTitle}>
        <address className="max-w-xl not-italic leading-relaxed text-white/80">
          <strong className="block text-white">{siteConfig.legalName}</strong>
          {contact.address.streetAddress}, {contact.address.locality}, {contact.address.region} {contact.address.postalCode}
        </address>
        {contact.address.mapsUrl && (
          <a
            href={contact.address.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-11 items-center rounded-xl border border-white/15 px-5 text-sm font-semibold hover:border-accent hover:text-accent"
          >
            {t.maps}
          </a>
        )}
      </Section>

      <Section id="faq" eyebrow={t.faqEyebrow} title={t.faqTitle}>
        <FaqList faqs={t.faqs} />
      </Section>

      <CtaBand title={t.ctaTitle} body={t.ctaBody} message={t.message} locale={locale} />
    </PageShell>
  );
}
