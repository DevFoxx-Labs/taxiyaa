import type { Metadata } from "next";
import { CheckList, CtaBand, LinkCards, PageHero, Prose, Section } from "@/components/landing/blocks";
import { PageShell } from "@/components/landing/page-shell";
import { mumbaiPages } from "@/data/mumbaiPages";
import { siteConfig } from "@/data/siteConfig";
import heroImage from "@/assets/scenes/safety.webp";
import { providerRef } from "@/lib/jsonld";
import { canonicalUrl, indexablePage } from "@/lib/seo";
import { getSettings } from "@/lib/settings/service";

/*
 * About page. Only owner-confirmed facts: a Mumbai company with its own
 * white fleet, based in Goregaon West, open 24/7. No founding year, team
 * size, trip counts or client names until the owner supplies them
 * (docs/owner-todo.md 2026-12-01).
 */

const path = "/about";
const description =
  "About Taxiyaa: a Mumbai cab and car rental company with its own fleet, based in Goregaon West and open 24/7 for local, airport and outstation trips.";

export const metadata: Metadata = {
  ...indexablePage(path),
  title: "About Taxiyaa, Cabs in Mumbai",
  description,
  openGraph: { type: "website", locale: "en_IN", url: canonicalUrl(path), title: "About Taxiyaa", description, siteName: siteConfig.legalName },
};

export default async function AboutPage() {
  const contact = await getSettings("contact");
  const schema = [{ "@type": "AboutPage", "@id": `${canonicalUrl(path)}#webpage`, url: canonicalUrl(path), name: "About Taxiyaa", about: providerRef }];

  return (
    <PageShell crumbs={[{ name: "About", path }]} schema={schema}>
      <PageHero
        eyebrow="About Taxiyaa"
        title="A Mumbai cab company with its own fleet."
        lead="Taxiyaa is a travel company from Goregaon West, Mumbai. We run our own white cars, tempo travellers and buses, and we are open around the clock."
        image={heroImage}
        focus="70% 50%"
        message="Hello Taxiyaa, I'd like to know more about you."
      />

      <Section id="story" eyebrow="Who we are" title="Why Taxiyaa exists">
        <Prose
          paragraphs={[
            "Booking a car in Mumbai often means one of two things: an app that changes its price at the worst moment, or a phone number that stops answering after 10 pm. Taxiyaa is built to be the opposite, a local company you can message at any hour and get a straight answer from.",
            "We keep our own fleet, so the car that arrives is one we know and maintain. We quote the fare before you travel. And the same small team looks after your trip from the first WhatsApp message to the drop.",
          ]}
        />
      </Section>

      <Section id="promise" eyebrow="How we work" title="What you can expect" backdrop="grid">
        <CheckList
          columns={2}
          items={[
            "Open 24 hours, 7 days a week",
            "Our own cars, maintained by us",
            "A fare you agree before the trip",
            "Driver name, number and car plate before pickup",
            "Your details used only for your trip",
            "One team from booking to drop",
          ]}
        />
      </Section>

      <Section id="what" eyebrow="What we do" title="Our services">
        <LinkCards columns={4} items={mumbaiPages.map((p) => ({ href: `/mumbai/${p.slug}`, title: p.name }))} />
      </Section>

      <Section id="where" eyebrow="Where we are" title="Based in Goregaon West">
        <address className="max-w-xl not-italic leading-relaxed text-white/80">
          <strong className="block text-white">{siteConfig.legalName}</strong>
          {contact.address.streetAddress}, {contact.address.locality}, {contact.address.region} {contact.address.postalCode}
        </address>
      </Section>

      <CtaBand title="Let's plan your trip." body="Tell us where and when. We reply with the fare and the car." message="Hello Taxiyaa, I'd like to book a cab." />
    </PageShell>
  );
}
