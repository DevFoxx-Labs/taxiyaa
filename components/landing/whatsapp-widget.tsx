import { ArrowRight01Icon, Cancel01Icon, WhatsappIcon } from "@hugeicons/core-free-icons";
import { ui, type Locale } from "@/lib/i18n";
import { whatsappHref } from "@/lib/settings/links";
import type { ContactSettings } from "@/lib/settings/schema";
import { Icon } from "./icon";

const PANEL_ID = "wa-widget";

/**
 * Tablet and desktop: a floating "Chat on WhatsApp" button that opens a small
 * chat card with trip choices. Each choice is a plain wa.me link with the
 * message filled in. Phones already have WhatsApp in the bottom action bar.
 *
 * Server component with no client JavaScript: open, close, Esc and
 * click-outside come from the native `popover` attribute. No WhatsApp
 * script or embed loads, so nothing reaches Meta until the visitor taps a
 * choice and then presses send in WhatsApp. The number is the first
 * admin-managed WhatsApp entry. With none set, the widget does not render.
 */
export function WhatsAppWidget({ contact, locale = "en" }: { contact: ContactSettings; locale?: Locale }) {
  const wa = contact.whatsapp[0];
  if (!wa) return null;
  const t = ui[locale].wa;

  return (
    <div className="hidden md:block">
      <button
        type="button"
        popoverTarget={PANEL_ID}
        className="fixed bottom-6 right-6 z-40 inline-flex h-12 cursor-pointer items-center gap-2 rounded-xl bg-[#25D366] px-4 text-sm font-semibold text-ink shadow-[0_10px_30px_-8px_rgba(37,211,102,0.55)] transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <Icon icon={WhatsappIcon} size={20} />
        {t.launcher}
      </button>

      <div
        id={PANEL_ID}
        popover="auto"
        aria-label={t.launcher}
        className="wa-pop fixed inset-auto bottom-22 right-6 m-0 w-[340px] overflow-hidden rounded-2xl border border-line-strong bg-surface p-0 text-white shadow-2xl"
      >
        <div className="flex items-center gap-3 bg-[#25D366] px-4 py-3 text-ink">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink/10">
            <Icon icon={WhatsappIcon} size={22} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold">Taxiyaa</p>
            <p className="text-xs text-ink/75">{ui[locale].open247}</p>
          </div>
          <button
            type="button"
            popoverTarget={PANEL_ID}
            popoverTargetAction="hide"
            aria-label={t.close}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg transition hover:bg-ink/10"
          >
            <Icon icon={Cancel01Icon} size={18} />
          </button>
        </div>

        <div className="space-y-3 p-4">
          <p className="w-fit max-w-[85%] rounded-xl rounded-tl-sm bg-card px-3.5 py-2.5 text-sm">{t.greeting}</p>
          <ul className="space-y-2">
            {t.options.map((o) => (
              <li key={o.label}>
                <a
                  href={whatsappHref(wa.e164, o.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-11 items-center justify-between rounded-xl border border-line-strong px-3.5 text-sm text-white/90 transition hover:border-[#25D366] hover:text-white"
                >
                  {o.label}
                  <Icon icon={ArrowRight01Icon} size={16} className="text-[#25D366] transition group-hover:translate-x-0.5" />
                </a>
              </li>
            ))}
          </ul>
          <p className="text-xs leading-relaxed text-muted">{t.hint}</p>
        </div>
      </div>
    </div>
  );
}
