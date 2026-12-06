import Image from "next/image";
import Link from "next/link";
import type { IconSvgElement } from "@hugeicons/react";
import { ArrowDown01Icon, ArrowRight01Icon, Call02Icon, Car01Icon, Layers01Icon, Menu01Icon, Route02Icon, WhatsappIcon } from "@hugeicons/core-free-icons";
import { routesData } from "@/data/routesData";
import { siteConfig } from "@/data/siteConfig";
import { hiPlace, localHref, ui, type Locale } from "@/lib/i18n";
import { telHref, whatsappHref } from "@/lib/settings/links";
import type { BrandingSettings, ContactSettings } from "@/lib/settings/schema";
import polishA from "@/assets/cutouts/polish-a.webp";
import polishB from "@/assets/cutouts/polish-b.webp";
import { Icon } from "./icon";
import { FrameLoop, PingDot } from "./motion";

export const HELLO = "Hello Taxiyaa, I'd like to book a cab.";

/** Logo for dark backgrounds, from the admin branding settings. */
export function Logo({ branding, className = "h-7 w-auto" }: { branding: BrandingSettings; className?: string }) {
  return (
    // Lazy on purpose: an eager <img> gets an automatic React preload, which
    // would compete with the hero image (the LCP element) for bandwidth.
    <Image src={branding.logoLight} alt="Taxiyaa" width={1702} height={436} sizes="160px" className={className} />
  );
}

type HeaderProps = {
  contact: ContactSettings;
  branding: BrandingSettings;
  bookHref?: string;
  locale?: Locale;
  /** The same page in the other language, when it exists. */
  altHref?: string;
};

type MenuLink = { href: string; label: string };
type Menu = { key: string; label: string; href: string; heading: string; all: string; icon: IconSvgElement; items: MenuLink[]; wide?: boolean };

/** `localHref` that keeps a `#hash`: "/#fleet" → "/hi#fleet" on Hindi pages. */
function loc(href: string, locale: Locale): string {
  const [path, hash] = href.split("#");
  return localHref(path || "/", locale) + (hash ? `#${hash}` : "");
}

/** The three dropdowns, in the live site's order: vehicles, services, routes. */
function headerMenus(locale: Locale): Menu[] {
  const m = ui[locale].menu;
  const local = (items: readonly MenuLink[]) => items.map((i) => ({ label: i.label, href: loc(i.href, locale) }));
  return [
    { key: "vehicles", ...m.vehicles, href: loc(m.vehicles.href, locale), icon: Car01Icon, items: local(m.vehicles.items) },
    { key: "services", ...m.services, href: loc(m.services.href, locale), icon: Layers01Icon, items: local(m.services.items), wide: true },
    {
      key: "routes",
      ...m.routes,
      href: loc(m.routes.href, locale),
      icon: Route02Icon,
      wide: true,
      items: routesData.map((r) => ({
        href: localHref(`/routes/${r.slug}`, locale),
        label: locale === "hi" ? `मुंबई से ${hiPlace[r.to] ?? r.to}` : `${r.from} to ${r.to}`,
      })),
    },
  ];
}

/**
 * Header: a top bar with both numbers (scrolls away), then the sticky bar.
 *
 * Desktop (lg+): dropdown menus that open on hover and on keyboard focus
 * (`group-focus-within`), with no client JavaScript. Each trigger is also a
 * real link to the index page, so a tap on a touch screen still lands
 * somewhere useful. Below lg: a <details> menu with one accordion per dropdown.
 */
export function SiteHeader({ contact, branding, bookHref = "#book", locale = "en", altHref }: HeaderProps) {
  const phone = contact.phones[0];
  const t = ui[locale];
  const menus = headerMenus(locale);
  const links = t.links.map((item) => ({ ...item, href: localHref(item.href, locale) }));
  const other = locale === "en" ? "hi" : "en";
  const switchLink = altHref && (
    <Link
      href={altHref}
      hrefLang={other}
      lang={other}
      aria-label={t.switchAria}
      className="inline-flex h-9 items-center rounded-xl border border-line-strong px-3 text-sm text-white/85 transition hover:border-accent hover:text-accent"
    >
      {t.switchLabel}
    </Link>
  );
  const navLink = "rounded-xl px-2.5 py-2 text-sm text-white/75 transition hover:bg-surface hover:text-white xl:px-3";
  return (
    <>
      {/* Top bar: badge, services line and both numbers (live site parity). */}
      <div className="border-b border-line bg-surface text-xs">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-between gap-3 px-5">
          <p className="flex min-w-0 items-center gap-2">
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-accent ring-1 ring-accent/25">
              <PingDot /> {t.topBadge}
            </span>
            <span className="hidden truncate text-white/60 md:inline">{t.topText}</span>
          </p>
          <p className="flex shrink-0 items-center gap-3">
            {contact.phones.map((p, i) => (
              <a
                key={p.e164}
                href={telHref(p.e164)}
                className={`items-center gap-1 font-semibold text-white/85 hover:text-accent ${i === 0 ? "flex" : "hidden sm:flex"}`}
              >
                {i === 0 && <Icon icon={Call02Icon} size={13} className="text-accent" />}
                {p.display}
              </a>
            ))}
          </p>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-line/80 bg-ink/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5">
          <Link href={locale === "hi" ? "/hi" : "/"} aria-label="Taxiyaa home" className="shrink-0">
            <Logo branding={branding} />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
            {menus.map((menu) => (
              <div key={menu.key} className="group relative">
                <Link href={menu.href} className={`${navLink} inline-flex items-center gap-1 group-hover:bg-surface group-hover:text-white`}>
                  {menu.label}
                  <Icon icon={ArrowDown01Icon} size={14} className="text-accent transition group-hover:rotate-180 group-has-[:focus-visible]:rotate-180" />
                </Link>
                {/* pt-2 bridges the gap so the pointer can travel into the panel */}
                <div
                  className={`invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition duration-150 group-hover:visible group-hover:opacity-100 group-has-[:focus-visible]:visible group-has-[:focus-visible]:opacity-100 ${menu.wide ? "w-[34rem]" : "w-72"}`}
                >
                  <div className="rounded-2xl border border-line-strong bg-surface p-3 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9)]">
                    <p className="mb-1 flex items-center gap-1.5 border-b border-line px-3 pb-2 pt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
                      <Icon icon={menu.icon} size={14} /> {menu.heading}
                    </p>
                    <ul className={menu.wide ? "grid grid-cols-2 gap-x-1" : ""}>
                      {menu.items.map((item) => (
                        <li key={item.label}>
                          <Link href={item.href} className="block rounded-xl px-3 py-2 text-sm text-white/80 hover:bg-card hover:text-accent focus-visible:bg-card focus-visible:text-accent">
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link href={menu.href} className="mt-1 flex items-center gap-1.5 border-t border-line px-3 pt-2.5 text-sm font-semibold text-accent hover:underline hover:underline-offset-4">
                      {menu.all} <Icon icon={ArrowRight01Icon} size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
            {links.map((item) => (
              <Link key={item.href} href={item.href} className={navLink}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            {switchLink}
            {phone && (
              <a
                href={telHref(phone.e164)}
                aria-label={`${t.call} ${phone.display}`}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-line-strong px-3 text-sm font-semibold text-white/90 transition hover:border-accent hover:text-accent"
              >
                <Icon icon={Call02Icon} size={16} className="text-accent" /> {t.call}
              </a>
            )}
            <a href={bookHref} className="inline-flex h-9 items-center rounded-xl bg-accent px-4 text-sm font-semibold text-ink transition hover:bg-headlight">
              {t.bookCab}
            </a>
          </div>

          {/* Below lg: <details> menus work without JavaScript. */}
          <div className="flex items-center gap-2 lg:hidden">
            {switchLink}
            <details className="group relative">
              <summary
                className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-xl border border-line-strong [&::-webkit-details-marker]:hidden"
                aria-label={t.openMenu}
              >
                <Icon icon={Menu01Icon} size={20} />
              </summary>
              <nav aria-label="Mobile" className="absolute right-0 mt-2 max-h-[calc(100dvh-7rem)] w-[min(20rem,calc(100vw-2.5rem))] overflow-y-auto overscroll-contain rounded-2xl border border-line-strong bg-surface p-2 shadow-2xl">
                {menus.map((menu) => (
                  <details key={menu.key} className="group/sub">
                    <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-3 py-3 text-sm text-white/85 hover:bg-card [&::-webkit-details-marker]:hidden">
                      {menu.label}
                      <Icon icon={ArrowDown01Icon} size={16} className="text-accent transition group-open/sub:rotate-180" />
                    </summary>
                    <ul className="mb-1 ml-3 border-l border-line pl-2">
                      {menu.items.map((item) => (
                        <li key={item.label}>
                          <Link href={item.href} className="block rounded-lg px-3 py-2 text-sm text-muted hover:bg-card hover:text-white">
                            {item.label}
                          </Link>
                        </li>
                      ))}
                      <li>
                        <Link href={menu.href} className="block rounded-lg px-3 py-2 text-sm font-semibold text-accent">
                          {menu.all}
                        </Link>
                      </li>
                    </ul>
                  </details>
                ))}
                {links.map((item) => (
                  <Link key={item.href} href={item.href} className="block rounded-xl px-3 py-3 text-sm text-white/85 hover:bg-card hover:text-white">
                    {item.label}
                  </Link>
                ))}
                <a href={bookHref} className="mt-1 block rounded-xl bg-accent px-3 py-3 text-center text-sm font-semibold text-ink">
                  {t.bookCab}
                </a>
              </nav>
            </details>
          </div>
        </div>
      </header>
    </>
  );
}

/** Phones only: a fixed Call / WhatsApp / Book bar above the home indicator. */
export function MobileActionBar({ contact, bookHref = "#book", locale = "en" }: { contact: ContactSettings; bookHref?: string; locale?: Locale }) {
  const t = ui[locale];
  const phone = contact.phones[0];
  const wa = contact.whatsapp[0];
  const cell = "flex h-14 flex-1 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold";
  return (
    <nav
      aria-label={t.quickActions}
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-line bg-ink/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
    >
      {phone && (
        <a href={telHref(phone.e164)} className={`${cell} text-white`}>
          <Icon icon={Call02Icon} size={20} /> {t.call}
        </a>
      )}
      {wa && (
        <a href={whatsappHref(wa.e164, HELLO)} target="_blank" rel="noopener noreferrer" className={`${cell} text-white`}>
          <Icon icon={WhatsappIcon} size={20} /> {t.whatsapp}
        </a>
      )}
      <a href={bookHref} className={`${cell} bg-accent text-ink`}>
        <Icon icon={Route02Icon} size={20} /> {t.bookCab}
      </a>
    </nav>
  );
}

export function SiteFooter({ contact, branding, locale = "en" }: { contact: ContactSettings; branding: BrandingSettings; locale?: Locale }) {
  const t = ui[locale];
  const local = (links: readonly { href: string; label: string }[]) => links.map((l) => ({ ...l, href: localHref(l.href, locale) }));
  const year = new Date().getFullYear();
  const col = "mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted";
  return (
    <footer className="cv-auto border-t border-line bg-ink">
      <div className="lane-dash h-[2px] w-full opacity-40" aria-hidden />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-28 pt-14 sm:grid-cols-2 md:pb-20 lg:grid-cols-6">
        <div className="space-y-4 sm:col-span-2">
          <Logo branding={branding} className="h-8 w-auto" />
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            {t.footerBlurb}
          </p>
          <p className="flex items-center gap-2 text-sm text-white/80">
            <PingDot /> {t.open247}
          </p>
        </div>

        <div>
          <h2 className={col}>{t.colMore}</h2>
          <ul className="space-y-2.5 text-sm">
            {local(t.moreServices).map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white/80 hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={col}>{t.colRoutes}</h2>
          <ul className="space-y-2.5 text-sm">
            {routesData.slice(0, 7).map((r) => (
              <li key={r.slug}>
                <Link href={localHref(`/routes/${r.slug}`, locale)} className="text-white/80 hover:text-accent">
                  {locale === "hi" ? `मुंबई से ${hiPlace[r.to] ?? r.to}` : `${r.from} to ${r.to}`}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={col}>{t.colMumbai}</h2>
          <ul className="space-y-2.5 text-sm">
            {local(t.mumbaiLinks).map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white/80 hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={col}>{t.colCompany}</h2>
          <ul className="space-y-2.5 text-sm">
            {local(t.companyLinks).map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white/80 hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="sm:col-span-2 lg:col-span-6 lg:border-t lg:border-line lg:pt-8">
          <h2 className={col}>{t.colContact}</h2>
          <ul className="grid gap-x-10 gap-y-2.5 text-sm sm:grid-cols-2 lg:grid-cols-4">
            {contact.phones.map((p) => (
              <li key={p.e164}>
                <a href={telHref(p.e164)} className="text-white/80 hover:text-accent">
                  {p.display}
                </a>
                <span className="block text-xs text-muted">{p.label}</span>
              </li>
            ))}
            <li className="text-white/80">
              {siteConfig.name}, {contact.address.streetAddress}, {contact.address.locality}, {contact.address.region} {contact.address.postalCode}
            </li>
            <li className="break-all">
              <a href={`mailto:${contact.supportEmail}`} className="text-white/80 hover:text-accent">
                {contact.supportEmail}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-line">
        {/* the mascot keeps the cars shining (two-frame loop) */}
        <div aria-hidden className="absolute -top-[86px] right-6 w-[62px] sm:right-10">
          <FrameLoop a={polishA} b={polishB} anchor="bottom-left" duration="0.8s" sizes="80px" />
        </div>
        <p className="mx-auto max-w-6xl px-5 py-6 pb-24 text-xs text-muted md:pb-6">
          © {year} {siteConfig.legalName}. {t.rights}
          <span className="mt-1 block sm:ml-3 sm:mt-0 sm:inline">
            {t.credit}{" "}
            <a href="https://devfoxxlabs.com" target="_blank" rel="noopener" className="text-white/70 hover:text-accent">
              DevFoxx Labs
            </a>
          </span>
        </p>
      </div>
    </footer>
  );
}
