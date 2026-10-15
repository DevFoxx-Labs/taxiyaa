import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service · Taxiyaa",
  description:
    "The terms that govern your use of Taxiyaa: bookings, fares, tolls, passenger conduct, DPDP Act 2023 data protection, warranties, liability, and governing law.",
};

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-[#FFF8F2] text-gray-900 font-sans selection:bg-[#FAB304] selection:text-gray-950">
      <Navbar />

      {/* Hero Header */}
      <section className="relative overflow-hidden pt-28 sm:pt-36">
        <div className="absolute inset-x-0 top-0 -z-10 h-64 bg-gradient-to-b from-amber-50/70 to-[#FFF8F2]" />
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs text-gray-500 font-medium mb-3">
            <Link href="/" className="hover:text-gray-900 transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-semibold">Terms of Service</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-gray-950">
            Terms of Service
          </h1>
          <p className="mt-3 text-sm text-gray-500 font-medium">
            Last updated: 15 October 2026
          </p>
          <p className="mt-6 text-lg leading-relaxed text-gray-600">
            These Terms of Service (&quot;Terms&quot;) govern your access to and use of Taxiyaa, operated by <strong>Taxiyaa Technologies Private Limited</strong>. By booking a ride, registering an account, or accessing our aggregator platform, you agree to these Terms. If you do not agree, please do not use the service.
          </p>
        </div>
      </section>

      {/* Main Content Body */}
      <div className="py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-12 text-base text-gray-600 leading-relaxed">
          {/* 1. The service */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              1. The service
            </h2>
            <p>
              Taxiyaa is an online technology aggregation platform connecting prospective travelers with independent, commercially licensed cab operators, professional chauffeurs, and regional fleet partners (&quot;Driver-Partners&quot;). We facilitate outstation one-way and round-trips, airport transfers, and local hourly rentals across India.
            </p>
            <p>
              Taxiyaa provides automated booking dispatch, upfront fixed fare estimates, route tracking, real-time safety telemetry, and customer care. We operate in compliance with the <strong>Motor Vehicle Aggregator Guidelines, 2020</strong> issued by the Ministry of Road Transport and Highways (MoRTH), Government of India. We may update or refine platform features over time to enhance reliability and passenger safety.
            </p>
          </div>

          {/* 2. Eligibility and your account */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              2. Eligibility and your account
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              <li>
                You must be at least 18 years old and competent to enter into a legally binding contract under the Indian Contract Act, 1872. Under Section 9 of the DPDP Act, 2023, individuals under 18 may only travel under the accompaniment or supervision of a parent or legal guardian.
              </li>
              <li>
                You must provide accurate, truthful, and current booking details, including your valid mobile phone number, passenger name, and precise pickup and destination addresses.
              </li>
              <li>
                You are responsible for safeguarding any booking verification codes (OTPs) and for all bookings initiated through your mobile credentials.
              </li>
              <li>
                Notify us promptly at{" "}
                <a
                  href="mailto:support@taxiyaa.com"
                  className="text-amber-800 underline font-semibold hover:text-amber-900"
                >
                  support@taxiyaa.com
                </a>{" "}
                or +91 63927 67985 of any unauthorized use or security concern.
              </li>
            </ul>
          </div>

          {/* 3. Booking confirmation and vehicle allocation */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              3. Bookings and vehicle allocation
            </h2>
            <p>
              When you submit a trip request, our dispatch system assigns your booking to an authorized Driver-Partner operating a commercial vehicle in the category selected (Hatchback, Sedan, SUV, Innova Crysta, or Tempo Traveller).
            </p>
            <p>
              Driver contact credentials, vehicle registration number, and live pickup tracking are transmitted to you via SMS and WhatsApp ahead of scheduled departure. If the requested vehicle category is unavailable due to sudden operational contingencies, Taxiyaa will dispatch an equivalent or upgraded category vehicle at no additional charge to you.
            </p>
          </div>

          {/* 4. Acceptable use and passenger code of conduct */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              4. Acceptable use and passenger conduct
            </h2>
            <p>You agree to adhere to safe and lawful conduct while booking and traveling with Taxiyaa:</p>
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              <li>
                <strong>No Illegal or Hazardous Carriage:</strong> Consuming alcohol, smoking, or carrying contraband, explosives, or hazardous substances inside commercial cabs is strictly prohibited under Indian transport law.
              </li>
              <li>
                <strong>Seating Capacities:</strong> You must strictly respect manufacturer seating limits (maximum 4 passengers in Hatchback/Sedan, 6–7 passengers in SUV/Innova, and 12–16 passengers in Tempo Traveller).
              </li>
              <li>
                <strong>Respectful Interaction:</strong> Treat Driver-Partners and fellow commuters with courtesy. Abusive language, harassment, or physical intimidation will result in immediate termination of the trip and escalation to law enforcement.
              </li>
              <li>
                <strong>Vehicle Care:</strong> Any damage caused intentionally or through negligence to the vehicle interior or fittings will be charged at actual cleaning, sanitization, or repair costs.
              </li>
              <li>
                <strong>Platform Integrity:</strong> You agree not to reverse engineer, scrape, flood with bots, or abuse our online booking calculators or public forms.
              </li>
            </ul>
          </div>

          {/* 5. Fares, billing, tolls, and cancellation */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              5. Fares, tolls, taxes, and cancellation
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              <li>
                <strong>Transparent Pricing:</strong> Base fares, minimum committed kilometers, and per-kilometer rates are presented clearly before you confirm your booking.
              </li>
              <li>
                <strong>Tolls &amp; State Taxes:</strong> Unless your booking is explicitly marked as &quot;All-Inclusive&quot;, National Highway (NHAI) tolls, state border passenger entry taxes, and airport parking fees are payable as per actual receipts.
              </li>
              <li>
                <strong>Driver Night Allowance:</strong> For journeys operating between 10:00 PM and 6:00 AM, a standard driver night allowance of ₹250–₹350 applies to support commercial driver welfare.
              </li>
              <li>
                <strong>GST Invoicing:</strong> All trips are subject to 5% Goods and Services Tax (GST) under Indian passenger road transport regulations. Downloadable GST-compliant tax invoices are available for every completed trip.
              </li>
              <li>
                <strong>Cancellations:</strong> You may cancel your booking anytime. We offer 100% free cancellation windows up to 6 hours before outstation departures. Please review our full{" "}
                <Link
                  href="/refund"
                  className="text-amber-800 underline font-semibold hover:text-amber-900"
                >
                  Refund &amp; Cancellation Policy
                </Link>{" "}
                for complete fee schedules and timelines.
              </li>
            </ul>
          </div>

          {/* 6. Your data and content */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              6. Your data and trip telemetry
            </h2>
            <p>
              You retain all rights to the personal information you share with Taxiyaa. You grant us a limited, non-exclusive license to process your pickup coordinates, telephone number, and ride route solely to execute the trip, navigate the cab, ensure passenger safety, and issue payment invoices. We handle personal data strictly in accordance with our{" "}
              <Link
                href="/privacy"
                className="text-amber-800 underline font-semibold hover:text-amber-900"
              >
                Privacy Notice
              </Link>
              .
            </p>
          </div>

          {/* 6A. Data protection (DPDP Act, 2023) */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              6A. Data protection (DPDP Act, 2023)
            </h2>
            <p>
              Both you and Taxiyaa have specific obligations under India’s <strong>Digital Personal Data Protection Act, 2023 (the &quot;DPDP Act&quot;)</strong>, and they represent distinct legal roles:
            </p>
            <ul className="list-disc pl-6 space-y-3 text-gray-600">
              <li>
                <strong>For your own account and passenger travel data</strong> — your name, phone number, pickup/drop coordinates, and transaction logs — Taxiyaa is the <strong>Data Fiduciary</strong>. We handle this data in strict adherence to our{" "}
                <Link
                  href="/privacy"
                  className="text-amber-800 underline font-semibold hover:text-amber-900"
                >
                  Privacy Notice
                </Link>
                , which sets out your statutory rights of access, correction, erasure, nomination, and consent withdrawal.
              </li>
              <li>
                <strong>For personal data you enter about third-party passengers</strong> — such as when you book a cab for a family member, colleague, or client — <strong>you</strong> act as the Data Fiduciary and Taxiyaa acts as your <strong>Data Processor</strong>. We process that data solely to fulfill your ride instructions and do not use it for our own marketing or profiling.
              </li>
              <li>
                <strong>Your responsibilities as Data Fiduciary:</strong> You confirm that you have a lawful basis and necessary authorization to provide the personal information of any co-passenger or third party for whom you book a ride.
              </li>
              <li>
                <strong>Protection of Children (Section 9 DPDP Act):</strong> Taxiyaa does not track, profile, or direct targeted behavioral marketing to children. Rides for unaccompanied minors are not permitted on the platform.
              </li>
              <li>
                <strong>Security and Breaches:</strong> We apply AES-256 telemetry encryption and restricted staff access. If an incident affects data you control, we will notify you without undue delay and assist you in meeting any notification duties to the Data Protection Board of India (DPBI).
              </li>
              <li>
                <strong>Telemetry Deletion:</strong> In-ride GPS breadcrumbs and routing logs are retained only as long as required for dispute resolution and statutory compliance under MoRTH guidelines, after which they are permanently expunged.
              </li>
              <li>
                <strong>Data Processors:</strong> The technical infrastructure and communication providers we engage (including cloud hosting, payment gateways, and SMS/WhatsApp operators) are itemized in Section 5 of our Privacy Notice.
              </li>
            </ul>
          </div>

          {/* 7. Feedback */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              7. Feedback and ratings
            </h2>
            <p>
              If you submit trip ratings, reviews, driver feedback, or suggestions, you grant us a perpetual, royalty-free license to use that feedback to improve service quality, train driver-partners, and display aggregated verified reviews on Taxiyaa without financial compensation.
            </p>
          </div>

          {/* 8. Intellectual property */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              8. Intellectual property
            </h2>
            <p>
              The Taxiyaa platform, mascot character designs, brand trademarks, logos, booking algorithms, and website code are owned exclusively by Taxiyaa Technologies Private Limited and protected by applicable copyright and trademark laws. These Terms do not grant you any right to copy, reproduce, or reuse our trademarks or creative assets without prior written consent.
            </p>
          </div>

          {/* 9. Third-party services */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              9. Third-party services
            </h2>
            <p>
              The service relies on trusted third-party technologies including Google Maps Platform for distance routing, Razorpay for payment processing, and SMS/WhatsApp telecom partners. The complete list and data shared are detailed in Section 5 of our{" "}
              <Link
                href="/privacy"
                className="text-amber-800 underline font-semibold hover:text-amber-900"
              >
                Privacy Notice
              </Link>
              . Your interactions with those services may also be subject to their respective terms.
            </p>
          </div>

          {/* 10. Disclaimers */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              10. Disclaimers
            </h2>
            <p>
              The platform is provided on an &quot;as is&quot; and &quot;as available&quot; basis. While Taxiyaa exercises high diligence in verifying commercial driving licenses, vehicle commercial permits, and motor insurance coverage of all onboarded Driver-Partners, we do not warrant that internet-based dispatch will be uninterrupted or 100% error-free in all geographic locations.
            </p>
          </div>

          {/* 11. Limitation of liability */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              11. Limitation of liability
            </h2>
            <p>
              To the maximum extent permitted by applicable Indian law, Taxiyaa and its operators shall not be liable for any indirect, incidental, special, or consequential damages, or loss of profits or opportunities arising from travel delays or platform usage.
            </p>
            <p>
              Our total aggregate liability for any claim arising out of or related to a trip is strictly limited to the total fare amount paid by you for that specific booking. Nothing in these Terms limits or excludes liability that cannot be legally excluded under the Consumer Protection Act, 2019 or the Motor Vehicle Aggregator Guidelines, 2020.
            </p>
          </div>

          {/* 12. Indemnification */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              12. Indemnification
            </h2>
            <p>
              You agree to indemnify and hold harmless Taxiyaa, its directors, employees, and Driver-Partners from any claims, damages, liabilities, or expenses (including reasonable legal fees) resulting from your violation of these Terms, unlawful carriage of prohibited substances, or violation of any third-party rights.
            </p>
          </div>

          {/* 13. Suspension and termination */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              13. Suspension and termination
            </h2>
            <p>
              You may stop using Taxiyaa at any time. We reserve the right to suspend or block access to the booking platform if you breach these Terms, harass or threaten Driver-Partners, commit payment fraud, or engage in repeated no-shows after requesting commercial vehicle dispatch.
            </p>
          </div>

          {/* 14. Force majeure */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              14. Force majeure
            </h2>
            <p>
              Taxiyaa and its Driver-Partners are not liable for trip delays or cancellations resulting from events beyond reasonable human control, including extreme weather events (floods, severe fog, landslides), highway blockades, civil protests, sudden border curfews, or unforeseen vehicular mechanical breakdowns. In cases of highway breakdown, Taxiyaa will make prompt, best-effort arrangements to dispatch a replacement vehicle.
            </p>
          </div>

          {/* 15. Changes to these Terms */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              15. Changes to these Terms
            </h2>
            <p>
              We may revise these Terms periodically. When material updates occur, we will update the &quot;Last updated&quot; date above. Continued use of the platform after changes indicates your acceptance of the updated Terms.
            </p>
          </div>

          {/* 16. General */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              16. General
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              <li>
                <strong>Assignment:</strong> You may not transfer or assign these Terms without our prior consent.
              </li>
              <li>
                <strong>Severability:</strong> If any provision is deemed invalid or unenforceable, the remaining provisions continue in full force.
              </li>
              <li>
                <strong>No Waiver:</strong> Failure to enforce any provision does not constitute a waiver of that or any other provision.
              </li>
              <li>
                <strong>Entire Agreement:</strong> These Terms, together with our{" "}
                <Link
                  href="/privacy"
                  className="text-amber-800 underline font-semibold hover:text-amber-900"
                >
                  Privacy Notice
                </Link>
                ,{" "}
                <Link
                  href="/cookies"
                  className="text-amber-800 underline font-semibold hover:text-amber-900"
                >
                  Cookie Policy
                </Link>
                , and{" "}
                <Link
                  href="/refund"
                  className="text-amber-800 underline font-semibold hover:text-amber-900"
                >
                  Refund Policy
                </Link>
                , constitute the entire agreement between you and Taxiyaa.
              </li>
            </ul>
          </div>

          {/* 17. Governing law and disputes */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              17. Governing law and disputes
            </h2>
            <p>
              These Terms are governed by and construed in accordance with the laws of <strong>India</strong>. Subject to any statutory rights available to you under consumer protection statutes, any disputes arising under these Terms shall be subject to the exclusive jurisdiction of the competent courts in <strong>New Delhi, India</strong>. We encourage you to contact us first so we can resolve any issue amicably.
            </p>
          </div>

          {/* 18. Contact and Grievance Officer */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              18. Contact and Grievance Redressal
            </h2>
            <p>
              Questions regarding these Terms of Service or contract compliance? Reach our Legal &amp; Grievance Cell:
            </p>
            <div className="p-6 rounded-2xl bg-white border border-gray-200 space-y-2 text-sm text-gray-700">
              <p>
                <strong>Grievance Officer:</strong> Mr. Karunendu Mishra
              </p>
              <p>
                <strong>Company:</strong> Taxiyaa Technologies Private Limited
              </p>
              <p>
                <strong>Email:</strong>{" "}
                <a
                  href="mailto:legal@taxiyaa.com"
                  className="text-amber-800 underline font-semibold hover:text-amber-900"
                >
                  legal@taxiyaa.com
                </a>{" "}
                /{" "}
                <a
                  href="mailto:grievance@taxiyaa.com"
                  className="text-amber-800 underline font-semibold hover:text-amber-900"
                >
                  grievance@taxiyaa.com
                </a>
              </p>
              <p>
                <strong>Address:</strong> Shop No. 8, E-Wing, Kaveri, Mahima Society Bangur Nagar Goregaon (w).
              </p>
              <p>
                <strong>Helpline:</strong> +91 63927 67985 / +91 88085 27577
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
