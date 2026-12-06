import type { Metadata } from "next";
import { BookingWidget } from "@/components/landing/booking-widget";
import { CheckList, Section } from "@/components/landing/blocks";
import { homeCopy } from "@/components/landing/home-copy";
import { PageShell } from "@/components/landing/page-shell";
import { Eyebrow } from "@/components/landing/scene";
import { siteConfig } from "@/data/siteConfig";
import { canonicalUrl, indexablePage } from "@/lib/seo";
import { getSettings } from "@/lib/settings/service";

/*
 * Quote request. The form is the home page's booking widget: it runs in the
 * browser only and opens WhatsApp with the trip text, so no personal data
 * reaches this server (same threat model as the 2026-12-01 landing entry).
 */

const path = "/get-a-quote";
const description =
  "Get a cab fare from Taxiyaa in minutes: outstation, airport, local hire or group trips from Mumbai. Fill in the trip and we reply on WhatsApp with the fare.";

export const metadata: Metadata = {
  ...indexablePage(path),
  title: "Get a Cab Fare Quote in Mumbai",
  description,
  openGraph: { type: "website", locale: "en_IN", url: canonicalUrl(path), title: "Get a quote | Taxiyaa", description, siteName: siteConfig.legalName },
};

const steps = [
  { t: "Send the trip", d: "Pickup, drop, date, time and how many people." },
  { t: "Get the fare", d: "We reply with the fare, the car and what is included." },
  { t: "Confirm", d: "Agree, and you get the driver's details before pickup." },
];

export default async function QuotePage() {
  const contact = await getSettings("contact");
  const phone = contact.phones[0] ?? null;
  const wa = contact.whatsapp[0] ?? null;

  return (
    <PageShell crumbs={[{ name: "Get a quote", path }]} bookHref="#book">
      <section aria-labelledby="page-title" className="mx-auto grid max-w-6xl gap-10 px-5 py-10 md:grid-cols-[1fr_minmax(0,460px)] md:py-16">
        <div>
          <Eyebrow>Get a quote</Eyebrow>
          <h1 id="page-title" className="font-wide mt-3 text-4xl font-black uppercase leading-[1.02] tracking-tight sm:text-5xl">
            Your fare, in one message.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">
            Fill in the trip. The form opens WhatsApp with your details filled in, you press send, and we reply with the fare and the car.
          </p>
          <div className="mt-8">
            <CheckList columns={1} items={["Outstation, airport, local hire or groups", "Fare confirmed before you book", "Open 24 hours, 7 days"]} />
          </div>
        </div>
        <div id="book" className="scroll-mt-24 rounded-3xl border border-white/10 bg-card/90 shadow-[0_40px_80px_-20px_rgb(0_0_0/0.85)]">
          <BookingWidget whatsappE164={wa?.e164 ?? null} phone={phone} vehicleOptions={homeCopy.en.vehicleOptions} t={homeCopy.en.booking} />
        </div>
      </section>
      <Section id="next" eyebrow="What happens next" title="Three steps">
        <ol className="grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.t} className="rounded-2xl border border-line bg-card p-5">
              <span className="font-wide flex h-10 w-10 items-center justify-center rounded-full bg-accent font-black text-ink">{i + 1}</span>
              <h3 className="mt-4 text-lg font-bold">{s.t}</h3>
              <p className="mt-1 text-white/70">{s.d}</p>
            </li>
          ))}
        </ol>
      </Section>
    </PageShell>
  );
}
