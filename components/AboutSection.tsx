"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CheckCircle2, ArrowRight, Compass, ShieldCheck, MapPin } from "lucide-react";

interface AboutSectionProps {
  onOpenBookingModal?: (service?: string) => void;
}

export default function AboutSection({ onOpenBookingModal }: AboutSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Parallax translation for full-width travel landscape
  const bgY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.15]);

  const bulletPoints = [
    "One-way & round-trip flexibility across all states",
    "Verified chauffeurs with highway & hill driving expertise",
    "Transparent pricing with zero hidden surcharges or surge fees",
    "Pan-India coverage spanning 350+ interconnected cities",
  ];

  return (
    <section
      ref={containerRef}
      id="about"
      className="relative w-full py-20 sm:py-28 overflow-hidden select-none border-y border-gray-100"
    >
      {/* FULL-WIDTH PARALLAX BACKGROUND GRAPHIC */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 -top-[20%] -bottom-[20%] w-full h-[140%] pointer-events-none z-0"
      >
        <img
          src="/images/Scenic Sunrise Taxi Drive.png"
          alt="Scenic Sunrise Taxi Drive across Indian highways"
          className="w-full h-full object-cover object-center"
        />
        {/* Modern Frosted Gradient Overlay for Contrast & Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/40 backdrop-blur-[0.5px]" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl">
          {/* Glassmorphic Narrative Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel p-8 sm:p-12 rounded-3xl shadow-2xl border border-white/80 glow-amber-sm"
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-300 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3">
              <Compass className="w-3.5 h-3.5 text-[#FAB304]" />
              <span>Outstation Travel Made Easy</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-950 tracking-tight leading-tight">
              EXPLORE NEW DESTINATIONS WITH TAXIYA CHAUFFEURS
            </h2>

            <p className="mt-3 text-sm sm:text-base text-gray-700 leading-relaxed font-normal">
              Whether it&apos;s a weekend hill-station escape, family pilgrimage, or multi-city corporate itinerary, travel in comfort with Taxiya. Clean vehicles, vetted chauffeurs, and round-the-clock roadside assistance.
            </p>

            {/* Bullets with Golden Checkmarks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-5 pb-6">
              {bulletPoints.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FAB304] fill-[#FAB304]/20 flex-shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-semibold text-gray-800 leading-snug">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => onOpenBookingModal?.("Outstation Cabs")}
                className="btn-brand-yellow px-7 py-3 text-xs sm:text-sm font-bold inline-flex items-center gap-2 shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                <span>Book Outstation Cab</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="inline-flex items-center gap-2 text-xs font-bold text-gray-700">
                <MapPin className="w-3.5 h-3.5 text-amber-600" />
                <span>One-Way Drops from ₹11/km</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
