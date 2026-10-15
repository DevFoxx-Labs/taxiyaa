"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Phone, MessageSquare, Sparkles, ShieldCheck } from "lucide-react";

interface CtaBannerProps {
  onOpenBookingModal?: (service?: string) => void;
}

export default function CtaBanner({ onOpenBookingModal }: CtaBannerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Parallax transform for the full-width golden journey background
  const bgY = useTransform(scrollYProgress, [0, 1], ["-18%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.15]);

  return (
    <section
      ref={containerRef}
      className="relative w-full py-20 sm:py-28 overflow-hidden select-none"
    >
      {/* FULL-WIDTH PARALLAX BACKGROUND GRAPHIC */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 -top-[25%] -bottom-[25%] w-full h-[150%] pointer-events-none z-0"
      >
        <img
          src="/images/Golden Journey with Taxiyaa.png"
          alt="Golden Journey with Taxiyaa - Outstation Cab Travel"
          className="w-full h-full object-cover object-center"
        />
        {/* Vibrant Golden Scrim Overlay ensuring high contrast and deep brand identity */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAB304]/96 via-[#FAB304]/90 to-[#F59E0B]/78 backdrop-blur-[0.5px]" />
      </motion.div>

      {/* Decorative Grid Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-15 z-1" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/10 backdrop-blur-md text-gray-950 text-xs font-black uppercase tracking-wider border border-black/10 shadow-xs"
          >
            <Sparkles className="w-4 h-4 text-gray-950" />
            <span>Instant Confirmation • Zero Hidden Surcharges</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-gray-950 tracking-tight leading-[1.12]"
          >
            READY FOR YOUR NEXT OUTSTATION TRIP?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg font-medium text-gray-900/90 leading-relaxed max-w-2xl"
          >
            Experience transparent pricing, clean sanitised cars, and courteous chauffeurs. Book in 60 seconds with zero advance prepayment penalty.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <button
              type="button"
              onClick={() => onOpenBookingModal?.("Ready For Next Journey")}
              className="btn-brand-dark px-8 py-4 text-xs sm:text-sm font-bold shadow-xl inline-flex items-center gap-2.5 cursor-pointer hover:scale-102 transition-transform"
            >
              <span>Book Your Cab Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="https://wa.me/916392767985?text=Hello%20Taxiya!%20I%20want%20to%20book%20a%20cab%20urgently."
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 text-xs sm:text-sm font-bold bg-white text-gray-900 rounded-lg border border-white shadow-lg hover:bg-gray-50 transition-all inline-flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp Booking</span>
            </a>

            <a
              href="tel:+916392767985"
              className="px-6 py-4 text-xs sm:text-sm font-bold bg-black/15 text-gray-950 rounded-lg hover:bg-black/20 transition-all inline-flex items-center gap-2 border border-black/10"
            >
              <Phone className="w-4 h-4" />
              <span>+91 63927 67985</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
