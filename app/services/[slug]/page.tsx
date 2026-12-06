import type { Metadata } from "next";
import type { StaticImageData } from "next/image";
import { notFound, permanentRedirect } from "next/navigation";
import { CheckList, CtaBand, FaqList, LinkCards, PageHero, Prose, Section, VehicleGrid } from "@/components/landing/blocks";
import { PageShell } from "@/components/landing/page-shell";
import { mumbaiPages } from "@/data/mumbaiPages";
import { serviceRedirects } from "@/data/serviceRedirects";
import { getServiceBySlug, servicesData } from "@/data/servicesData";
import { siteConfig } from "@/data/siteConfig";
import corporateScene from "@/assets/scenes/corporate.webp";
import tripAirport from "@/assets/scenes/trip-airport.webp";
import tripOutstation from "@/assets/scenes/trip-outstation.webp";
import { faqPage, providerRef } from "@/lib/jsonld";
import { canonicalUrl, indexablePage, metaDescription, pageTitle } from "@/lib/seo";

/*
 * Service pages that were NOT merged into a /mumbai page (SEO-25): employee
 * transport, flight tickets and custom trips. The merged ones never reach
 * this file: next.config.ts 308s them to their /mumbai page.
 */

const ownPage = servicesData.filter((s) => !serviceRedirects[s.slug]);

export function generateStaticParams() {
  return ownPage.map((s) => ({ slug: s.slug }));
}

const sceneFor: Record<string, { image: StaticImageData; focus: string }> = {
  "employee-transportation": { image: corporateScene, focus: "40% 50%" },
  "flight-air-ticket-booking": { image: tripAirport, focus: "50% 50%" },
  "other-customized-services": { image: tripOutstation, focus: "55% 50%" },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service || serviceRedirects[service.slug]) return {};

  const path = `/services/${service.slug}`;
  const title = pageTitle(service.title, ["in Mumbai", "Mumbai"]);
  const description = metaDescription(`${service.subtitle} with Taxiyaa, Mumbai.`, [
    "Doorstep pickup across Mumbai.",
    "Open 24/7, call or WhatsApp.",
    "Quote confirmed before you book.",
    "Book 24/7.",
  ]);

  return {
    ...indexablePage(path),
    title,
    description,
    openGraph: { type: "website", locale: "en_IN", url: canonicalUrl(path), title: `${service.title} | Taxiyaa`, description, siteName: siteConfig.legalName },
    twitter: { card: "summary_large_image", title: `${service.title} | Taxiyaa`, description },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();
  // Old alias URLs (/services/flight-booking ...) move to the one real URL.
  if (serviceRedirects[service.slug]) permanentRedirect(serviceRedirects[service.slug]);
  if (slug !== service.slug) permanentRedirect(`/services/${service.slug}`);

  const path = `/services/${service.slug}`;
  const scene = sceneFor[service.slug] ?? { image: tripOutstation, focus: "55% 50%" };
  const faqs = service.faqs.map((f) => ({ q: f.question, a: f.answer }));
  const message = `Hello Taxiyaa, I'd like to know more about ${service.title.toLowerCase()}.`;

  const schema = [
    {
      "@type": "Service",
      "@id": `${canonicalUrl(path)}#service`,
      name: service.title,
      description: service.description,
      url: canonicalUrl(path),
      provider: providerRef,
      areaServed: { "@type": "City", name: "Mumbai" },
    },
    ...(faqs.length > 0 ? [faqPage(faqs)] : []),
  ];

  return (
    <PageShell crumbs={[{ name: "Services", path: "/services" }, { name: service.title, path }]} schema={schema}>
      <PageHero eyebrow={service.badge} title={service.title} lead={service.description} image={scene.image} focus={scene.focus} message={message} />

      <Section id="about" title={service.subtitle}>
        <Prose paragraphs={[service.longDescription]} />
      </Section>

      <Section id="features" eyebrow="What you get" title="Features" backdrop="grid">
        <CheckList items={[...service.keyFeatures, ...service.benefits]} />
      </Section>

      {service.recommendedVehicles.length > 0 && (
        <Section id="vehicles" eyebrow="Vehicles" title="Recommended vehicles">
          <VehicleGrid vehicles={service.recommendedVehicles} />
        </Section>
      )}

      {faqs.length > 0 && (
        <Section id="faq" eyebrow="FAQ" title="Questions, answered" backdrop="grid">
          <FaqList faqs={faqs} />
        </Section>
      )}

      <Section id="related" eyebrow="In Mumbai" title="More ways to travel">
        <LinkCards columns={4} items={mumbaiPages.slice(0, 8).map((p) => ({ href: `/mumbai/${p.slug}`, title: p.name }))} />
      </Section>

      <CtaBand title="Let's plan it." body="Tell us what you need. We reply with a plan and a quote." message={message} />
    </PageShell>
  );
}
