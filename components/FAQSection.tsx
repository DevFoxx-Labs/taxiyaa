"use client";

import { useState } from "react";
import { Plus, Minus, Star, ChevronRight, ChevronLeft, CheckCircle2, MessageCircle, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeReview, setActiveReview] = useState(0);

  const faqs = [
    {
      question: "How do I book an outstation cab?",
      answer:
        "You can book directly via our website booking form, call our 24/7 dispatch desk, or message us on WhatsApp. You will receive an instant booking confirmation with driver name, vehicle number, and transparent fare breakdown.",
    },
    {
      question: "What is included in the fare?",
      answer:
        "Our fares include vehicle rental, fuel charges, and driver allowance. Toll charges and state taxes are clearly highlighted upfront with zero hidden surcharges or surprise extras at the end of the trip.",
    },
    {
      question: "Can I book a one-way trip without return charges?",
      answer:
        "Yes, Taxiya offers dedicated one-way outstation cab drops to popular intercity routes at fixed rates. You only pay for the one-way travel with no return fare penalty.",
    },
    {
      question: "Is there any extra charge for night travel?",
      answer:
        "Standard night driver allowance applies only for trips between 10:00 PM and 6:00 AM as per government transport norms, transparently communicated before dispatch.",
    },
    {
      question: "How do I contact support during my trip?",
      answer:
        "Our 24/7 dedicated customer support desk is accessible anytime at +91 63927 67985 / +91 88085 27577 or via WhatsApp for real-time trip monitoring and immediate assistance.",
    },
  ];

  const riderReviews = [
    {
      name: "Rahul Sharma",
      role: "Frequent Business Traveler",
      trip: "Delhi to Agra • Round Trip",
      rating: 5,
      comment:
        "Amazing experience with Taxiya! The cab was spotless, driver was courteous, and the journey on Yamuna Expressway was smooth. Far more reliable than random app drivers.",
    },
    {
      name: "Pooja Mehta",
      role: "Family Vacation",
      trip: "Mumbai to Pune • Innova Crysta",
      rating: 5,
      comment:
        "Booked a round trip outstation cab. Driver arrived 10 minutes early in a spotless Innova Crysta. Punctual, polite, and very safe driving on the ghats.",
    },
    {
      name: "Karthik Subramanian",
      role: "Weekend Getaway",
      trip: "Bangalore to Mysore • Swift Dzire",
      rating: 5,
      comment:
        "Zero surge, fixed transparent fare, and instant WhatsApp booking confirmation. Taxiya is by far the most reliable cab service for family weekend getaways.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="py-16 sm:py-24 bg-[#FAF9F5] border-t border-gray-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Frequently Asked Questions */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3.5 mb-2">
              <div className="w-12 h-12 rounded-2xl overflow-hidden border border-[#FAB304]/60 bg-white flex-shrink-0 shadow-xs p-1">
                <img
                  src="/images/Thoughtful Yellow-Accented Mascot.png"
                  alt="Taxiyaa Help Mascot"
                  className="w-full h-full object-cover object-top rounded-xl"
                />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-300 text-amber-800 text-[11px] font-bold uppercase tracking-wider mb-0.5">
                  <HelpCircle className="w-3 h-3 text-[#FAB304]" />
                  <span>Got Questions?</span>
                </div>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-gray-900 tracking-tight">
                  FREQUENTLY ASKED QUESTIONS
                </h2>
              </div>
            </div>

            {/* Modern Accordion Items with 21st.dev Style Pill Expansion */}
            <div className="space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <motion.div
                    key={idx}
                    initial={false}
                    className={`rounded-2xl transition-all border ${
                      isOpen
                        ? "bg-white border-amber-300 shadow-md ring-1 ring-amber-300/40"
                        : "bg-white/80 border-gray-200/90 hover:border-gray-300 shadow-2xs"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFAQ(idx)}
                      className="w-full flex items-center justify-between text-left gap-4 p-4 sm:p-5 focus:outline-none cursor-pointer"
                    >
                      <span className={`text-xs sm:text-sm font-bold transition-colors ${
                        isOpen ? "text-amber-900" : "text-gray-900 hover:text-amber-700"
                      }`}>
                        {faq.question}
                      </span>
                      <span className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                        isOpen ? "bg-[#FAB304] text-gray-900" : "bg-gray-100 text-gray-500"
                      }`}>
                        {isOpen ? (
                          <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
                        ) : (
                          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                          className="px-4 sm:px-5 pb-4 sm:pb-5 text-xs sm:text-sm text-gray-600 leading-relaxed font-normal border-t border-amber-100/60 pt-3"
                        >
                          {faq.answer}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: 21st.dev Style Social Proof Testimonial Showcase */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 text-[11px] font-bold uppercase tracking-wider">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                <span>Verified Reviews</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">
                WHAT OUR RIDERS SAY
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 font-medium">
                Real feedback from verified outstation journeys.
              </p>
            </div>

            {/* Testimonial Bento Card */}
            <div className="bg-white rounded-3xl border border-gray-200/90 shadow-md p-6 sm:p-7 relative glow-amber-sm">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#FAB304] bg-amber-50 shadow-2xs">
                    <img
                      src="/images/reviewer_rahul.png"
                      alt={riderReviews[activeReview].name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-gray-900">
                      {riderReviews[activeReview].name}
                    </h3>
                    <p className="text-xs text-gray-500 font-medium">
                      {riderReviews[activeReview].role}
                    </p>
                  </div>
                </div>

                {/* 5 Golden Stars */}
                <div className="flex items-center gap-0.5 text-amber-500 bg-amber-50 px-2 py-1 rounded-full border border-amber-200">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-[#FAB304] text-[#FAB304]" />
                  ))}
                </div>
              </div>

              {/* Trip route badge */}
              <div className="mb-4 inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200/80">
                <span>Trip:</span>
                <span>{riderReviews[activeReview].trip}</span>
              </div>

              {/* Review Text */}
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed italic font-normal">
                &ldquo;{riderReviews[activeReview].comment}&rdquo;
              </p>

              {/* Carousel Navigation */}
              <div className="flex items-center justify-between pt-6 mt-4 border-t border-gray-100">
                <div className="flex items-center gap-1.5">
                  {riderReviews.map((_, dotIdx) => (
                    <button
                      key={dotIdx}
                      onClick={() => setActiveReview(dotIdx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        activeReview === dotIdx
                          ? "w-6 bg-[#FAB304]"
                          : "w-2 bg-gray-200 hover:bg-gray-300"
                      }`}
                      aria-label={`Go to review ${dotIdx + 1}`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      setActiveReview((prev) =>
                        prev === 0 ? riderReviews.length - 1 : prev - 1
                      )
                    }
                    className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
                    aria-label="Previous review"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() =>
                      setActiveReview((prev) =>
                        prev === riderReviews.length - 1 ? 0 : prev + 1
                      )
                    }
                    className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
                    aria-label="Next review"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Concierge Card */}
            <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#FAB304] flex items-center justify-center text-gray-900 shadow-2xs">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-900">Have a custom query?</div>
                  <div className="text-[11px] text-gray-600">Chat directly with our dispatch manager</div>
                </div>
              </div>
              <a
                href="https://wa.me/916392767985?text=Hello%20Taxiya!%20I%20have%20a%20question%20about%20cab%20booking."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand-dark px-3 py-1.5 text-xs font-bold rounded-lg cursor-pointer"
              >
                Chat Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
