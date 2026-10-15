"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface CtaBannerProps {
  onOpenBookingModal?: (service?: string) => void;
}

export default function CtaBanner({ onOpenBookingModal }: CtaBannerProps) {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-[#FAB304] via-[#FBBF24] to-[#F59E0B] p-6 sm:p-10 lg:p-12 overflow-hidden shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left Column: Heading, Subtitle & Buttons */}
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
                READY FOR YOUR NEXT JOURNEY?
              </h2>
              <p className="text-xs sm:text-sm font-medium text-gray-800 leading-relaxed max-w-xl">
                Book reliable, affordable and comfortable cabs with Taxiya today.
              </p>

              {/* Action Buttons: Dark [Book Your Cab ▾] and White [Partner with Us] */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenBookingModal?.("Ready For Next Journey")}
                  className="btn-brand-dark px-6 py-3 text-xs sm:text-sm font-bold shadow-md inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Book Your Cab</span>
                  <ChevronDown className="w-4 h-4" />
                </button>

                <a
                  href="tel:+916392767985"
                  className="px-6 py-3 text-xs sm:text-sm font-bold bg-white text-gray-900 rounded-lg border border-white/80 shadow-xs hover:bg-gray-50 transition-all"
                >
                  Partner with Us
                </a>
              </div>
            </div>

            {/* Right Column: Car Image on Road */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md overflow-hidden rounded-2xl shadow-md border border-amber-300/80 bg-white"
              >
                <img
                  src="/images/Golden Journey with Taxiyaa.png"
                  alt="Taxiya Sedan Cab and Mascot Ready for Travel"
                  className="w-full h-auto object-cover hover:scale-102 transition-transform duration-500"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

