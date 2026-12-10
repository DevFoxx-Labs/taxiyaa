import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight01Icon, Call02Icon, CheckmarkBadge01Icon, WhatsappIcon } from "@hugeicons/core-free-icons";
import { localVehicle, ui, type Locale } from "@/lib/i18n";
import type { Faq } from "@/lib/jsonld";
import { telHref, whatsappHref } from "@/lib/settings/links";
import { getSettings } from "@/lib/settings/service";
import { Icon } from "./icon";
import { Eyebrow, PlateBadge } from "./scene";

/*
 * Building blocks for the content pages (/mumbai/*, /about, /faqs ...).
 * Same tokens, type and motifs as the home page: night ink, taxi yellow,
 * Archivo wide headings, plate badges and lane dashes.
 */

/** WhatsApp + call buttons. Numbers come from the admin settings. */
export async function CtaRow({ message, className = "", locale = "en" }: { message: string; className?: string; locale?: Locale }) {
  const contact = await getSettings("contact");
  const t = ui[locale];
  const phone = contact.phones[0];
  const wa = contact.whatsapp[0];
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {wa && (
        <a
          href={whatsappHref(wa.e164, message)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center gap-2 rounded-xl bg-accent px-6 text-sm font-semibold text-ink transition hover:bg-headlight"
        >
          <Icon icon={WhatsappIcon} size={18} /> {t.ctaWhatsapp}
        </a>
      )}
      {phone && (
        <a
          href={telHref(phone.e164)}
          className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/15 px-6 text-sm font-semibold text-white transition hover:border-accent hover:text-accent"
        >
          <Icon icon={Call02Icon} size={18} /> {t.callPrefix} {phone.display}
        </a>
      )}
    </div>
  );
}

type PageHeroProps = {
  eyebrow: string;
  title: string;
  lead: string;
  image: StaticImageData;
  alt?: string;
  focus?: string;
  /** Prefilled WhatsApp text for the hero buttons. */
  message: string;
  /** Short facts under the buttons, e.g. "Open 24/7". */
  facts?: string[];
  locale?: Locale;
};

/**
 * Text-first hero with the scene artwork dissolving in on the right. The
 * artwork is eager and high priority, because it can be the LCP element.
 */
export function PageHero({ eyebrow, title, lead, image, alt = "", focus = "50% 50%", message, facts = [], locale = "en" }: PageHeroProps) {
  return (
    <section aria-labelledby="page-title" className="relative isolate overflow-hidden">
      <div className="scene-fade-b md:scene-fade-l relative aspect-[16/10] w-full md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-[62%]">
        <div className="absolute inset-0">
          <Image
            src={image}
            alt={alt}
            fill
            sizes="(min-width: 768px) 62vw, 100vw"
            loading="eager"
            fetchPriority="high"
            className="object-cover"
            style={{ objectPosition: focus }}
          />
        </div>
      </div>
      <div className="relative mx-auto -mt-16 max-w-6xl px-5 pb-14 sm:-mt-24 md:mt-0 md:flex md:min-h-[clamp(520px,44vw,680px)] md:items-center md:py-16">
        <div className="md:w-[54%] lg:w-[50%]">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 id="page-title" className="font-wide mt-3 text-4xl font-black uppercase leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">{lead}</p>
          <CtaRow message={message} className="mt-8" locale={locale} />
          {facts.length > 0 && (
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
              {facts.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Icon icon={CheckmarkBadge01Icon} size={16} className="text-accent" /> {f}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  children?: ReactNode;
  /** `grid`: the faint road-grid backdrop used on the home page routes section. */
  backdrop?: "none" | "grid";
};

export function Section({ id, eyebrow, title, intro, children, backdrop = "none" }: SectionProps) {
  const headingId = id ? `${id}-title` : undefined;
  return (
    <section id={id} aria-labelledby={headingId} className="cv-auto relative scroll-mt-20 overflow-hidden py-14 md:py-20">
      {backdrop === "grid" && <div aria-hidden className="bg-grid absolute inset-0 opacity-50" />}
      <div className="relative mx-auto max-w-6xl px-5">
        <div className="rise-in max-w-3xl">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h2 id={headingId} className="font-wide mt-3 text-3xl font-black uppercase leading-[1.05] tracking-tight sm:text-4xl">
            {title}
          </h2>
          {intro && <div className="mt-4 space-y-4 text-lg leading-relaxed text-white/70">{intro}</div>}
        </div>
        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}

/** Body copy for the long-form sections. */
export function Prose({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="max-w-3xl space-y-4 leading-relaxed text-white/75">
      {paragraphs.map((p) => (
        <p key={p.slice(0, 40)}>{p}</p>
      ))}
    </div>
  );
}

export function CheckList({ items, columns = 2 }: { items: string[]; columns?: 1 | 2 | 3 }) {
  const cols = columns === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : columns === 2 ? "sm:grid-cols-2" : "";
  return (
    <ul className={`grid gap-x-8 gap-y-3 ${cols}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-white/85">
          <Icon icon={CheckmarkBadge01Icon} size={18} className="mt-0.5 shrink-0 text-accent" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export type Vehicle = { name: string; type: string; capacity: string; price: string };

/** Vehicle cards with the plate badge. Prices are the catalog's published rates. */
export function VehicleGrid({ vehicles, note, locale = "en" }: { vehicles: Vehicle[]; note?: string; locale?: Locale }) {
  const t = ui[locale];
  const list = vehicles.map((v) => localVehicle(v, locale));
  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((v, i) => (
          <li
            key={v.name}
            className="rise-in flex flex-col rounded-2xl border border-line bg-card p-5"
            style={{ "--i": i % 3 } as CSSProperties}
          >
            <PlateBadge className="self-start">{v.capacity}</PlateBadge>
            <h3 className="mt-4 text-xl font-bold">{v.name}</h3>
            <p className="mt-1 text-sm text-muted">{v.type}</p>
            <span className="lane-dash mt-5 block h-[2px] w-full opacity-50" aria-hidden />
            <p className="mt-4 text-sm text-muted">
              {v.price.startsWith("₹") ? t.fromPrefix : ""}
              <span className="font-wide font-bold text-white">{v.price}</span>
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-xs text-muted">
        {note ?? t.vehicleNote}
      </p>
    </>
  );
}

/**
 * Real fleet photos in a masonry column layout, so landscape and portrait
 * shots keep their own shape. Static imports carry width/height (no CLS);
 * the photos sit below the fold, so they lazy-load.
 */
export function PhotoGallery({ photos }: { photos: { image: StaticImageData; alt: string }[] }) {
  return (
    <ul className="columns-1 gap-3 sm:columns-2 lg:columns-3">
      {photos.map((p, i) => (
        <li
          key={p.image.src}
          className="rise-in mb-3 break-inside-avoid overflow-hidden rounded-2xl border border-line bg-card"
          style={{ "--i": i % 3 } as CSSProperties}
        >
          <Image
            src={p.image}
            alt={p.alt}
            sizes="(min-width: 1024px) 368px, (min-width: 640px) 50vw, 100vw"
            className="h-auto w-full"
          />
        </li>
      ))}
    </ul>
  );
}

/** `id` is the React key; set it when two cards can share an `href` (e.g. merged services). */
export type LinkCard = { id?: string; href: string; title: string; body?: string; meta?: string };

export function LinkCards({ items, columns = 3, locale = "en" }: { items: LinkCard[]; columns?: 2 | 3 | 4; locale?: Locale }) {
  const t = ui[locale];
  const cols = columns === 4 ? "md:grid-cols-3 lg:grid-cols-4" : columns === 3 ? "md:grid-cols-3" : "md:grid-cols-2";
  return (
    <ul className={`grid gap-3 sm:grid-cols-2 ${cols}`}>
      {items.map((c, i) => (
        <li key={c.id ?? c.href} className="rise-in" style={{ "--i": i % 4 } as CSSProperties}>
          <Link
            href={c.href}
            className="group flex h-full flex-col rounded-2xl border border-line bg-card p-5 transition hover:-translate-y-0.5 hover:border-accent/60"
          >
            {c.meta && <span className="text-xs uppercase tracking-[0.16em] text-muted">{c.meta}</span>}
            <span className="font-wide mt-1 text-lg font-black uppercase leading-tight">{c.title}</span>
            {c.body && <span className="mt-3 text-sm leading-relaxed text-white/70">{c.body}</span>}
            <span className="mt-auto flex items-center gap-1.5 pt-4 text-sm font-semibold text-accent">
              {t.readMore} <Icon icon={ArrowRight01Icon} size={16} className="transition group-hover:translate-x-1" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Questions as native <details>, so they work without JavaScript. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="max-w-3xl divide-y divide-white/10 border-y border-white/10">
      {faqs.map((f) => (
        <details key={f.q} className="group py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-semibold [&::-webkit-details-marker]:hidden">
            <h3 className="text-base">{f.q}</h3>
            <span
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 text-lg leading-none text-accent transition group-open:rotate-45"
              aria-hidden
            >
              +
            </span>
          </summary>
          <p className="mt-3 pr-10 leading-relaxed text-white/65">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** The yellow "ready when you are" band that closes each content page. */
export async function CtaBand({ title, body, message, locale = "en" }: { title: string; body: string; message: string; locale?: Locale }) {
  const contact = await getSettings("contact");
  const t = ui[locale];
  const phone = contact.phones[0];
  const wa = contact.whatsapp[0];
  return (
    <section aria-labelledby="cta-title" className="cv-auto relative overflow-hidden bg-accent text-ink">
      <div className="checker h-2.5" aria-hidden />
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-14 md:flex-row md:items-center md:justify-between md:py-16">
        <div className="max-w-2xl">
          <h2 id="cta-title" className="font-wide text-3xl font-black uppercase leading-[1.02] tracking-tight sm:text-4xl">
            {title}
          </h2>
          <p className="mt-3 text-ink/80">{body}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {wa && (
            <a
              href={whatsappHref(wa.e164, message)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-ink px-6 text-sm font-semibold text-white transition hover:bg-surface"
            >
              <Icon icon={WhatsappIcon} size={18} /> {t.whatsappUs}
            </a>
          )}
          {phone && (
            <a
              href={telHref(phone.e164)}
              className="inline-flex h-12 items-center gap-2 rounded-xl border-2 border-ink px-6 text-sm font-semibold transition hover:bg-ink hover:text-white"
            >
              <Icon icon={Call02Icon} size={18} /> {phone.display}
            </a>
          )}
        </div>
      </div>
      <div className="checker h-2.5" aria-hidden />
    </section>
  );
}
