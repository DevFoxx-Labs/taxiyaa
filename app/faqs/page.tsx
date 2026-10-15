"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { HelpCircle, ChevronDown, ShieldCheck, Search, MessageSquare, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function FaqsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { id: "all", name: "All Questions" },
    { id: "outstation", name: "Outstation Rides" },
    { id: "billing", name: "Billing & Tolls" },
    { id: "airport", name: "Airport Transfers" },
    { id: "privacy", name: "Privacy & DPDP Act" },
    { id: "safety", name: "Safety & Fleet" },
  ];

  const faqs = [
    {
      category: "outstation",
      q: "Does Taxiyaa offer true one-way outstation cabs without return fare?",
      a: "Yes! For all major intercity routes (such as Delhi to Agra, Mumbai to Pune, Bangalore to Mysore), Taxiyaa offers dedicated one-way cab fares. You only pay for the distance traveled one way, with zero deadhead return charges.",
    },
    {
      category: "billing",
      q: "How are highway tolls, state border taxes, and parking fees billed?",
      a: "Unless explicitly booked under an 'All-Inclusive' package, NHAI highway toll plazas and state passenger entry permits are payable as per actual receipts. Drivers provide Fastag slips or physical receipts upon crossing toll plazas.",
    },
    {
      category: "airport",
      q: "What happens if my inbound flight is delayed?",
      a: "For all airport pickup bookings where you provide your flight number, our automated flight tracking system monitors real-time flight status. Your assigned driver-partner adjusts their terminal arrival time accordingly, with up to 45 minutes of complimentary buffer waiting time after landing.",
    },
    {
      category: "privacy",
      q: "How does Taxiyaa protect my personal data under India's DPDP Act, 2023?",
      a: "Taxiyaa operates in full compliance with the Digital Personal Data Protection Act, 2023. We obtain explicit, itemized consent before collecting contact or location details. Your live GPS telemetry is used strictly for in-ride routing, driver dispatch, and SOS safety monitoring, and is never shared or sold for third-party advertising. All sensitive records are encrypted using AES-256.",
    },
    {
      category: "privacy",
      q: "Can I request deletion or correction of my ride history and phone number?",
      a: "Yes. Under Section 12 of the DPDP Act, 2023, you have the right to request correction of inaccurate records or complete erasure of your personal data once trip settlement and statutory tax audit obligations (under the GST Act) have concluded. You can submit this directly via our Help Center or email privacy@taxiyaa.com.",
    },
    {
      category: "privacy",
      q: "What is the 'Right to Nominate' under the DPDP Act and how do I use it?",
      a: "Under Section 14 of the DPDP Act, 2023, you have the right to nominate an individual who can exercise your data rights in the event of death or incapacity. You can designate your nominee through our Help Center portal or by emailing dpo@taxiyaa.com.",
    },
    {
      category: "safety",
      q: "Are Taxiyaa drivers verified and background-checked?",
      a: "Yes. Every driver-partner operating on Taxiyaa undergoes strict police background verification, commercial driving license checks, commercial badge verification, and regular vehicle fitness inspections in compliance with MoRTH Motor Vehicle Aggregator Guidelines.",
    },
    {
      category: "billing",
      q: "How do I get a GST invoice for corporate travel expense reimbursement?",
      a: "You can input your company's GSTIN and corporate billing name during booking or request an invoice post-trip. Digitally signed GST tax invoices are automatically emailed to your registered address upon trip completion.",
    },
    {
      category: "outstation",
      q: "Does the car AC remain switched on in hill stations (Shimla, Manali, Ooty)?",
      a: "Yes, AC is available throughout your journey. However, in extreme steep uphill climbs, drivers may temporarily turn off the AC for short bursts of 10–15 minutes to prevent engine overheating, as is standard practice for vehicular safety in mountainous terrains.",
    },
    {
      category: "safety",
      q: "Can I travel with pets in Taxiyaa cabs?",
      a: "Pet-friendly cabs are available upon prior request. Please mention that you are traveling with a pet when booking on WhatsApp or phone so we can assign a driver who is comfortable with pets and provide appropriate seat protection.",
    },
  ];

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory = activeCategory === "all" || faq.category === activeCategory;
    const matchesSearch =
      faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.a.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-[#FDFBF7] text-gray-900 flex flex-col selection:bg-[#FAB304] selection:text-gray-950">
      <Navbar />

      {/* Hero Header */}
      <section className="bg-white border-b border-gray-200 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-950 text-xs font-bold">
            <HelpCircle className="w-4 h-4 text-[#FAB304]" />
            <span>Frequently Asked Questions</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-950 tracking-tight">
            Got Questions? We&apos;ve Got Answers.
          </h1>
          <p className="text-sm sm:text-base text-gray-600 font-medium max-w-xl mx-auto">
            Everything you need to know about outstation cab booking, fares, tolls, airport transfers, and DPDP Act privacy protections.
          </p>

          {/* Search Input */}
          <div className="max-w-md mx-auto pt-2 relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions (e.g. tolls, cancellation, DPDP)..."
              className="w-full pl-10 pr-4 py-3 rounded-full border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-amber-400 bg-white shadow-2xs"
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? "bg-[#FAB304] text-gray-950 shadow-2xs"
                    : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Accordion FAQ List */}
          <div className="space-y-3">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-2xs transition-all"
                  >
                    <button
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-gray-50/50 transition-colors"
                    >
                      <span className="font-bold text-gray-950 text-sm sm:text-base">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-gray-500 transition-transform flex-shrink-0 ${
                          isOpen ? "rotate-180 text-amber-600" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="px-5 pb-5 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3"
                        >
                          {faq.a}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-12 text-gray-500 text-sm">
                No matching questions found. Try searching for different keywords or chat with our support team.
              </div>
            )}
          </div>

          {/* Still Have Questions Box */}
          <div className="p-8 bg-white rounded-3xl border border-gray-200 text-center space-y-4">
            <h3 className="font-extrabold text-gray-950 text-lg">
              Still Have Questions?
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto">
              Our 24/7 customer support and travel advisors are available round the clock on WhatsApp and phone.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <a
                href="https://wa.me/916392767985?text=Hello%20Taxiyaa!%20I%20have%20a%20question%20about%20booking%20a%20cab."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand-yellow px-6 py-2.5 rounded-full text-xs font-bold text-gray-950 shadow-xs inline-flex items-center gap-2"
              >
                <MessageSquare className="w-3.5 h-3.5 fill-current" />
                <span>Ask on WhatsApp</span>
              </a>
              <Link
                href="/help-center"
                className="px-6 py-2.5 rounded-full text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-800 transition-colors inline-flex items-center gap-2"
              >
                <span>Visit Help Center ➔</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

