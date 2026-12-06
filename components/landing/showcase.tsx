import Image from "next/image";
import type { CSSProperties } from "react";
import type { IconSvgElement } from "@hugeicons/react";
import { Car01Icon, Message01Icon, Route02Icon, Wallet01Icon, WhatsappIcon } from "@hugeicons/core-free-icons";
import mascot from "@/assets/cutouts/phone.webp";
import { Icon } from "./icon";
import { PlateBadge } from "./scene";
import { homeCopy, type HomeCopy } from "./home-copy";
import type { Locale } from "@/lib/i18n";

type Chapter = {
  icon: IconSvgElement;
  chip: { icon: IconSvgElement; pos: string };
};

/** Icons and chip positions; the words come from home-copy.ts `showcase.chapters`. */
const chapters: Chapter[] = [
  { icon: Message01Icon, chip: { icon: WhatsappIcon, pos: "-right-44 top-20" } },
  { icon: Wallet01Icon, chip: { icon: Wallet01Icon, pos: "-right-48 top-[46%]" } },
  { icon: Car01Icon, chip: { icon: Car01Icon, pos: "-right-40 bottom-24" } },
];

/** HTML illustration of a WhatsApp booking chat. Decorative and not real data. */
function ChatMockup({ t }: { t: HomeCopy["showcase"]["chat"] }) {
  const bubbleIn = "max-w-[86%] rounded-2xl rounded-tl-md bg-card px-3 py-2 text-[12.5px] leading-snug text-white/90";
  const bubbleOut = "ml-auto max-w-[86%] rounded-2xl rounded-tr-md bg-accent/90 px-3 py-2 text-[12.5px] leading-snug text-ink";
  return (
    <div aria-hidden className="relative h-[591px] w-[280px] rounded-[44px] border border-white/15 bg-black p-2.5 shadow-[0_60px_120px_-30px_rgb(0_0_0/0.9)]">
      <div className="flex h-full flex-col overflow-hidden rounded-[36px] bg-surface">
        <div className="flex items-center gap-2.5 border-b border-line bg-ink px-4 pb-3 pt-7">
          <span className="font-wide flex h-9 w-9 items-center justify-center rounded-full bg-ink text-base font-black text-white ring-1 ring-line-strong">
            t<span className="-mt-3 ml-px h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          <span>
            <span className="block text-sm font-semibold">{t.name}</span>
            <span className="flex items-center gap-1 text-[11px] text-go">
              <span className="h-1.5 w-1.5 rounded-full bg-go" /> {t.online}
            </span>
          </span>
        </div>
        <div className="bg-grid flex flex-1 flex-col gap-2.5 p-3">
          <p className={bubbleOut}>
            {t.ask}
          </p>
          <p className={bubbleIn}>{t.reply}</p>
          <div className={`${bubbleIn} space-y-1.5`}>
            <p className="flex items-center gap-1.5 font-semibold text-white">
              <Icon icon={Route02Icon} size={14} className="text-accent" /> {t.route}
            </p>
            <p className="flex justify-between text-white/70">
              <span>{t.car}</span>
              <span className="font-semibold text-white">₹4,999</span>
            </p>
            <p className="text-[11px] text-muted">{t.covers}</p>
          </div>
          <p className={bubbleOut}>{t.confirm}</p>
          <div className={`${bubbleIn} space-y-1.5`}>
            <p className="font-semibold text-white">{t.driverTitle}</p>
            <p className="text-white/70">{t.driverBody}</p>
            <PlateBadge>MH 02 •• ••••</PlateBadge>
          </div>
        </div>
        <div className="flex items-center gap-2 border-t border-line bg-ink px-3 py-3">
          <span className="h-9 flex-1 rounded-full bg-card" />
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-ink">
            <Icon icon={WhatsappIcon} size={18} />
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Pinned showcase "Book in one message" (THEME §7 row 5): the stage sticks
 * while you scroll, the phone untilts into place, the mascot drifts behind it
 * at a slower depth and three chapters + chips take turns. CSS view timeline
 * `--showcase`. It is static without support or under reduced motion.
 */
export function Showcase({ locale = "en" }: { locale?: Locale }) {
  const t = homeCopy[locale].showcase;
  return (
    <section aria-labelledby="showcase-title" className="showcase relative">
      <div className="showcase-stage relative overflow-hidden">
        <div aria-hidden className="sc-glow pointer-events-none absolute left-1/2 top-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-[110px]" />
        <div aria-hidden className="sc-mascot pointer-events-none absolute -right-6 bottom-0 hidden w-[300px] lg:block xl:right-[5%] xl:w-[340px]">
          <Image src={mascot} alt="" sizes="340px" className="h-auto w-full [mask-image:linear-gradient(to_bottom,black_70%,transparent)]" />
        </div>

        <div className="relative mx-auto grid h-full max-w-6xl items-center gap-6 px-5 pb-10 pt-20 md:grid-cols-[1fr_auto] md:gap-12 lg:grid-cols-[1.35fr_auto_0.65fr]">
          <div className="order-2 md:order-1">
            <h2 id="showcase-title" className="sc-title font-wide text-3xl font-black uppercase leading-[1] tracking-tight sm:text-5xl">
              {t.titleTop}
              <br />
              <span className="text-accent">{t.titleAccent}</span>
            </h2>
            <ol className="sc-caps mt-6 grid gap-6 md:mt-10">
              {chapters.map((c, i) => (
                <li key={t.chapters[i].title} className="sc-cap" style={{ "--n": i } as CSSProperties}>
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                    <Icon icon={c.icon} size={16} /> {t.chapters[i].eyebrow}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold sm:text-3xl">{t.chapters[i].title}</h3>
                  <p className="mt-2 max-w-sm leading-relaxed text-white/70">{t.chapters[i].body}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="order-1 mx-auto h-[440px] w-[208px] sm:h-[500px] sm:w-[237px] md:order-2 md:h-[591px] md:w-[280px]">
            <div className="origin-top scale-[0.743] sm:scale-[0.846] md:scale-100">
              <div className="sc-phone relative w-[280px]">
                <ChatMockup t={t.chat} />
                {chapters.map((c, i) => (
                  <div
                    key={t.chapters[i].chipLabel}
                    aria-hidden
                    className={`sc-chip absolute hidden items-center gap-2.5 whitespace-nowrap rounded-2xl border border-white/10 bg-surface/90 px-3.5 py-2.5 shadow-2xl backdrop-blur md:flex ${c.chip.pos}`}
                    style={{ "--n": i } as CSSProperties}
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent text-ink">
                      <Icon icon={c.chip.icon} size={18} />
                    </span>
                    <span>
                      <span className="block text-[11px] text-muted">{t.chapters[i].chipLabel}</span>
                      <span className="block text-sm font-bold">{t.chapters[i].chipValue}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="hidden lg:order-3 lg:block" />
        </div>
      </div>
    </section>
  );
}
