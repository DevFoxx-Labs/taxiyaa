import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy · Taxiyaa",
  description:
    "Taxiyaa’s plain-language refund and cancellation policy: advance deposits, 100% free cancellation windows, fee schedules, refund timelines, and DPDP Act compliance.",
};

export default function CancellationPolicyPage() {
  const feeSchedule = [
    {
      timeframe: "More than 6 hours prior to pickup",
      fee: "₹0 (100% Full Refund)",
      status: "Free",
      notes: "Applicable to all outstation one-way and round-trip bookings.",
    },
    {
      timeframe: "Between 2 to 6 hours prior to pickup",
      fee: "₹500 or 10% of booking amount",
      status: "Partial",
      notes: "Compensates Driver-Partner for vehicle sanitization and deadhead dispatch.",
    },
    {
      timeframe: "Less than 2 hours or driver at doorstep",
      fee: "₹1,000 or 25% of booking amount",
      status: "Mobilization Fee",
      notes: "Compensates Driver-Partner for on-site fuel costs and lost dispatch opportunity.",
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
            <Link href="/" className="hover:text-gray-900 transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-semibold">
              Refund &amp; Cancellation Policy
            </span>
          </nav>

          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-gray-950">
            Refund &amp; Cancellation Policy
          </h1>
          <p className="mt-3 text-sm text-gray-500 font-medium">
            Last updated: 15 October 2026
          </p>
          <p className="mt-6 text-lg leading-relaxed text-gray-600">
            This policy explains how bookings and deposits with Taxiyaa are billed, our free cancellation windows, and how refunds are issued. Please read it before confirming your booking.
          </p>
        </div>
      </section>

      {/* Main Content Body */}
      <div className="py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-12 text-base text-gray-600 leading-relaxed">
          {/* 1. Transparent Fare Types */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              1. Ride bookings and fare types
            </h2>
            <p>
              Taxiyaa provides upfront, fixed-fare quotes across Outstation One-Way trips, Round-Trips, Airport Transfers, and Local Hourly Rentals. All quotes clearly state whether NHAI highway tolls, state border taxes, and driver night allowances are inclusive or payable as per actual receipts.
            </p>
          </div>

          {/* 2. Advance Deposits */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              2. Advance deposits
            </h2>
            <p>
              To confirm vehicle reservation and chauffeur assignment, Taxiyaa collects a modest advance deposit (typically 15% to 25% of the total estimated fare, or a flat ₹500–₹1,000 depending on route distance) via our authorized payment partner, Razorpay.
            </p>
            <p>
              The remaining balance is payable directly to your assigned Driver-Partner upon successful trip completion via UPI or cash, or through our digital payment checkout.
            </p>
          </div>

          {/* 3. Cancellation — you're in control */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              3. Cancellation — you’re in control
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              <li>
                You can cancel your booking at any time directly through WhatsApp (+91 63927 67985), by phone call to our 24/7 support desk, or by emailing{" "}
                <a
                  href="mailto:support@taxiyaa.com"
                  className="text-amber-800 underline font-semibold hover:text-amber-900"
                >
                  support@taxiyaa.com
                </a>
                .
              </li>
              <li>
                When you cancel, the driver assignment is immediately rescinded and you will <strong>not be charged any remaining balance</strong>.
              </li>
              <li>
                If you cancel within our free cancellation window, <strong>100% of your advance deposit is refunded</strong> with zero hidden deductions.
              </li>
              <li>
                Your personal and trip data is never sold or used for marketing after cancellation, as governed by our{" "}
                <Link
                  href="/privacy"
                  className="text-amber-800 underline font-semibold hover:text-amber-900"
                >
                  Privacy Notice
                </Link>
                .
              </li>
            </ul>
          </div>

          {/* 4. Fee Schedule Table */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              4. Standard cancellation fee schedule
            </h2>
            <p>
              Because commercial cab operators reserve their vehicles exclusively for your scheduled trip, cancellations close to pickup time compensate drivers for vehicle positioning and fuel costs:
            </p>

            <div className="mt-6 overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border-b border-gray-200 px-4 py-3 font-semibold text-gray-900">
                      Cancellation Window
                    </th>
                    <th className="border-b border-gray-200 px-4 py-3 font-semibold text-gray-900">
                      Fee / Refund
                    </th>
                    <th className="border-b border-gray-200 px-4 py-3 font-semibold text-gray-900">
                      Rationale
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {feeSchedule.map((row, idx) => (
                    <tr key={idx} className="hover:bg-amber-50/20">
                      <td className="px-4 py-3 font-semibold text-gray-900 align-top">
                        {row.timeframe}
                      </td>
                      <td className="px-4 py-3 align-top">
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-xs font-bold ${
                            row.status === "Free"
                              ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                              : "bg-amber-50 text-amber-900 border border-amber-200"
                          }`}
                        >
                          {row.fee}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-600 align-top text-xs sm:text-sm">
                        {row.notes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-white border border-gray-200 space-y-1.5">
                <h4 className="font-bold text-gray-900 text-sm">Airport Transfers Free Window</h4>
                <p className="text-xs text-gray-600">
                  Free cancellation up to <strong>2 hours</strong> before scheduled pickup. In case of inbound flight delays, we track your flight number and adjust driver arrival automatically at no extra fee.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-gray-200 space-y-1.5">
                <h4 className="font-bold text-gray-900 text-sm">Local Hourly Rentals Free Window</h4>
                <p className="text-xs text-gray-600">
                  Free cancellation up to <strong>3 hours</strong> before scheduled pickup time for 4hr/40km and 8hr/80km local packages.
                </p>
              </div>
            </div>
          </div>

          {/* 5. Exceptions */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              5. Genuine exceptions (100% Guaranteed Refund)
            </h2>
            <p>
              We will, of course, make things right with an immediate <strong>100% full refund</strong> in genuine cases such as:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              <li>
                <strong>Driver Delay:</strong> If our assigned Driver-Partner is delayed by more than 15 minutes past your scheduled pickup time without prior mutual agreement.
              </li>
              <li>
                <strong>Vehicle Category Mismatch:</strong> If the vehicle dispatched does not match the category booked (e.g., you booked a 7-seater SUV and a 4-seater hatchback arrives) and you choose not to proceed.
              </li>
              <li>
                <strong>Mechanical Breakdown:</strong> In the rare event of a pre-trip vehicle breakdown where Taxiyaa cannot arrange an equivalent replacement vehicle within 30 minutes.
              </li>
              <li>
                <strong>Duplicate Charge or Billing Error:</strong> Any technical error or duplicate payment on our payment gateway will be reversed promptly in full.
              </li>
            </ul>
          </div>

          {/* 6. Refund Timelines */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              6. Refund processing timelines
            </h2>
            <p>
              When a refund is approved by our billing desk:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              <li>
                <strong>Initiation:</strong> Our billing team initiates the refund within <strong>24 business hours</strong> of cancellation.
              </li>
              <li>
                <strong>Original Payment Source:</strong> All refunds are routed back to the exact payment method used during checkout (UPI ID, Debit/Credit Card, or Netbanking account) via Razorpay.
              </li>
              <li>
                <strong>Bank Settlement:</strong> In accordance with Reserve Bank of India (RBI) merchant settlement timelines, funds typically reflect in your account within <strong>5 to 7 banking business days</strong>.
              </li>
            </ul>
          </div>

          {/* 7. DPDP Act Data Compliance */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              7. Data retention for cancellations (DPDP Act, 2023)
            </h2>
            <p>
              When processing cancellations and refunds, Taxiyaa collects only minimal transaction identifiers (bank UTR, refund reference ID, cancellation reason). In strict compliance with <strong>India’s Digital Personal Data Protection Act, 2023</strong>:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              <li>
                Financial records and credit notes are retained strictly to satisfy mandatory statutory audit duties under the Central Goods and Services Tax Act, 2017.
              </li>
              <li>
                Transaction data is safeguarded with AES-256 encryption and restricted administrative access.
              </li>
              <li>
                You may request complete erasure of obsolete contact identifiers once statutory accounting audit periods expire by writing to our Grievance Officer.
              </li>
            </ul>
          </div>

          {/* 8. How to Request Help */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              8. How to request help and dispute escalation
            </h2>
            <p>
              To cancel a ride or inquire about a refund, reach out with your <strong>Booking ID</strong>:
            </p>
            <div className="p-6 rounded-2xl bg-white border border-gray-200 space-y-2 text-sm text-gray-700">
              <p>
                <strong>Customer Support Desk:</strong>{" "}
                <a
                  href="mailto:support@taxiyaa.com"
                  className="text-amber-800 underline font-semibold hover:text-amber-900"
                >
                  support@taxiyaa.com
                </a>
              </p>
              <p>
                <strong>24/7 Helpline &amp; WhatsApp:</strong> +91 63927 67985 / +91 88085 27577
              </p>
              <p>
                If you are not satisfied with how a refund or billing issue is handled, you can escalate it directly to our named Grievance Officer:
              </p>
              <p className="pt-2">
                <strong>Grievance Officer:</strong> Mr. Karunendu Mishra (
                <a
                  href="mailto:grievance@taxiyaa.com"
                  className="text-amber-800 underline font-semibold hover:text-amber-900"
                >
                  grievance@taxiyaa.com
                </a>
                )
              </p>
              <p>
                <strong>Address:</strong> Shop No. 8, E-Wing, Kaveri, Mahima Society Bangur Nagar Goregaon (w).
              </p>
            </div>
          </div>

          {/* 9. Statutory Rights */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              9. Your statutory rights
            </h2>
            <p>
              This policy does not limit or override any consumer rights guaranteed under the <strong>Consumer Protection Act, 2019</strong> or the <strong>Motor Vehicle Aggregator Guidelines, 2020</strong>. Where statutory law grants a right that provides greater consumer protection than this policy, statutory law prevails.
            </p>
          </div>

          {/* 10. Changes to Policy */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              10. Changes to this policy
            </h2>
            <p>
              We may update this policy periodically to reflect operational improvements or regulatory updates. The &quot;Last updated&quot; date above will reflect the latest version. For further questions, please review our{" "}
              <Link
                href="/terms"
                className="text-amber-800 underline font-semibold hover:text-amber-900"
              >
                Terms of Service
              </Link>{" "}
              or contact our team.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
