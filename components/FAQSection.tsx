"use client";

import { useState } from "react";
import { Plus, Minus, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeReview, setActiveReview] = useState(0);

  const faqs = [
    {
      question: "How do I book an outstation cab?",
      answer:
        "You can book directly via our website booking form, call our 24/7 dispatch hotline, or message us on WhatsApp. You will receive an instant booking confirmation with driver and vehicle details.",
    },
    {
      question: "What is included in the fare?",
      answer:
        "Our fares include vehicle rental, fuel charges, and driver allowance. Toll charges and state taxes are clearly highlighted upfront with zero hidden costs.",
    },
    {
      question: "Can I book a one-way trip?",
      answer:
        "Yes, Taxiya offers dedicated one-way outstation cab drops to popular intercity routes at fixed rates. You only pay for one-way travel with no return fare penalty.",
    },
    {
      question: "Is there any extra charge for night travel?",
      answer:
        "Standard night driver allowance applies only for trips between 10:00 PM and 6:00 AM as per transport norms, transparently communicated before dispatch.",
    },
    {
      question: "How do I contact support?",
      answer:
        "Our 24/7 customer support desk is accessible anytime at +91 63927 67985 / +91 88085 27577 or via WhatsApp for live tracking and immediate assistance.",
    },
  ];

  const riderReviews = [
    {
      name: "Rahul Sharma",
      trip: "Travelled Delhi to Agra",
      avatar: "/images/reviewer_rahul.png",
      rating: 5,
      comment:
        "Amazing experience with Taxiya! The cab was clean, driver was professional and the entire journey was smooth. Highly recommended for outstation travel.",
    },
    {
      name: "Pooja Mehta",
      trip: "Travelled Mumbai to Pune",
      avatar: "/images/reviewer_rahul.png",
      rating: 5,
      comment:
        "Booked a round trip outstation cab. Driver arrived 10 minutes early in a spotless Innova Crysta. Punctual, polite, and very safe driving on the expressway.",
    },
    {
      name: "Karthik Subramanian",
      trip: "Travelled Bangalore to Mysore",
      avatar: "/images/reviewer_rahul.png",
      rating: 5,
      comment:
        "Zero surge, fixed transparent fare, and instant WhatsApp booking confirmation. Taxiya is by far the most reliable cab service for family weekend getaways.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="py-14 sm:py-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Frequently Asked Questions */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-3.5 mb-2">
              <div className="w-11 h-11 rounded-full overflow-hidden border border-[#FAB304]/40 bg-amber-50 flex-shrink-0 shadow-2xs">
                <img
                  src="/images/Thoughtful Yellow-Accented Mascot.png"
                  alt="Taxiyaa Help Mascot"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">
                  FREQUENTLY ASKED QUESTIONS
                </h2>
                <p className="text-xs sm:text-sm text-gray-500 font-medium">
                  Get answers to common questions about Taxiya services.
                </p>
              </div>
            </div>

            {/* Accordion Items */}
            <div className="border-t border-gray-100 divide-y divide-gray-100">
              {faqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={idx} className="py-3">
                    <button
                      type="button"
                      onClick={() => toggleFAQ(idx)}
                      className="w-full flex items-center justify-between text-left gap-4 py-1.5 focus:outline-none group cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm font-semibold text-gray-800 group-hover:text-[#D97706] transition-colors">
                        {faq.question}
                      </span>
                      <span className="text-gray-400 group-hover:text-[#FAB304] transition-colors flex-shrink-0">
                        {isOpen ? (
                          <Minus className="w-4 h-4 text-[#FAB304]" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="pt-2 pb-1 text-xs text-gray-600 leading-relaxed font-normal"
                        >
                          {faq.answer}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: What Our Riders Say */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">
                WHAT OUR RIDERS SAY
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 font-medium mt-1">
                Trusted by thousands of happy customers.
              </p>
            </div>

            {/* Testimonial Card */}
            <div className="bg-white rounded-2xl border border-gray-200/80 shadow-2xs p-6 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={riderReviews[activeReview].avatar}
                    alt={riderReviews[activeReview].name}
                    className="w-12 h-12 rounded-full object-cover border border-amber-200 bg-amber-50"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">
                      {riderReviews[activeReview].name}
                    </h3>
                    <p className="text-xs text-gray-500 font-medium">
                      {riderReviews[activeReview].trip}
                    </p>
                  </div>
                </div>

                {/* 5 Golden Yellow Stars */}
                <div className="flex items-center gap-0.5 text-[#FAB304]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#FAB304] stroke-[#FAB304]" />
                  ))}
                </div>
              </div>

              <p className="text-xs sm:text-sm text-gray-600 italic leading-relaxed pt-1">
                &ldquo;{riderReviews[activeReview].comment}&rdquo;
              </p>
            </div>

            {/* Pagination Indicators */}
            <div className="flex items-center justify-center gap-2 pt-1">
              {riderReviews.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  type="button"
                  onClick={() => setActiveReview(dotIdx)}
                  aria-label={`Go to slide ${dotIdx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    activeReview === dotIdx
                      ? "w-6 bg-[#FAB304]"
                      : "w-2 bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
