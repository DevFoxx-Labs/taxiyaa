import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { breadcrumbList, JsonLd, type Crumb } from "@/lib/jsonld";
import { landingFontVariables } from "@/lib/fonts";
import { ui, type Locale } from "@/lib/i18n";
import { getSettings } from "@/lib/settings/service";
import { MobileActionBar, SiteFooter, SiteHeader } from "./chrome";
import { Icon } from "./icon";
import { WhatsAppWidget } from "./whatsapp-widget";

/** Where "Book a cab" goes on pages without the booking widget. */
export const QUOTE_HREF = "/get-a-quote";

type PageShellProps = {
  /** Trail after Home. The last crumb is the current page. */
  crumbs: Crumb[];
  /** Extra JSON-LD nodes for this page (Service, FAQPage, ItemList...). */
  schema?: object[];
  /** `#book` on a page that renders the booking widget. */
  bookHref?: string;
  locale?: Locale;
  /** The same page in the other language, for the header switch. */
  altHref?: string;
  children: ReactNode;
};

/**
 * The frame every content page shares with the home page: the same header,
 * footer, mobile action bar, fonts and theme ("Night Route"), plus a visible
 * breadcrumb trail that matches the BreadcrumbList markup.
 *
 * `lang` is set on this wrapper. The root <html> stays `en` because the root
 * layout cannot know the path without turning every page dynamic. The
 * wrapper covers all visible text, and Google reads the language from the
 * content and hreflang.
 */
export async function PageShell({ crumbs, schema = [], bookHref = QUOTE_HREF, locale = "en", altHref, children }: PageShellProps) {
  const [contact, branding] = await Promise.all([getSettings("contact"), getSettings("branding")]);
  const t = ui[locale];
  const homeHref = locale === "hi" ? "/hi" : "/";

  return (
    <div lang={locale} className={`night-route ${landingFontVariables} min-h-screen pb-16 md:pb-0`}>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [breadcrumbList(crumbs, t.home, homeHref), ...schema] }} />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-3 focus:py-2 focus:text-ink">
        {t.skip}
      </a>
      <SiteHeader contact={contact} branding={branding} bookHref={bookHref} locale={locale} altHref={altHref} />

      <nav aria-label={t.breadcrumb} className="mx-auto max-w-6xl px-5 pt-5">
        <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-muted">
          <li>
            <Link href={homeHref} className="hover:text-white">
              {t.home}
            </Link>
          </li>
          {crumbs.map((c, i) => (
            <li key={c.path} className="flex items-center gap-1.5">
              <Icon icon={ArrowRight01Icon} size={12} />
              {i === crumbs.length - 1 ? (
                <span aria-current="page" className="text-white/80">
                  {c.name}
                </span>
              ) : (
                <Link href={c.path} className="hover:text-white">
                  {c.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>

      <main id="main">{children}</main>

      <SiteFooter contact={contact} branding={branding} locale={locale} />
      <MobileActionBar contact={contact} bookHref={bookHref} locale={locale} />
      <WhatsAppWidget contact={contact} locale={locale} />
    </div>
  );
}
