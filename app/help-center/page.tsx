"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Headphones, Phone, Mail, MessageSquare, ShieldCheck, Search, HelpCircle, FileText, ArrowRight, CheckCircle2 } from "lucide-react";

export default function HelpCenterPage() {
  const [dpdpRequestType, setDpdpRequestType] = useState("access");
  const [requestSent, setRequestSent] = useState(false);

  const helpTopics = [
    {
      title: "Booking & Trip Modifications",
      description: "Change travel dates, update pickup addresses, or upgrade vehicle categories.",
      icon: "🚖",
      action: "Modify Ride",
      link: "https://wa.me/916392767985?text=Hello%20Taxiyaa!%20I%20need%20help%20modifying%20my%20cab%20booking.",
    },
    {
      title: "Fares, Tolls & GST Invoices",
      description: "Download GST tax invoices, review toll plaza charges, and fare breakdowns.",
      icon: "🧾",
      action: "Get Invoice",
      link: "https://wa.me/916392767985?text=Hello%20Taxiyaa!%20I%20need%20my%20GST%20tax%20invoice%20for%20Booking%20ID:",
    },
    {
      title: "Lost & Found / Safety Support",
      description: "Report items left inside the cab or reach our 24/7 emergency safety response cell.",
      icon: "🛡️",
      action: "Report Item",
      link: "https://wa.me/916392767985?text=Hello%20Taxiyaa!%20I%20left%20an%20item%20inside%20the%20cab.%20Please%20help.",
    },
    {
      title: "Cancellations & Refunds",
      description: "Check cancellation eligibility, track refund credits, or dispute cancellation fees.",
      icon: "💳",
      action: "Refund Status",
      link: "/cancellation-policy",
    },
  ];

  const handleDpdpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRequestSent(true);
  };

  return (
    <main className="min-h-screen bg-[#FDFBF7] text-gray-900 flex flex-col selection:bg-[#FAB304] selection:text-gray-950">
      <Navbar />

      {/* Hero Header */}
      <section className="bg-white border-b border-gray-200 py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-950 text-xs font-bold">
            <Headphones className="w-4 h-4 text-[#FAB304]" />
            <span>24/7 Dedicated Customer &amp; Data Rights Desk</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-950 tracking-tight">
            How Can We Help You Today?
          </h1>
          <p className="text-sm sm:text-base text-gray-600 font-medium max-w-2xl mx-auto">
            From instant outstation trip updates to data privacy requests under India&apos;s DPDP Act, our team is always ready to assist you.
          </p>

          {/* Quick Contact Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
            <a
              href="https://wa.me/916392767985?text=Hello%20Taxiyaa!%20I%20need%20support%20with%20my%20ride."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brand-yellow px-6 py-3 rounded-full text-xs sm:text-sm font-bold inline-flex items-center gap-2 text-gray-950 shadow-md hover:shadow-lg transition-all"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>Chat on WhatsApp (+91 63927 67985)</span>
            </a>
            <a
              href="tel:+916392767985"
              className="px-6 py-3 rounded-full text-xs sm:text-sm font-bold bg-white border border-gray-200 text-gray-800 hover:bg-gray-50 transition-all inline-flex items-center gap-2 shadow-2xs"
            >
              <Phone className="w-4 h-4 text-[#FAB304]" />
              <span>Call 24/7 Support</span>
            </a>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Support Topics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {helpTopics.map((topic, idx) => (
              <div
                key={idx}
                className="p-5 bg-white rounded-2xl border border-gray-200 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div className="space-y-2">
                  <div className="text-2xl">{topic.icon}</div>
                  <h3 className="font-extrabold text-gray-950 text-sm group-hover:text-amber-800 transition-colors">
                    {topic.title}
                  </h3>
                  <p className="text-xs text-gray-500 font-medium leading-relaxed">
                    {topic.description}
                  </p>
                </div>

                <div className="pt-4 mt-2 border-t border-gray-100">
                  <a
                    href={topic.link}
                    target={topic.link.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-[#FAB304] hover:text-amber-600 inline-flex items-center gap-1 transition-colors"
                  >
                    <span>{topic.action}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* DPDP Act 2023 - Data Principal Self-Service Request Portal */}
          <div className="bg-white rounded-3xl border-2 border-amber-200/80 p-6 sm:p-10 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold mb-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#FAB304]" />
                  <span>Statutory DPDP Act, 2023 Portal</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-gray-950 tracking-tight">
                  Exercise Your Data Protection Rights
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 font-medium mt-1">
                  As a Data Principal, you have statutory rights to access, correct, or erase your data, or nominate a representative.
                </p>
              </div>

              <Link
                href="/privacy-policy"
                className="text-xs font-bold text-amber-800 hover:underline inline-flex items-center gap-1 w-fit"
              >
                <span>Read Full Privacy Notice</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            {requestSent ? (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-2 text-center">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <h3 className="font-bold text-base">Data Principal Request Submitted</h3>
                <p className="text-xs sm:text-sm text-emerald-800 max-w-lg mx-auto">
                  Your request has been logged with our Data Protection Desk (Reference: DPO-REQ-{Math.floor(100000 + Math.random() * 900000)}). Our Grievance Officer, <strong>Mr. Karunendu Mishra</strong>, will review your request and respond to your registered email/phone within 30 days as mandated under the DPDP Act, 2023.
                </p>
                <button
                  onClick={() => setRequestSent(false)}
                  className="mt-3 text-xs font-bold text-emerald-900 underline"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleDpdpSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-800">Your Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kumar"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-800">Registered Mobile Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-800">Select Statutory Right to Exercise</label>
                  <select
                    value={dpdpRequestType}
                    onChange={(e) => setDpdpRequestType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-amber-400 bg-white"
                  >
                    <option value="access">Right to Access Information (Summary of Personal Data &amp; Processors)</option>
                    <option value="correction">Right to Correction of Inaccurate Profile or Booking Records</option>
                    <option value="erasure">Right to Erasure / Account Deletion (Subject to Statutory Limits)</option>
                    <option value="nomination">Right to Nominate a Representative (Section 14)</option>
                    <option value="grievance">Lodge Formal Privacy Grievance with DPO</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-800">Details of Your Request</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Please specify details regarding the data you wish to access, correct, delete, or nominee details..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-amber-400 resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-[11px] text-gray-500">
                    🔒 Identity verification via OTP may be requested before releasing or deleting personal records.
                  </p>
                  <button
                    type="submit"
                    className="btn-brand-yellow px-6 py-2.5 rounded-full text-xs font-bold text-gray-950 shadow-xs cursor-pointer hover:shadow-md transition-all"
                  >
                    Submit DPDP Request ➔
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Direct Escalation Box */}
          <div className="p-6 bg-white rounded-2xl border border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="font-bold text-gray-950 text-sm sm:text-base">Need Immediate Assistance with an Active Ride?</h3>
              <p className="text-xs text-gray-500">Our emergency dispatch desk is active 24/7 across all 200+ cities.</p>
            </div>
            <a
              href="tel:+916392767985"
              className="btn-brand-yellow px-6 py-2.5 rounded-full text-xs font-bold text-gray-950 shadow-xs whitespace-nowrap"
            >
              Call Hotline: +91 63927 67985
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

