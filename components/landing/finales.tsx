import Image from "next/image";
import { Call02Icon, Route02Icon, WhatsappIcon } from "@hugeicons/core-free-icons";
import celebrate from "@/assets/cutouts/celebrate.webp";
import duo from "@/assets/cutouts/wave-a.webp";
import ctaScene from "@/assets/scenes/cta-yellow.webp";
import { telHref, whatsappHref } from "@/lib/settings/links";
import type { BrandingSettings, ContactSettings } from "@/lib/settings/schema";
import { Logo } from "./chrome";
import { homeCopy } from "./home-copy";
import type { Locale } from "@/lib/i18n";
import { Icon } from "./icon";
import { DotBurst } from "./motion";

/**
 * Finale "ANY TRIP. / ANY HOUR." (THEME §7 row 10). This is a full-height
 * pinned stage (view timeline `--finale`):
 *   - the mascot rises and keeps jumping, with a dot burst at each peak;
 *   - the two giant lines sweep in from opposite sides, one behind the mascot
 *     and one in front of it;
 *   - the logo and the call to action slide in.
 */
export function Finale({ contact, branding, locale = "en" }: { contact: ContactSettings; branding: BrandingSettings; locale?: Locale }) {
  const t = homeCopy[locale].finale;
  const phone = contact.phones[0];
  return (
    <section aria-labelledby="finale-title" className="finale relative">
      <div className="finale-stage relative h-dvh min-h-[560px] overflow-hidden">
        <div aria-hidden className="fn-glow pointer-events-none absolute left-1/2 top-[55%] h-[80vh] w-[80vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-[120px]" />
        <div aria-hidden className="bg-headlight pointer-events-none absolute left-1/2 top-[55%] h-[110vh] w-[110vh] -translate-x-1/2 -translate-y-1/2 rounded-full" />

        <h2 id="finale-title" className="sr-only">
          {t.srTitle}
        </h2>

        <p aria-hidden className="fn-line1 font-wide absolute inset-x-0 top-[13vh] z-0 whitespace-nowrap text-center text-[12vw] font-black uppercase leading-none tracking-tight text-white/90 md:top-[11vh]">
          {t.line1}
        </p>

        <div className="fn-mascot absolute bottom-[4vh] left-1/2 z-10 h-[50dvh] -translate-x-1/2 md:h-[74dvh]">
          <div className="motion-jump relative h-full">
            <Image
              src={celebrate}
              alt={t.mascotAlt}
              sizes="(min-width: 768px) 40vh, 30vh"
              className="h-full w-auto max-w-none drop-shadow-[0_40px_60px_rgb(0_0_0/0.6)]"
            />
          </div>
          <DotBurst scale={2.4} top="12%" />
          <span aria-hidden className="absolute -bottom-3 left-1/2 h-6 w-2/3 -translate-x-1/2 rounded-full bg-accent/30 blur-2xl" />
        </div>

        <p
          aria-hidden
          className="fn-line2 font-wide absolute inset-x-0 bottom-[5vh] z-20 whitespace-nowrap text-center text-[10.5vw] font-black uppercase leading-none tracking-tight text-accent drop-shadow-[0_10px_30px_rgb(0_0_0/0.7)]"
        >
          {t.line2}
        </p>

        <div className="fn-logo absolute left-1/2 top-[22vh] z-0 w-[40vw] max-w-[200px] -translate-x-1/2 md:left-[4vw] md:top-[38vh] md:w-[22vw] md:max-w-[340px] md:translate-x-0">
          <Logo branding={branding} className="h-auto w-full" />
        </div>

        <div className="fn-cta absolute right-[4vw] top-[36vh] z-20 hidden max-w-[22vw] text-left md:block">
          <p className="font-wide text-2xl font-black uppercase leading-tight xl:text-3xl">
            {t.ctaTop}
            <br />
            <span className="text-accent">{t.ctaAccent}</span>
          </p>
          <p className="mt-3 text-white/70">{t.ctaBody}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <a href="#book" className="inline-flex h-11 items-center gap-2 rounded-xl bg-accent px-5 text-sm font-semibold text-ink hover:bg-headlight">
              <Icon icon={Route02Icon} size={18} /> {t.book}
            </a>
            {phone && (
              <a href={telHref(phone.e164)} className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/20 px-5 text-sm font-semibold hover:border-accent hover:text-accent">
                <Icon icon={Call02Icon} size={18} /> {t.call}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Book finale on the yellow stage (THEME §7 row 14; GymYard's download
 * finale). "READY WHEN" sweeps in behind the art and "YOU ARE." in front of it.
 * The mascot slides in on the left, and the cab scene slides in on the right
 * and sways. The cab scene (S19) is on the same flat yellow as the stage
 * (`--color-accent-scene`), so it needs no mask. The waving mascot stands
 * in for the owner × mascot high five (C9) until the owner's photo exists.
 */
export function BookFinale({ contact, locale = "en" }: { contact: ContactSettings; locale?: Locale }) {
  const c = homeCopy[locale];
  const t = c.bookFinale;
  const phone = contact.phones[0];
  const wa = contact.whatsapp[0];
  const btn = "inline-flex h-12 items-center gap-2 rounded-xl px-5 text-sm font-bold";
  return (
    <section id="book-now" aria-labelledby="book-now-title" className="dl relative scroll-mt-16 bg-accent-scene text-ink">
      <div className="dl-stage relative h-dvh min-h-[600px] overflow-hidden">
        <h2 id="book-now-title" className="sr-only">
          {t.srTitle}
        </h2>

        <p aria-hidden className="dl-line1 font-wide absolute inset-x-0 top-[11vh] z-0 whitespace-nowrap text-center text-[min(11.5vw,20vh)] font-black uppercase leading-none tracking-tight md:top-[9vh]">
          {t.line1}
        </p>

        <div aria-hidden className="dl-scene absolute bottom-0 right-0 z-10 hidden md:block md:h-[70%] md:w-[58%]">
          {/* soft top and left edges so the opaque scene never cuts through "READY WHEN" */}
          <div className="dl-sway absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,#000_22%),linear-gradient(to_right,transparent,#000_18%)] [mask-composite:intersect]">
            <Image src={ctaScene} alt="" fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover object-[85%_60%]" />
          </div>
        </div>

        <div className="dl-duo absolute bottom-0 left-1/2 z-10 h-[42%] -translate-x-1/2 md:left-[3vw] md:h-[62%] md:translate-x-0">
          <Image
            src={duo}
            alt={t.duoAlt}
            sizes="(min-width: 768px) 30vw, 40vw"
            className="h-full w-auto max-w-none drop-shadow-[0_30px_40px_rgb(0_0_0/0.35)]"
          />
          <DotBurst scale={1.5} top="6%" />
        </div>

        <div className="dl-cta absolute inset-x-0 top-[25vh] z-20 mx-auto max-w-sm px-5 text-center md:left-[33vw] md:right-auto md:top-[calc(9vh+min(11.5vw,20vh)+3vh)] md:w-[26vw] md:max-w-none md:px-0 md:text-left">
          <p className="text-lg font-medium leading-relaxed text-ink/80">
            {t.body}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2 md:justify-start">
            {phone && (
              <a href={telHref(phone.e164)} className={`${btn} bg-ink text-white hover:bg-surface`}>
                <Icon icon={Call02Icon} size={18} /> {t.call} {phone.display}
              </a>
            )}
            {wa && (
              <a href={whatsappHref(wa.e164, c.hero.hello)} target="_blank" rel="noopener noreferrer" className={`${btn} border-2 border-ink text-ink hover:bg-ink hover:text-white`}>
                <Icon icon={WhatsappIcon} size={18} /> {t.whatsapp}
              </a>
            )}
          </div>
          <a href="#book" className="mt-4 inline-block text-sm font-semibold text-ink underline underline-offset-4">
            {t.form}
          </a>
        </div>

        <p
          aria-hidden
          className="dl-line2 font-wide absolute inset-x-0 bottom-[3vh] z-20 whitespace-nowrap text-center text-[min(12vw,21vh)] font-black uppercase leading-none tracking-tight text-headlight drop-shadow-[0_6px_18px_color-mix(in_oklab,var(--color-ink)_55%,transparent)]"
        >
          {t.line2}
        </p>
      </div>
    </section>
  );
}
