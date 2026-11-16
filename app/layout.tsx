import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/data/siteConfig";
import { BRAND_SUFFIX } from "@/lib/seo";
import "./globals.css";

const siteUrl = siteConfig.url;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "24/7 Cabs & Outstation Taxi in Mumbai | Taxiyaa",
    template: `%s${BRAND_SUFFIX}`,
  },
  description:
    "Book 24/7 cabs in Goregaon West & across Mumbai: CSMIA airport transfers, outstation taxis to Pune, Shirdi & Goa, Tempo Travellers. Fixed fares, zero surge.",
  applicationName: siteConfig.legalName,
  authors: [{ name: siteConfig.legalName, url: siteUrl }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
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
    title: "24/7 Cabs & Outstation Taxi in Mumbai | Taxiyaa",
    description:
      "CSMIA airport transfers, outstation cabs to Pune, Shirdi & Goa, Force Urbania and Tempo Travellers. Fixed fares with zero surge pricing.",
  },
};

export const viewport: Viewport = {
  themeColor: siteConfig.theme.background,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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
        logo: `${siteUrl}${siteConfig.logo.light}`,
        image: `${siteUrl}${siteConfig.logo.light}`,
        description:
          "Taxiyaa provides 24/7 car rentals, outstation taxis to Pune, Lonavala, Nashik & Goa, CSMIA airport transfers, Force Urbania and luxury Tempo Travellers in Goregaon West & Mumbai.",
        telephone: [siteConfig.phones.primary.e164, siteConfig.phones.secondary.e164],
        email: siteConfig.email,
        priceRange: siteConfig.priceRange,
        paymentAccepted: [...siteConfig.paymentAccepted],
        currenciesAccepted: siteConfig.currency,
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.address.streetAddress,
          addressLocality: siteConfig.address.locality,
          addressRegion: siteConfig.address.region,
          postalCode: siteConfig.address.postalCode,
          addressCountry: siteConfig.address.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: siteConfig.geo.latitude,
          longitude: siteConfig.geo.longitude,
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
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: siteConfig.phones.primary.e164,
            contactType: siteConfig.phones.primary.role,
            availableLanguage: [...siteConfig.languages],
            areaServed: "IN",
          },
          {
            "@type": "ContactPoint",
            telephone: siteConfig.phones.secondary.e164,
            contactType: siteConfig.phones.secondary.role,
            availableLanguage: [...siteConfig.languages],
            areaServed: "IN",
          },
        ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col bg-[#0b0c10] text-slate-100 selection:bg-[#FAB304] selection:text-[#0b0c10]">
        {children}
      </body>
    </html>
  );
}
