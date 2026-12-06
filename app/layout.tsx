import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/data/siteConfig";
import { JsonLd } from "@/lib/jsonld";
import { BRAND_SUFFIX } from "@/lib/seo";
import { getSettings } from "@/lib/settings/service";
import "./globals.css";

const siteUrl = siteConfig.url;

/**
 * ISR for the whole public tree.
 *
 * The contact details and branding below are read from `platform_settings`,
 * which would otherwise make every page dynamic and cost the LCP budget.
 * Instead the HTML is cached and the settings Server Action calls
 * `revalidatePath("/", "layout")`, so a save in the admin panel takes effect
 * at once and nothing is rendered per request. The admin segment opts back out
 * with `dynamic = "force-dynamic"`.
 */
export const revalidate = 3600;

/**
 * Icons and `theme-color` follow the branding set in the admin panel, so the
 * owner can change the favicon without a deploy.
 */
export async function generateMetadata(): Promise<Metadata> {
  const branding = await getSettings("branding");

  return {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Taxiyaa: 24/7 Cab Service in Mumbai & Outstation Taxi",
    template: `%s${BRAND_SUFFIX}`,
  },
  // 150-160 characters, so Google shows it whole (SEO-16).
  description:
    "Taxiyaa is a 24/7 cab service in Mumbai: airport taxis, outstation cabs to Pune, Shirdi and Goa, tempo travellers and buses. Book on WhatsApp or call.",
  applicationName: siteConfig.legalName,
  authors: [{ name: siteConfig.legalName, url: siteUrl }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  icons: {
    icon: [
      { url: branding.favicon, sizes: "32x32" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: branding.appleTouchIcon, sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  verification: {
    google: siteConfig.verification.google,
  },
  // Canonical and robots are set per page (see lib/seo.ts > indexablePage) so
  // that 404 and error responses do not inherit "index, follow" (SEO-14).
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: siteConfig.legalName,
    // og:image comes from app/opengraph-image.tsx and the colocated OG images
    // on the route/service segments, so declared and real dimensions always
    // match (SEO-03).
  },
  twitter: {
    card: "summary_large_image",
    title: "Taxiyaa: 24/7 Cab Service in Mumbai & Outstation Taxi",
    description:
      "CSMIA airport transfers, outstation cabs to Pune, Shirdi & Goa, Force Urbania and Tempo Travellers. Fixed fares with zero surge pricing.",
  },
  };
}

/**
 * `viewport` cannot be async, so the browser chrome colour stays on the
 * build-time brand constant. It is a cosmetic tint, and `generateViewport`
 * would force the whole tree out of the static cache for it.
 */
export const viewport: Viewport = {
  themeColor: siteConfig.theme.background,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Contact details for the structured data come from the admin panel so the
  // markup Google reads can never drift from what the page displays.
  const [contact, branding] = await Promise.all([
    getSettings("contact"),
    getSettings("branding"),
  ]);

  // Organisation + WebSite JSON-LD.
  //
  // Deliberately no aggregateRating here: self-serving review markup on your own
  // LocalBusiness/Organization node is disallowed by Google's structured-data
  // policy (SEO-01). Ratings may be shown as plain UI text once the owner
  // confirms the real Google Business Profile figures.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["TaxiService", "TravelAgency", "AutoRental", "LocalBusiness"],
        "@id": `${siteUrl}/#organization`,
        name: siteConfig.name,
        alternateName: [...siteConfig.alternateNames],
        url: siteUrl,
        ...(siteConfig.sameAs.length > 0 ? { sameAs: [...siteConfig.sameAs] } : {}),
        logo: `${siteUrl}${branding.logoLight}`,
        image: `${siteUrl}${branding.logoLight}`,
        description:
          "Taxiyaa provides 24/7 car rentals, outstation taxis to Pune, Lonavala, Nashik & Goa, CSMIA airport transfers, Force Urbania and luxury Tempo Travellers in Goregaon West & Mumbai.",
        telephone: contact.phones.map((phone) => phone.e164),
        email: contact.supportEmail,
        priceRange: siteConfig.priceRange,
        paymentAccepted: [...siteConfig.paymentAccepted],
        currenciesAccepted: siteConfig.currency,
        address: {
          "@type": "PostalAddress",
          streetAddress: contact.address.streetAddress,
          addressLocality: contact.address.locality,
          addressRegion: contact.address.region,
          postalCode: contact.address.postalCode,
          addressCountry: contact.address.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: contact.address.latitude,
          longitude: contact.address.longitude,
        },
        areaServed: siteConfig.areaServed.map((area) => ({
          "@type": area.type,
          name: area.name,
        })),
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "00:00",
          closes: "23:59",
        },
        contactPoint: contact.phones.map((phone) => ({
          "@type": "ContactPoint",
          telephone: phone.e164,
          contactType: phone.role,
          availableLanguage: [...siteConfig.languages],
          areaServed: "IN",
        })),
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: siteConfig.name,
        publisher: { "@id": `${siteUrl}/#organization` },
      },
    ],
  };

  return (
    <html lang="en" className="scroll-smooth dark">
      <head>
        <JsonLd data={jsonLd} />
      </head>
      <body className="antialiased min-h-screen flex flex-col bg-[#0b0c10] text-slate-100 selection:bg-[#FAB304] selection:text-[#0b0c10]">
        {children}
      </body>
    </html>
  );
}
