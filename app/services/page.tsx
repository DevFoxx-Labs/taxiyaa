import type { Metadata } from "next";
import { CtaBand, LinkCards, PageHero, Section } from "@/components/landing/blocks";
import { PageShell } from "@/components/landing/page-shell";
import { mumbaiPages } from "@/data/mumbaiPages";
import { serviceHref } from "@/data/serviceRedirects";
import { servicesData } from "@/data/servicesData";
import { siteConfig } from "@/data/siteConfig";
import heroImage from "@/assets/scenes/fleet-suv.webp";
import { canonicalUrl, indexablePage } from "@/lib/seo";

const path = "/services";
const description =
  "All Taxiyaa services in Mumbai: car rental, airport transfers, tempo travellers, Force Urbania, luxury cars, buses, weddings, corporate travel and pilgrimages.";

export const metadata: Metadata = {
  ...indexablePage(path),
  title: "Cab, Car Rental & Bus Services in Mumbai",
  description,
  openGraph: { type: "website", locale: "en_IN", url: canonicalUrl(path), title: "Taxiyaa Services in Mumbai", description, siteName: siteConfig.legalName },
};

export default function ServicesIndexPage() {
  const schema = [
    {
      "@type": "ItemList",
      name: "Taxiyaa services",
      itemListElement: servicesData.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, url: canonicalUrl(serviceHref(s.slug)) })),
    },
  ];

  return (
    <PageShell crumbs={[{ name: "Services", path }]} schema={schema}>
      <PageHero
        eyebrow="Our services"
        title="One company for every trip."
        lead="From a sedan to the airport to a fleet of buses for a wedding. Pick a service to see the vehicles, the published rates and the answers to common questions."
        image={heroImage}
        message="Hello Taxiyaa, I'd like to know more about your services."
        facts={["Open 24/7", "4 to 52 seats", "Mumbai & beyond"]}
      />
      <Section id="all" title="All services">
        <LinkCards columns={3} items={servicesData.map((s) => ({ href: serviceHref(s.slug), meta: s.badge, title: s.title, body: s.description }))} />
      </Section>
      <Section id="mumbai" eyebrow="In Mumbai" title="Find it by what you need" backdrop="grid">
        <LinkCards columns={4} items={mumbaiPages.map((p) => ({ href: `/mumbai/${p.slug}`, title: p.name }))} />
      </Section>
      <CtaBand title="Not sure which one?" body="Tell us the trip and the group size. We suggest the right vehicle." message="Hello Taxiyaa, I'd like help choosing a vehicle." />
    </PageShell>
  );
}
