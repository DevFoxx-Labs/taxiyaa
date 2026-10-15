"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";

interface AboutSectionProps {
  onOpenBookingModal?: (service?: string) => void;
}

export default function AboutSection({ onOpenBookingModal }: AboutSectionProps) {
  const bulletPoints = [
    "One-way & round-trip options",
    "Multiple vehicle choices",
    "Transparent pricing",
    "Travel across 350+ cities",
  ];

  return (
    <section id="about" className="py-8 sm:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#FAF9F5] border border-gray-200/80 p-6 sm:p-10 lg:p-12 shadow-xs overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Panoramic Road Trip Image */}
            <div className="lg:col-span-6 overflow-hidden rounded-2xl shadow-sm border border-gray-200/60 bg-white">
              <img
                src="/images/Scenic Sunrise Taxi Drive.png"
                alt="Explore new destinations with Taxiya Cabs"
                className="w-full h-auto object-cover hover:scale-102 transition-transform duration-500"
              />
            </div>

            {/* Right: Narrative Content */}
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#D97706] block">
                OUTSTATION TRAVEL MADE EASY
              </span>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
                EXPLORE NEW PLACES WITH TAXIYA CABS
              </h2>

              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                Whether it&apos;s a weekend getaway, family trip or business travel, book comfortable outstation cabs at the best prices. Trusted drivers, clean vehicles and 24/7 support.
              </p>

              {/* 2x2 Grid of Bullets with Golden Checkmarks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {bulletPoints.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FAB304] fill-[#FAB304]/20 flex-shrink-0" />
                    <span className="text-xs sm:text-sm font-semibold text-gray-800">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* Yellow CTA Button: Book Outstation Cab → */}
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => onOpenBookingModal?.("Outstation Cabs")}
                  className="btn-brand-yellow px-6 py-3 text-xs sm:text-sm font-bold inline-flex items-center gap-2 shadow-sm cursor-pointer"
                >
                  <span>Book Outstation Cab</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
