import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import {
  ArrowRight01Icon,
  Building03Icon,
  Call02Icon,
  Car01Icon,
  CheckmarkBadge01Icon,
  Clock01Icon,
  CustomerSupportIcon,
  Location01Icon,
  Mail01Icon,
  SecurityCheckIcon,
  UserIcon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons";
import hail from "@/assets/cutouts/hail.webp";
import mapA from "@/assets/cutouts/map-a.webp";
import mapB from "@/assets/cutouts/map-b.webp";
import peek from "@/assets/cutouts/peek-edge.webp";
import contactScene from "@/assets/scenes/contact.webp";
import corporateScene from "@/assets/scenes/corporate.webp";
import faqScene from "@/assets/scenes/faq.webp";
import safetyScene from "@/assets/scenes/safety.webp";
import { landingFontVariables } from "@/lib/fonts";
import { telHref, whatsappHref } from "@/lib/settings/links";
import { getSettings } from "@/lib/settings/service";
import { MobileActionBar, SiteFooter, SiteHeader } from "./chrome";
import { WhatsAppWidget } from "./whatsapp-widget";
import { fleet, highlights, routes, steps, trips } from "./content";
import { homeCopy } from "./home-copy";
import { hiPlace, localHref, type Locale } from "@/lib/i18n";
import { BookFinale, Finale } from "./finales";
import { Hero } from "./hero";
import { Icon } from "./icon";
import { FrameLoop, RoadRunner } from "./motion";
import { BlendedScene, Eyebrow, PlateBadge, SceneTile } from "./scene";
import { Showcase } from "./showcase";
import { AboutTaxiyaa, CityNetwork, PickupAreas, PilgrimagePackages, ServicesGrid, TripGuides, VehicleSpecs, WhyTaxiyaa } from "./home-sections";
import { homeMoreCopy } from "./home-more-copy";
import { hiRoutes } from "@/data/hi/routes";

/**
 * The redesigned home page ("Night Route", docs/design/THEME.md §7).
 *
 * This is a server component. The only client JavaScript is the booking
 * widget in the hero. Contact details come from the admin-managed settings.
 * Section order follows the GymYardHQ map, plus the business sections
 * GymYard has no slot for: fleet, routes, corporate and contact.
 */
export default async function LandingPage({ locale = "en" }: { locale?: Locale }) {
  const c = homeCopy[locale];
  const more = homeMoreCopy[locale];
  const [contact, branding] = await Promise.all([getSettings("contact"), getSettings("branding")]);
  const phone = contact.phones[0];
  const wa = contact.whatsapp[0];

  return (
    <div lang={locale} className={`night-route ${landingFontVariables} min-h-screen pb-16 md:pb-0`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-3 focus:py-2 focus:text-ink">
        {c.skip}
      </a>
      {/* "/" and "/hi" are an hreflang pair; the switch links them. */}
      <SiteHeader contact={contact} branding={branding} locale={locale} altHref={locale === "hi" ? "/" : "/hi"} />

      <main id="main">
        <Hero contact={contact} locale={locale} />
        <RoadRunner />

        {/* ───────────── ROUTE SIGN MARQUEE ───────────── */}
        <div className="relative z-10 overflow-hidden py-3" aria-hidden>
          <div className="relative -mx-4 -rotate-1 bg-accent text-ink">
            <div className="checker h-2.5" />
            <div className="flex w-max animate-route py-3">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex shrink-0">
                  {c.marquee.map((word) => (
                    <span key={word} className="font-wide flex items-center whitespace-nowrap px-6 text-lg font-black uppercase tracking-tight">
                      {word}
                      <span className="ml-12 inline-block h-2.5 w-2.5 rounded-full bg-ink" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
            <div className="checker h-2.5" />
          </div>
        </div>

        {/* ───────────── HIGHLIGHTS ───────────── */}
        <section aria-label={c.glance}>
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-y-10 px-5 py-16 md:grid-cols-4">
            {highlights.map((h, i) => (
              <div key={h.value} className="rise-in border-l-2 border-accent/60 pl-5" style={{ "--i": i } as CSSProperties}>
                <dd className="font-wide text-4xl font-black text-white sm:text-5xl">{h.value}</dd>
                <dt className="mt-2 text-sm text-muted">{c.highlights[i]}</dt>
              </div>
            ))}
          </dl>
        </section>

        {/* ───────────── PINNED SHOWCASE ───────────── */}
        <Showcase locale={locale} />

        {/* ───────────── TRIP TYPES ───────────── */}
        <div className="relative mx-auto max-w-6xl px-5 pt-10 text-center md:pt-16">
          <div aria-hidden className="punch-in pointer-events-none absolute -right-4 -top-12 hidden w-[200px] lg:block xl:-right-14 xl:w-[240px]">
            <Image src={hail} alt="" sizes="240px" className="h-auto w-full drop-shadow-[0_30px_40px_rgb(0_0_0/0.6)]" />
          </div>
          <Eyebrow>{c.trips.eyebrow}</Eyebrow>
          <h2 className="font-wide mx-auto mt-3 max-w-3xl text-4xl font-black uppercase tracking-tight sm:text-6xl">
            {c.trips.title} <span className="text-accent">{c.trips.titleAccent}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">{c.trips.intro}</p>
        </div>

        {trips.map((trip, i) => {
          const t = { ...trip, ...c.trips.items[i], href: localHref(trip.href, locale) };
          return (
          <BlendedScene key={trip.href} id={t.id} image={t.image} alt={t.alt} focus={t.focus} imageSide="right">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent text-ink">
              <Icon icon={t.icon} size={22} />
            </span>
            <Eyebrow className="mt-6 text-accent">{t.eyebrow}</Eyebrow>
            <h3 className="font-wide mt-3 text-3xl font-black uppercase leading-[1.02] tracking-tight sm:text-5xl">{t.title}</h3>
            <p className="mt-5 text-lg leading-relaxed text-white/75">{t.body}</p>
            <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-white/85">
              {t.points.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <Icon icon={CheckmarkBadge01Icon} size={16} className="mt-0.5 shrink-0 text-accent" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a href="#book" className="inline-flex h-11 items-center rounded-xl bg-accent px-5 text-sm font-semibold text-ink hover:bg-headlight">
                {c.trips.book}
              </a>
              <Link href={t.href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline hover:underline-offset-4">
                {t.linkLabel} <Icon icon={ArrowRight01Icon} size={16} />
              </Link>
            </div>
          </BlendedScene>
          );
        })}

        {/* ───────────── ALL SERVICES (live parity) ───────────── */}
        <ServicesGrid locale={locale} />

        {/* ───────────── FLEET ───────────── */}
        <section id="fleet" aria-labelledby="fleet-title" className="cv-auto mx-auto max-w-6xl scroll-mt-20 px-5 py-16 md:py-24">
          <div className="relative border-b border-white/10 pb-8">
            <div className="rise-in max-w-2xl">
              <Eyebrow>{c.fleet.eyebrow}</Eyebrow>
              <h2 id="fleet-title" className="font-wide mt-3 text-4xl font-black uppercase tracking-tight sm:text-5xl">
                {c.fleet.title}
              </h2>
              <p className="mt-3 max-w-lg text-muted">{c.fleet.intro}</p>
            </div>
            <div aria-hidden className="pointer-events-none absolute bottom-0 right-0 h-[100px] w-[130px] overflow-hidden sm:h-[140px] sm:w-[180px] lg:right-6">
              <div className="peek-up absolute inset-x-0 bottom-0">
                <Image src={peek} alt="" sizes="180px" className="h-auto w-full" />
              </div>
            </div>
          </div>
          <div className="mt-2 grid gap-x-4 gap-y-10 md:grid-cols-2">
            {fleet.map((car, i) => {
              const f = c.fleet.items[i];
              return (
              <SceneTile key={car.from} image={car.image} alt={f.alt}>
                <PlateBadge>{f.plate}</PlateBadge>
                <h3 className="mt-3 text-2xl font-bold">{f.title}</h3>
                <p className="mt-1 text-white/70">{f.models}</p>
                <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                  <span className="text-muted">
                    {c.fleet.from} <span className="font-wide font-bold text-white">{car.from}</span>
                  </span>
                  <a href="#book" className="inline-flex items-center gap-1.5 font-semibold text-accent hover:underline hover:underline-offset-4">
                    {c.fleet.book} <Icon icon={ArrowRight01Icon} size={16} />
                  </a>
                </p>
              </SceneTile>
              );
            })}
          </div>
          <VehicleSpecs locale={locale} />
          <p className="mt-10 text-xs text-muted">{c.fleet.note}</p>
        </section>

        {/* ───────────── PILGRIMAGE PACKAGES (live parity) ───────────── */}
        <PilgrimagePackages locale={locale} contact={contact} />

        {/* ───────────── POPULAR ROUTES ───────────── */}
        <section id="routes" aria-labelledby="routes-title" className="cv-auto relative scroll-mt-20 overflow-hidden py-16 md:py-24">
          <div aria-hidden className="bg-grid absolute inset-0 opacity-50" />
          <div className="relative mx-auto max-w-6xl px-5">
            <div className="rise-in flex flex-wrap items-end justify-between gap-4">
              <div>
                <Eyebrow>{c.routes.eyebrow}</Eyebrow>
                <h2 id="routes-title" className="font-wide mt-3 text-4xl font-black uppercase tracking-tight sm:text-5xl">
                  {c.routes.title} <span className="text-accent">{c.routes.titleAccent}</span>
                </h2>
              </div>
              <p className="max-w-sm text-sm text-muted">{c.routes.intro}</p>
            </div>
            <ul className="-mx-5 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 lg:grid-cols-4">
              {routes.map((r, i) => (
                <li key={r.slug} className="rise-in w-[78%] shrink-0 snap-start sm:w-[45%] md:w-auto" style={{ "--i": i % 4 } as CSSProperties}>
                  <Link
                    href={localHref(`/routes/${r.slug}`, locale)}
                    className="group flex h-full flex-col rounded-2xl border border-line bg-card p-5 transition hover:-translate-y-0.5 hover:border-accent/60"
                  >
                    <span className="text-xs uppercase tracking-[0.16em] text-muted">{c.routes.cardMeta(r.from)}</span>
                    <span className="font-wide mt-1 text-xl font-black uppercase leading-tight">{locale === "hi" ? (hiPlace[r.to] ?? r.to) : r.to}</span>
                    <span className="lane-dash mt-4 block h-[2px] w-full opacity-60" aria-hidden />
                    <span className="mt-3 text-sm text-white/70">
                      {locale === "hi" ? r.distance.replace(/Circuit/i, "सर्किट") : r.distance} · {locale === "hi" ? r.duration.replace(/ h$/, " घंटे").replace(/days/i, "दिन") : r.duration}
                    </span>
                    <span className="mt-1 text-xs uppercase tracking-[0.14em] text-accent/90">{more.routeCategory[r.category]}</span>
                    <span className="mt-2 text-xs leading-relaxed text-muted">
                      <span className="sr-only">{more.routeHighlights}: </span>
                      {(locale === "hi" ? (hiRoutes[r.slug]?.keyAttractions ?? r.keyAttractions) : r.keyAttractions).slice(0, 3).join(" · ")}
                    </span>
                    <span className="mt-auto flex items-center justify-between gap-2 pt-4">
                      <PlateBadge>{r.fare ? c.routes.sedanFrom(r.fare) : c.routes.customQuote}</PlateBadge>
                      <Icon icon={ArrowRight01Icon} size={18} className="text-accent transition group-hover:translate-x-1" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={localHref("/routes", locale)} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline hover:underline-offset-4">
              {more.allRoutes} <Icon icon={ArrowRight01Icon} size={16} />
            </Link>
          </div>
        </section>

        {/* ───────────── CITIES WE DRIVE TO (live parity) ───────────── */}
        <CityNetwork locale={locale} />

        {/* ───────────── ON THE DAY ───────────── */}
        <section aria-labelledby="day-title" className="cv-auto relative overflow-hidden py-16 md:py-24">
          <div aria-hidden className="bg-headlight absolute left-1/2 top-1/3 h-[900px] w-[900px] -translate-x-1/2 rounded-full" />
          <div className="relative mx-auto max-w-6xl px-5">
            <div className="text-center">
              <Eyebrow>{c.day.eyebrow}</Eyebrow>
              <h2 id="day-title" className="font-wide mt-3 text-4xl font-black uppercase tracking-tight sm:text-6xl">
                {c.day.title} <span className="text-accent">{c.day.titleAccent}</span>
              </h2>
            </div>
            <ol className="mt-4 grid gap-y-12 md:grid-cols-3 md:gap-x-2">
              {steps.map((s, i) => (
                <li key={s.image.src} className="rise-in" style={{ "--i": i } as CSSProperties}>
                  <SceneTile image={s.image} alt={s.alt} ratio="square" sizes="(min-width: 768px) 34vw, 100vw">
                    <span className="font-wide flex h-12 w-12 items-center justify-center rounded-full bg-accent text-xl font-black text-ink">{i + 1}</span>
                    <h3 className="mt-4 text-xl font-bold">{c.day.steps[i].title}</h3>
                    <p className="mt-2 leading-relaxed text-white/70">{c.day.steps[i].body}</p>
                  </SceneTile>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────────── FINALE (pinned) ───────────── */}
        <Finale contact={contact} branding={branding} locale={locale} />

        {/* ───────────── SAFE & PRIVATE ───────────── */}
        <BlendedScene id="safety" image={safetyScene} layout="full" focus="70% 50%" minHeight="clamp(600px, 52vw, 860px)" labelledBy="safety-title">
          <Eyebrow>{c.safety.eyebrow}</Eyebrow>
          <h2 id="safety-title" className="font-wide mt-3 text-3xl font-black uppercase leading-[1.02] tracking-tight sm:text-5xl">
            {c.safety.title}
          </h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {[Car01Icon, UserIcon, CustomerSupportIcon, SecurityCheckIcon].map((icon, i) => ({ icon, ...c.safety.points[i] })).map((p) => (
              <li key={p.t} className="flex gap-3">
                <Icon icon={p.icon} size={22} className="mt-0.5 shrink-0 text-accent" />
                <span>
                  <span className="block font-semibold">{p.t}</span>
                  <span className="block text-sm text-white/65">{p.d}</span>
                </span>
              </li>
            ))}
          </ul>
        </BlendedScene>

        {/* ───────────── VS CAB APPS + ABOUT (live parity) ───────────── */}
        <WhyTaxiyaa locale={locale} />
        <AboutTaxiyaa locale={locale} />

        {/* ───────────── CORPORATE & EVENTS ───────────── */}
        <BlendedScene id="corporate" image={corporateScene} imageSide="left" focus="40% 50%" labelledBy="corporate-title">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent text-ink">
            <Icon icon={Building03Icon} size={22} />
          </span>
          <Eyebrow className="mt-6 text-accent">{c.corporate.eyebrow}</Eyebrow>
          <h2 id="corporate-title" className="font-wide mt-3 text-3xl font-black uppercase leading-[1.02] tracking-tight sm:text-5xl">
            {c.corporate.title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/75">
            {c.corporate.body}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            {wa && (
              <a
                href={whatsappHref(wa.e164, c.corporate.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-sm font-semibold text-ink hover:bg-headlight"
              >
                <Icon icon={WhatsappIcon} size={18} /> {c.corporate.quote}
              </a>
            )}
            <Link href={localHref("/mumbai/corporate-car-rental", locale)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline hover:underline-offset-4">
              {c.corporate.corporateLink} <Icon icon={ArrowRight01Icon} size={16} />
            </Link>
            <Link href={localHref("/mumbai/wedding-car-rental", locale)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline hover:underline-offset-4">
              {c.corporate.weddingLink} <Icon icon={ArrowRight01Icon} size={16} />
            </Link>
          </div>
        </BlendedScene>

        {/* ───────────── FAQ ───────────── */}
        <BlendedScene id="faqs" image={faqScene} imageSide="left" focus="30% 50%" mobileOverlap="small" minHeight="clamp(620px, 54vw, 880px)" labelledBy="faq-title">
          <Eyebrow>{c.faq.eyebrow}</Eyebrow>
          <h2 id="faq-title" className="font-wide mt-3 text-4xl font-black uppercase tracking-tight">
            {c.faq.title}
          </h2>
          <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {c.faq.items.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 text-lg leading-none text-accent transition group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="mt-3 pr-10 leading-relaxed text-white/65">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-6 flex items-end gap-3">
            <FrameLoop a={mapA} b={mapB} duration="1.6s" sizes="80px" className="pop-up w-14 shrink-0 sm:w-16" />
            <p className="pb-2 text-sm text-white/65">
              {c.faq.still}{" "}
              {phone && (
                <a href={telHref(phone.e164)} className="text-white underline underline-offset-4 hover:text-accent">
                  {c.faq.call} {phone.display}
                </a>
              )}
            </p>
          </div>
        </BlendedScene>

        {/* ───────────── TRAVEL GUIDES (live parity) ───────────── */}
        <TripGuides locale={locale} />

        {/* ───────────── BOOK FINALE (yellow, pinned) ───────────── */}
        <BookFinale contact={contact} locale={locale} />

        {/* ───────────── MUMBAI PICKUP AREAS (live parity) ───────────── */}
        <PickupAreas locale={locale} />

        {/* ───────────── VISIT / CONTACT ───────────── */}
        <BlendedScene id="contact" image={contactScene} imageSide="right" focus="60% 50%" labelledBy="contact-title">
          <Eyebrow>{c.contact.eyebrow}</Eyebrow>
          <h2 id="contact-title" className="font-wide mt-3 text-4xl font-black uppercase tracking-tight sm:text-5xl">
            {c.contact.title}
          </h2>
          <p className="mt-5 flex items-start gap-3 text-white/80">
            <Icon icon={Location01Icon} size={20} className="mt-0.5 shrink-0 text-accent" />
            <span>
              {contact.address.streetAddress}, {contact.address.locality}, {contact.address.region} {contact.address.postalCode}
            </span>
          </p>
          <p className="mt-3 flex items-center gap-3 text-white/80">
            <Icon icon={Clock01Icon} size={20} className="shrink-0 text-accent" /> {c.contact.hours}
          </p>
          <ul className="mt-7 grid gap-3">
            {contact.phones.map((p) => (
              <li key={p.e164}>
                <a href={telHref(p.e164)} className="flex items-center gap-4 rounded-2xl border border-line bg-card/80 p-4 backdrop-blur transition hover:border-accent/60">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-ink">
                    <Icon icon={Call02Icon} size={20} />
                  </span>
                  <span>
                    <span className="block text-xs text-muted">{p.label}</span>
                    <span className="font-wide block text-lg font-bold">{p.display}</span>
                  </span>
                </a>
              </li>
            ))}
            {contact.whatsapp.map((w) => (
              <li key={w.e164}>
                <a
                  href={whatsappHref(w.e164, c.hero.hello)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-line bg-card/80 p-4 backdrop-blur transition hover:border-accent/60"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface text-accent ring-1 ring-line-strong">
                    <Icon icon={WhatsappIcon} size={20} />
                  </span>
                  <span>
                    <span className="block text-xs text-muted">{c.contact.whatsapp} · {w.label}</span>
                    <span className="block text-lg font-bold">{c.contact.messageUs}</span>
                  </span>
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${contact.supportEmail}`} className="flex items-center gap-4 rounded-2xl border border-line bg-card/80 p-4 backdrop-blur transition hover:border-accent/60">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface text-accent ring-1 ring-line-strong">
                  <Icon icon={Mail01Icon} size={20} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-muted">{c.contact.email}</span>
                  <span className="block truncate text-lg font-bold">{contact.supportEmail}</span>
                </span>
              </a>
            </li>
          </ul>
          {contact.address.mapsUrl && (
            <a
              href={contact.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl border border-white/15 px-5 text-sm font-semibold hover:border-accent hover:text-accent"
            >
              <Icon icon={Location01Icon} size={18} /> {c.contact.maps}
            </a>
          )}
        </BlendedScene>
      </main>

      <SiteFooter contact={contact} branding={branding} locale={locale} />
      <MobileActionBar contact={contact} locale={locale} />
      <WhatsAppWidget contact={contact} locale={locale} />
    </div>
  );
}
