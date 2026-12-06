import { getImageProps } from "next/image";
import { preload } from "react-dom";
import type { CSSProperties } from "react";
import { Call02Icon, CheckmarkBadge01Icon, WhatsappIcon } from "@hugeicons/core-free-icons";
import heroDesktop from "@/assets/scenes/hero-desktop.webp";
import heroMobile from "@/assets/scenes/hero-mobile.webp";
import { telHref, whatsappHref } from "@/lib/settings/links";
import type { ContactSettings } from "@/lib/settings/schema";
import { BookingWidget } from "./booking-widget";
import { homeCopy } from "./home-copy";
import { Icon } from "./icon";
import { PingDot } from "./motion";
import type { Locale } from "@/lib/i18n";

/**
 * Hero (THEME §7 row 1).
 *
 * The art-directed scene is the LCP element, so it is server-rendered with
 * fetchPriority="high":
 *   - desktop (S1): the Sea Link, the cab and the mascot on the right, with
 *     the copy on the dark left;
 *   - phones (S2): the mascot and the cab in the bottom half, under the copy.
 *
 * The booking card is GymYard's floating depth layer. It sits on the hero's
 * bottom edge so it never covers the artwork, and it moves slower than the
 * copy as the hero scrolls away.
 */
export function Hero({ contact, locale = "en" }: { contact: ContactSettings; locale?: Locale }) {
  const c = homeCopy[locale];
  const t = c.hero;
  const phone = contact.phones[0] ?? null;
  const wa = contact.whatsapp[0] ?? null;

  const common = { alt: "", sizes: "100vw", fetchPriority: "high" as const, loading: "eager" as const, quality: 70 };
  const {
    props: { srcSet: desktopSet, src: desktopSrc },
  } = getImageProps({ ...common, src: heroDesktop });
  const {
    props: { srcSet: mobileSet, ...img },
  } = getImageProps({ ...common, src: heroMobile });

  // React does not preload an <img> inside <picture>, so the art-directed LCP
  // image is preloaded here, one link per breakpoint, before the fonts.
  if (mobileSet) preload(img.src, { as: "image", imageSrcSet: mobileSet, imageSizes: "100vw", media: "(max-width: 767px)", fetchPriority: "high" });
  if (desktopSet) preload(desktopSrc, { as: "image", imageSrcSet: desktopSet, imageSizes: "100vw", media: "(min-width: 768px)", fetchPriority: "high" });

  return (
    <>
      <section className="relative isolate overflow-hidden" aria-labelledby="hero-title">
        <div aria-hidden className="depth-bg absolute inset-0 -z-10">
          <picture>
            <source media="(min-width: 768px)" srcSet={desktopSet} />
            {/* eslint-disable-next-line jsx-a11y/alt-text -- alt="" comes from getImageProps (decorative) */}
            <img
              {...img}
              srcSet={mobileSet}
              className="motion-kenburns absolute inset-x-0 bottom-0 h-auto w-full md:inset-0 md:h-full md:object-cover md:object-[78%_50%]"
            />
          </picture>
        </div>

        {/* Blend: header seam, text side and the booking card's landing zone */}
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-ink to-transparent" />
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[62%] bg-gradient-to-b from-ink via-ink/80 to-transparent md:hidden" />
        <div
          aria-hidden
          className="absolute inset-y-0 left-0 -z-10 hidden w-[62%] md:block"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--color-ink) 0%, var(--color-ink) 18%, color-mix(in oklab, var(--color-ink) 60%, transparent) 55%, transparent 100%)",
          }}
        />
        <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-16 bg-gradient-to-t from-ink to-transparent md:h-48" />

        <div className="relative mx-auto max-w-6xl px-5 pt-10 sm:pt-14 md:flex md:min-h-[clamp(600px,50vw,820px)] md:items-center md:pb-40 md:pt-10">
          {/* depth layer: fastest; the copy rises and fades first */}
          <div className="depth-copy max-w-xl md:max-w-[46%]">
            {/* The pill is part of the <h1> so the heading carries the brand
                and the main search phrase in visible text (SEO audit #4).
                Layout is unchanged: same pill, same display lines. */}
            <h1 id="hero-title">
              <span className="motion-rise inline-flex items-center gap-2 rounded-full border border-white/10 bg-ink/60 px-3 py-1.5 text-xs font-normal text-white/75 backdrop-blur">
                <PingDot /> {t.pill}
              </span>
              <span className="motion-rise-soft font-wide mt-6 block text-[2.4rem] font-black uppercase leading-[0.95] tracking-tight sm:text-6xl xl:text-[4.1rem]">
                {t.lines[0]}
                <br />
                {t.lines[1]}
                <br />
                <span className="text-accent">{t.lines[2]}</span>
              </span>
            </h1>

            <p className="motion-rise mt-6 max-w-md text-lg leading-relaxed text-white/75" style={{ "--d": "120ms" } as CSSProperties}>
              {t.leadBefore}
              <span className="text-white">{t.leadStrong}</span>
              {t.leadAfter}
            </p>

            <div className="motion-rise mt-8 flex flex-wrap items-center gap-3" style={{ "--d": "220ms" } as CSSProperties}>
              <a
                href="#book"
                className="font-wide inline-flex h-12 items-center rounded-xl bg-accent px-6 text-sm font-bold uppercase tracking-wide text-ink transition hover:-translate-y-0.5 hover:bg-headlight"
              >
                {t.book}
              </a>
              {phone && (
                <a
                  href={telHref(phone.e164)}
                  className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/15 bg-ink/50 px-5 font-semibold backdrop-blur transition hover:border-accent hover:text-accent"
                >
                  <Icon icon={Call02Icon} size={18} /> {phone.display}
                </a>
              )}
              {wa && (
                <a
                  href={whatsappHref(wa.e164, t.hello)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/15 bg-ink/50 px-5 font-semibold backdrop-blur transition hover:border-accent hover:text-accent"
                >
                  <Icon icon={WhatsappIcon} size={18} /> {t.whatsapp}
                </a>
              )}
            </div>

            <ul className="motion-rise mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/75" style={{ "--d": "320ms" } as CSSProperties}>
              {t.checks.map((check) => (
                <li key={check} className="flex items-center gap-1.5">
                  <Icon icon={CheckmarkBadge01Icon} size={16} className="text-accent" /> {check}
                </li>
              ))}
            </ul>
          </div>

          {/* Phones: room for the mascot and the cab below the copy */}
          <div aria-hidden className="h-[92vw] md:hidden" />
        </div>
      </section>

      {/* depth layer: slower; the booking card rides over the hero's bottom edge */}
      <div className="relative z-10 mx-auto mt-2 max-w-6xl px-5 md:-mt-36">
        <div className="depth-card">
          <div
            id="book"
            className="motion-rise scroll-mt-24 rounded-3xl border border-white/10 bg-card/90 shadow-[0_40px_80px_-20px_rgb(0_0_0/0.85)] backdrop-blur-xl"
            style={{ "--d": "380ms" } as CSSProperties}
          >
            <BookingWidget whatsappE164={wa?.e164 ?? null} phone={phone} vehicleOptions={c.vehicleOptions} t={c.booking} />
          </div>
        </div>
      </div>
    </>
  );
}
