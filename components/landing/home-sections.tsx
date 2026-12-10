import Link from "next/link";
import type { CSSProperties } from "react";
import {
  ArrowRight01Icon,
  Bus01Icon,
  Cancel01Icon,
  CheckmarkBadge01Icon,
  Clock01Icon,
  Location01Icon,
  Luggage01Icon,
  Tick02Icon,
  UserGroupIcon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons";
import { serviceHref } from "@/data/serviceRedirects";
import { servicesData } from "@/data/servicesData";
import { localHref, type Locale } from "@/lib/i18n";
import { whatsappHref } from "@/lib/settings/links";
import type { ContactSettings } from "@/lib/settings/schema";
import { LinkCards } from "./blocks";
import { homeMoreCopy } from "./home-more-copy";
import { Icon } from "./icon";
import { Eyebrow, PlateBadge } from "./scene";

/*
 * Home page sections carried over from the live site so the redesign keeps
 * all of its information (see home-more-copy.ts). Server components, no
 * client JavaScript; every section below the fold uses `cv-auto`.
 */

function Heading({ id, eyebrow, title, accent, intro, center = false }: { id: string; eyebrow: string; title: string; accent?: string; intro?: string; center?: boolean }) {
  return (
    <div className={`rise-in ${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="font-wide mt-3 text-4xl font-black uppercase tracking-tight sm:text-5xl">
        {title} {accent && <span className="text-accent">{accent}</span>}
      </h2>
      {intro && <p className={`mt-4 text-muted ${center ? "mx-auto max-w-xl" : "max-w-xl"}`}>{intro}</p>}
    </div>
  );
}

/** All 12 catalog services, each linking to its page (live: "Comprehensive cab & travel services"). */
export function ServicesGrid({ locale }: { locale: Locale }) {
  const c = homeMoreCopy[locale].services;
  const items = servicesData.map((s) => {
    const text = c.items?.[s.slug] ?? { meta: s.badge, title: s.title, body: s.description };
    // Two Mumbai-merged services share one href, so key by slug.
    return { id: s.slug, href: localHref(serviceHref(s.slug), locale), ...text };
  });
  return (
    <section id="services" aria-labelledby="services-title" className="cv-auto relative scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Heading id="services-title" eyebrow={c.eyebrow} title={c.title} accent={c.titleAccent} intro={c.intro} />
        <div className="mt-10">
          <LinkCards columns={4} items={items} locale={locale} />
        </div>
        <Link href={localHref("/services", locale)} className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline hover:underline-offset-4">
          {c.all} <Icon icon={ArrowRight01Icon} size={16} />
        </Link>
      </div>
    </section>
  );
}

/** Eight vehicles with seats, luggage, best use and the catalog's per-km rate (live: "Explore Taxiyaa vehicle options"). */
export function VehicleSpecs({ locale }: { locale: Locale }) {
  const c = homeMoreCopy[locale].vehicles;
  return (
    <div className="mt-16">
      <h3 className="font-wide text-2xl font-black uppercase tracking-tight">{c.title}</h3>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {c.items.map((v, i) => (
          <li key={v.name} className="rise-in flex flex-col rounded-2xl border border-line bg-card p-5" style={{ "--i": i % 4 } as CSSProperties}>
            <PlateBadge className="self-start">{v.type}</PlateBadge>
            <h4 className="mt-3 text-lg font-bold leading-snug">{v.name}</h4>
            <dl className="mt-3 space-y-1.5 text-sm text-white/75">
              <div className="flex items-center gap-2">
                <Icon icon={UserGroupIcon} size={16} className="shrink-0 text-accent" />
                <dt className="sr-only">{c.seats}</dt>
                <dd>{v.seats}</dd>
              </div>
              <div className="flex items-center gap-2">
                <Icon icon={Luggage01Icon} size={16} className="shrink-0 text-accent" />
                <dt className="sr-only">{c.bags}</dt>
                <dd>{v.bags}</dd>
              </div>
            </dl>
            <p className="mt-3 text-sm leading-relaxed text-muted">{v.use}</p>
            <p className="mt-auto flex items-center justify-between gap-2 pt-4 text-sm">
              <span className="text-muted">
                {c.from} <span className="font-wide font-bold text-white">{v.rate}</span>
              </span>
              <a href="#book" className="inline-flex items-center gap-1 font-semibold text-accent hover:underline hover:underline-offset-4">
                {c.book} <Icon icon={ArrowRight01Icon} size={14} />
              </a>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Ashtavinayak, Shirdi and the 3 Jyotirlinga circuit (live: "Sacred pilgrimage packages"). */
export function PilgrimagePackages({ locale, contact }: { locale: Locale; contact: ContactSettings }) {
  const c = homeMoreCopy[locale].pilgrimage;
  const wa = contact.whatsapp[0];
  return (
    <section id="pilgrimage" aria-labelledby="pilgrimage-title" className="cv-auto relative scroll-mt-20 overflow-hidden py-16 md:py-24">
      <div aria-hidden className="bg-headlight absolute -right-40 top-0 h-[600px] w-[600px] rounded-full opacity-60" />
      <div className="relative mx-auto max-w-6xl px-5">
        <Heading id="pilgrimage-title" eyebrow={c.eyebrow} title={c.title} accent={c.titleAccent} intro={c.intro} />
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {c.items.map((p, i) => (
            <li key={p.href} className="rise-in flex flex-col rounded-3xl border border-line bg-card p-6" style={{ "--i": i } as CSSProperties}>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">{p.tag}</span>
              <h3 className="font-wide mt-3 text-xl font-black uppercase leading-tight">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75">{p.body}</p>
              <p className="mt-4 flex items-start gap-2 text-sm">
                <Icon icon={Bus01Icon} size={16} className="mt-0.5 shrink-0 text-accent" />
                <span>
                  <span className="block text-xs text-muted">{c.fleet}</span>
                  {p.fleet}
                </span>
              </p>
              <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-6 text-sm font-semibold">
                <Link href={localHref(p.href, locale)} className="inline-flex items-center gap-1.5 text-accent hover:underline hover:underline-offset-4">
                  {c.view} <Icon icon={ArrowRight01Icon} size={16} />
                </Link>
                {wa && (
                  <a href={whatsappHref(wa.e164, c.message(p.title))} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-white/85 hover:text-accent">
                    <Icon icon={WhatsappIcon} size={16} /> {c.ask}
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
        <Link href={localHref("/mumbai/pilgrimage-tours", locale)} className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline hover:underline-offset-4">
          {c.more} <Icon icon={ArrowRight01Icon} size={16} />
        </Link>
      </div>
    </section>
  );
}

/** The cities we drive to, in three regions (live: "Taxiyaa available across major cities"). */
export function CityNetwork({ locale }: { locale: Locale }) {
  const c = homeMoreCopy[locale].cities;
  return (
    <section id="cities" aria-labelledby="cities-title" className="cv-auto relative scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Heading id="cities-title" eyebrow={c.eyebrow} title={c.title} accent={c.titleAccent} intro={c.intro} />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {c.groups.map((g, i) => (
            <div key={g.region} className="rise-in rounded-3xl border border-line bg-card p-6" style={{ "--i": i } as CSSProperties}>
              <h3 className="flex items-center gap-2 border-b border-line pb-3 font-bold">
                <Icon icon={Location01Icon} size={18} className="text-accent" /> {g.region}
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-white/80">
                {g.cities.map((city) => (
                  <li key={city} className="flex items-start gap-1.5">
                    <Icon icon={CheckmarkBadge01Icon} size={14} className="mt-0.5 shrink-0 text-accent" /> {city}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Taxiyaa vs typical cab apps (live: "Why choose Taxiyaa over standard cab apps"). */
export function WhyTaxiyaa({ locale }: { locale: Locale }) {
  const c = homeMoreCopy[locale].why;
  return (
    <section id="why" aria-labelledby="why-title" className="cv-auto relative scroll-mt-20 overflow-hidden py-16 md:py-24">
      <div aria-hidden className="bg-grid absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-6xl px-5">
        <Heading id="why-title" eyebrow={c.eyebrow} title={c.title} accent={c.titleAccent} intro={c.intro} />
        <div className="mt-10 overflow-x-auto rounded-3xl border border-line bg-card">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="w-1/5 p-4"><span className="sr-only">{c.head[0] || "Feature"}</span></th>
                <th scope="col" className="font-wide bg-accent/10 p-4 text-base font-black uppercase text-accent">{c.head[1]}</th>
                <th scope="col" className="p-4 font-semibold text-muted">{c.head[2]}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {c.rows.map(([label, ours, theirs]) => (
                <tr key={label}>
                  <th scope="row" className="p-4 font-semibold text-white">{label}</th>
                  <td className="bg-accent/5 p-4 text-white/90">
                    <span className="flex items-start gap-2">
                      <Icon icon={Tick02Icon} size={16} className="mt-0.5 shrink-0 text-accent" /> {ours}
                    </span>
                  </td>
                  <td className="p-4 text-muted">
                    <span className="flex items-start gap-2">
                      <Icon icon={Cancel01Icon} size={16} className="mt-0.5 shrink-0 text-white/35" /> {theirs}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-muted">{c.note}</p>
      </div>
    </section>
  );
}

/** Who Taxiyaa is (live: "About Taxiyaa Travels", the /#about anchor). */
export function AboutTaxiyaa({ locale }: { locale: Locale }) {
  const c = homeMoreCopy[locale].about;
  return (
    <section id="about" aria-labelledby="about-title" className="cv-auto relative scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.3fr_1fr] md:items-center">
        <div>
          <Heading id="about-title" eyebrow={c.eyebrow} title={c.title} accent={c.titleAccent} />
          <div className="mt-6 space-y-4 leading-relaxed text-white/75">
            {c.paragraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {c.points.map((p) => (
              <li key={p} className="flex items-start gap-2.5 text-sm text-white/85">
                <Icon icon={CheckmarkBadge01Icon} size={18} className="mt-0.5 shrink-0 text-accent" /> {p}
              </li>
            ))}
          </ul>
          <Link href={localHref("/about", locale)} className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline hover:underline-offset-4">
            {c.more} <Icon icon={ArrowRight01Icon} size={16} />
          </Link>
        </div>
        <dl className="grid grid-cols-3 gap-3 md:grid-cols-1">
          {c.facts.map((f, i) => (
            <div key={f.label} className="rise-in rounded-2xl border border-line bg-card p-4 md:p-6" style={{ "--i": i } as CSSProperties}>
              <dd className="font-wide text-xl font-black text-accent sm:text-3xl">{f.value}</dd>
              <dt className="mt-1 text-xs text-muted sm:text-sm">{f.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Links to the route and vehicle pages that answer planning questions (live: "Expert roadtrip & cab guides"). */
export function TripGuides({ locale }: { locale: Locale }) {
  const c = homeMoreCopy[locale].guides;
  return (
    <section id="guides" aria-labelledby="guides-title" className="cv-auto relative scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Heading id="guides-title" eyebrow={c.eyebrow} title={c.title} accent={c.titleAccent} intro={c.intro} />
        <div className="mt-10">
          <LinkCards columns={4} locale={locale} items={c.items.map((g) => ({ ...g, href: localHref(g.href, locale) }))} />
        </div>
      </div>
    </section>
  );
}

/** Mumbai pickup areas and hours (live: "Service coverage area"). */
export function PickupAreas({ locale }: { locale: Locale }) {
  const c = homeMoreCopy[locale].areas;
  return (
    <section id="areas" aria-labelledby="areas-title" className="cv-auto relative scroll-mt-20 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="rounded-3xl border border-line bg-card p-6 sm:p-10">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 id="areas-title" className="font-wide mt-3 text-3xl font-black uppercase tracking-tight sm:text-4xl">
            {c.title}
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-white/75">{c.intro}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {c.list.map((a) => (
              <li key={a} className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-ink px-3 py-1.5 text-sm text-white/85">
                <Icon icon={Location01Icon} size={14} className="text-accent" /> {a}
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-center gap-2 text-sm font-semibold text-white">
            <Icon icon={Clock01Icon} size={18} className="text-accent" /> {c.hours}
          </p>
        </div>
      </div>
    </section>
  );
}
