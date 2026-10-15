import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ShieldCheck, Mail, Phone, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Notice · Taxiyaa",
  description:
    "In plain language: what personal data Taxiyaa collects, why, how long we keep it, which third parties it reaches, and how to exercise your rights under India's DPDP Act, 2023.",
};

export default function PrivacyPolicyPage() {
  const collectionTable = [
    {
      item: "Mobile phone number and name",
      why: "To confirm your booking, connect you with your assigned driver-partner, send ride OTPs, and issue receipts.",
      where: "Website & app",
    },
    {
      item: "Pickup address, drop address, and route coordinates",
      why: "To calculate accurate fixed fares, navigate the driver to your doorstep, and monitor real-time in-transit progress.",
      where: "Website & app",
    },
    {
      item: "Real-time in-ride GPS telemetry",
      why: "To ensure passenger and driver safety during the trip, detect route deviations, and relay coordinates in case of SOS emergency.",
      where: "Driver app & vehicle GPS",
    },
    {
      item: "Payment transaction status (amount, UPI ref, booking ID)",
      why: "To confirm advance trip deposits, process refunds, issue GST tax invoices, and meet statutory accounting duties.",
      where: "App & checkout",
    },
    {
      item: "Emergency contact or nominee details (optional)",
      why: "To allow instant one-tap trip sharing with family members and fulfill nomination rights under Section 14 of the DPDP Act.",
      where: "App profile",
    },
    {
      item: "Support communications (WhatsApp messages, call recordings)",
      why: "To resolve fare disputes, locate lost items left in cabs, investigate safety incidents, and train support agents.",
      where: "Support desk",
    },
    {
      item: "IP address and device information",
      why: "To rate-limit public booking forms against automated spam, detect fraudulent card transactions, and diagnose errors.",
      where: "Website & app",
    },
    {
      item: "Anonymous usage statistics (only if you opt in)",
      why: "To count visits and see which route guides are helpful so we can improve the platform. Off by default until you accept.",
      where: "Website",
    },
  ];

  const thirdPartiesTable = [
    {
      who: "Vercel / Cloud Infrastructure",
      what: "Hosting and edge content delivery for the Taxiyaa website and booking console.",
      sees: "Request metadata: IP address, browser type, and pages requested.",
    },
    {
      who: "Razorpay / UPI Payment Aggregators",
      what: "Processing advance booking payments and refunds in Indian Rupees. PCI-DSS Level 1 compliant.",
      sees: "Your name, phone, email, and the payment credentials you enter directly on their secure checkout — which never pass through our servers.",
    },
    {
      who: "Google Maps Platform",
      what: "Geocoding addresses, calculating highway driving distance, and live route navigation.",
      sees: "Pickup and destination coordinates. Does not receive your personal profile or passenger identity.",
    },
    {
      who: "SMS & WhatsApp Business Gateways",
      what: "Delivering booking confirmations, driver contact cards, vehicle number plates, and login OTPs.",
      sees: "Your mobile number and the text content of the booking notification.",
    },
    {
      who: "Assigned Driver-Partner & Cab Vendor",
      what: "Executing your trip and picking you up at the scheduled time.",
      sees: "Your first name, pickup location, drop city, and masked contact number during active dispatch.",
    },
    {
      who: "Google Analytics 4 (Opt-in only)",
      what: "Anonymous site traffic measurement, with IP anonymization enabled and ad-personalization signals permanently off.",
      sees: "Page views and an analytics identifier, only if you explicitly choose Accept in our Cookie Banner.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#FFF8F2] text-gray-900 font-sans selection:bg-[#FAB304] selection:text-gray-950">
      <Navbar />

      {/* Hero Header */}
      <section className="relative overflow-hidden pt-28 sm:pt-36">
        <div className="absolute inset-x-0 top-0 -z-10 h-64 bg-gradient-to-b from-amber-50/70 to-[#FFF8F2]" />
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs text-gray-500 font-medium mb-3">
            <Link href="/" className="hover:text-gray-900 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-900 font-semibold">Privacy Notice</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-gray-950">
            Privacy Notice
          </h1>
          <p className="mt-3 text-sm text-gray-500 font-medium">
            Last updated: 15 October 2026
          </p>
          <p className="mt-6 text-lg leading-relaxed text-gray-600">
            This notice explains, in plain language, what personal data Taxiyaa collects about you, why we need it, how long we keep it, who else sees it, and what you can ask us to do about it. It is written to meet the notice requirements of India’s <strong>Digital Personal Data Protection Act, 2023</strong> (DPDP Act). It is a separate document from our Terms of Service — nothing here is buried in a contract.
          </p>
        </div>
      </section>

      {/* Content Body */}
      <div className="py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-12 text-base text-gray-600 leading-relaxed">
          {/* 1. Who we are */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              1. Who we are, and who to contact
            </h2>
            <p>
              Taxiyaa is operated by <strong>Taxiyaa Technologies Private Limited</strong>, an incorporated company based in India. Under the DPDP Act we are the <strong>Data Fiduciary</strong> for the personal data described below — meaning we decide why and how it is processed, and we are answerable to you for it. In the language of the Act, you are the <strong>Data Principal</strong>.
            </p>
            <p>One named officer handles every privacy question, data request, and complaint:</p>
            <ul className="list-disc pl-6 space-y-1.5 text-sm text-gray-700">
              <li><strong>Grievance Officer &amp; Data Protection Contact:</strong> Mr. Karunendu Mishra</li>
              <li><strong>Email:</strong> <a href="mailto:privacy@taxiyaa.com" className="text-amber-800 underline font-semibold">privacy@taxiyaa.com</a> / <a href="mailto:grievance@taxiyaa.com" className="text-amber-800 underline font-semibold">grievance@taxiyaa.com</a></li>
              <li><strong>Physical Address:</strong> Shop No. 8, E-Wing, Kaveri, Mahima Society Bangur Nagar Goregaon (w).</li>
              <li><strong>Helpline:</strong> +91 63927 67985 (Mon – Sat, 10:00 AM – 6:00 PM IST)</li>
              <li><strong>Covers:</strong> this website (taxiyaa.com) and all Taxiyaa booking and dispatch channels.</li>
            </ul>
            <p className="text-xs text-gray-500 italic">
              You can write to that address about anything in this notice. You do not need to explain why you are asking, and you do not need a lawyer to ask.
            </p>
          </div>

          {/* 2. When we are not the Data Fiduciary */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              2. When we act as a Data Fiduciary vs. Data Processor
            </h2>
            <p>
              When you book a cab directly on Taxiyaa, we act as the Data Fiduciary for your trip reservation and dispatch. When corporate clients use Taxiyaa to arrange employee transportation or bulk group transit, that corporate client is the Data Fiduciary for employee passenger rosters, and Taxiyaa acts as their <strong>Data Processor</strong> under our enterprise transportation agreement.
            </p>
          </div>

          {/* 3. What we collect, and exactly why */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              3. What we collect, and exactly why
            </h2>
            <p>
              We collect the minimum we need to arrange, dispatch, and complete your journey safely. Every item below has a specific purpose — we do not collect data speculatively in case it is useful later.
            </p>

            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-2xs">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200 text-gray-900 font-extrabold">
                    <th className="px-4 py-3.5">What we collect</th>
                    <th className="px-4 py-3.5">Why we need it</th>
                    <th className="px-4 py-3.5">Where</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {collectionTable.map((row, idx) => (
                    <tr key={idx} className="hover:bg-amber-50/20 transition-colors">
                      <td className="px-4 py-3 font-semibold text-gray-900 align-top">
                        {row.item}
                      </td>
                      <td className="px-4 py-3 text-gray-600 align-top leading-relaxed">
                        {row.why}
                      </td>
                      <td className="px-4 py-3 text-gray-500 text-xs align-top whitespace-nowrap">
                        {row.where}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs text-gray-500">
              We do not knowingly collect sensitive categories of data — religion, caste, sexual orientation, or biometrics. We do not build advertising profiles, and we do not sell your personal data or trip history to anyone, in any form.
            </p>
          </div>

          {/* 4. Legal Basis */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              4. The legal basis we rely on
            </h2>
            <p>Under the DPDP Act we process personal data on one of two footings:</p>
            <ul className="list-disc pl-6 space-y-2 text-sm text-gray-700">
              <li>
                <strong>Your consent:</strong> given freely, specifically, and for a purpose we told you about first. This covers booking inquiries, cab dispatch requests, user account creation, and optional analytics. You can withdraw your consent at any time.
              </li>
              <li>
                <strong>Certain legitimate uses:</strong> recognised by the Act — including passenger in-ride safety, emergency SOS response, verifying commercial driving permits, and complying with GST and motor vehicle transport laws.
              </li>
            </ul>
          </div>

          {/* 5. Everyone your data reaches */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              5. Everyone your data reaches
            </h2>
            <p>
              We work with a small number of established infrastructure and service partners to operate Taxiyaa. Each one receives only what it needs for its job, acts on our instructions, and is prohibited from using your data for its own purposes:
            </p>

            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-2xs">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200 text-gray-900 font-extrabold">
                    <th className="px-4 py-3.5">Who</th>
                    <th className="px-4 py-3.5">What they do for us</th>
                    <th className="px-4 py-3.5">What they see</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {thirdPartiesTable.map((row, idx) => (
                    <tr key={idx} className="hover:bg-amber-50/20 transition-colors">
                      <td className="px-4 py-3 font-semibold text-gray-900 align-top whitespace-nowrap">
                        {row.who}
                      </td>
                      <td className="px-4 py-3 text-gray-600 align-top leading-relaxed">
                        {row.what}
                      </td>
                      <td className="px-4 py-3 text-gray-600 align-top leading-relaxed">
                        {row.sees}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 6. Children's Data */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              6. Protection of children’s data (Section 9)
            </h2>
            <p>
              Taxiyaa is designed for booking commercial travel by adults. In compliance with Section 9 of the DPDP Act:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm text-gray-700">
              <li>We do not permit individuals under eighteen (18) years of age to register accounts without verifiable consent from a parent or legal guardian.</li>
              <li>We do <strong>not</strong> track the behavior of children or serve them targeted advertising.</li>
            </ul>
          </div>

          {/* 7. How long we keep it */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              7. How long we keep data, and how we delete it
            </h2>
            <p>
              We retain personal data only for as long as is necessary to fulfill the purposes for which it was collected:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm text-gray-700">
              <li><strong>Active ride telemetry:</strong> Live GPS tracks are retained during the trip and kept for 30 days to resolve route disputes, then archived or deleted.</li>
              <li><strong>Booking &amp; financial records:</strong> GST tax invoices, toll receipts, and payment IDs are retained for statutory accounting periods mandated by Indian tax laws.</li>
              <li><strong>Account deletion:</strong> When you request erasure or close your account, your profile is permanently wiped within thirty (30) days, except records we are legally required to retain.</li>
            </ul>
          </div>

          {/* 8. Your rights as Data Principal */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              8. Your statutory rights under the DPDP Act
            </h2>
            <p>Under the DPDP Act, you have four fundamental rights that you can exercise free of charge:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-white rounded-xl border border-gray-200 space-y-1">
                <h4 className="font-bold text-gray-900 text-sm">Right to Access (Sec 11)</h4>
                <p className="text-xs text-gray-600">Request a summary of your personal data processed by us and the list of third parties it has been shared with.</p>
              </div>
              <div className="p-4 bg-white rounded-xl border border-gray-200 space-y-1">
                <h4 className="font-bold text-gray-900 text-sm">Right to Correction &amp; Erasure (Sec 12)</h4>
                <p className="text-xs text-gray-600">Correct inaccurate profile info or request complete deletion of past ride logs when statutory audit periods end.</p>
              </div>
              <div className="p-4 bg-white rounded-xl border border-gray-200 space-y-1">
                <h4 className="font-bold text-gray-900 text-sm">Right of Grievance Redressal (Sec 13)</h4>
                <p className="text-xs text-gray-600">Lodge formal complaints with our Grievance Officer with guaranteed resolution within 30 days.</p>
              </div>
              <div className="p-4 bg-white rounded-xl border border-gray-200 space-y-1">
                <h4 className="font-bold text-gray-900 text-sm">Right to Nominate (Sec 14)</h4>
                <p className="text-xs text-gray-600">Designate an individual who shall exercise your privacy rights in the event of death or incapacity.</p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/help-center"
                className="btn-brand-yellow px-5 py-2.5 rounded-full text-xs font-bold text-gray-950 inline-flex items-center gap-2 shadow-xs"
              >
                <span>Exercise Rights via Help Center ➔</span>
              </Link>
            </div>
          </div>

          {/* 9. Security & Breaches */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              9. Security safeguards &amp; breach notification
            </h2>
            <p>
              We apply technical and organizational safeguards to protect your personal data, including TLS 1.3 encryption for data in transit and AES-256 encryption at rest. If a personal data breach occurs, we will notify the <strong>Data Protection Board of India (DPBI)</strong> and affected Data Principals in accordance with the DPDP Act.
            </p>
          </div>

          {/* 10. Contact */}
          <div className="p-6 bg-white rounded-2xl border border-gray-200 space-y-3">
            <h2 className="text-xl font-black text-gray-950 tracking-tight">
              10. Contacting Us
            </h2>
            <p className="text-xs sm:text-sm text-gray-600">
              For any questions about this notice or to exercise your rights, email our Grievance Officer at <a href="mailto:privacy@taxiyaa.com" className="text-amber-800 underline font-semibold">privacy@taxiyaa.com</a>. If you are not satisfied with our response, you have the statutory right to escalate your complaint to the <strong>Data Protection Board of India (DPBI)</strong>.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
