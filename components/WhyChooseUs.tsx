"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Check, ShieldCheck, Award, Wallet, Car, MapPin, Headphones, Sparkles, CheckCircle2, Clock } from "lucide-react";

export default function WhyChooseUs() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Parallax transform for the full-width roadside adventure graphic
  const bgY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);

  const bentoCards = [
    {
      icon: Wallet,
      title: "Zero Surge Guarantee",
      description: "Fixed transparent pricing with zero peak-hour surges or sudden hidden fee spikes.",
      badge: "Fixed Fares",
      highlight: "No Surge Anytime",
    },
    {
      icon: ShieldCheck,
      title: "Verified Chauffeurs",
      description: "All drivers are police-verified, background checked, and undergo 40-point safety training.",
      badge: "100% Safe",
      highlight: "Police Verified",
    },
    {
      icon: Headphones,
      title: "24/7 Human Concierge",
      description: "Direct WhatsApp and phone assistance with real travel dispatchers answering in under 30s.",
      badge: "<30s Response",
      highlight: "Live Human Desk",
    },
    {
      icon: MapPin,
      title: "350+ Connected Cities",
      description: "Seamless one-way drops and round-trips spanning 28 states and major pilgrimage circuits.",
      badge: "Pan-India",
      highlight: "28 States Covered",
    },
  ];

  return (
    <section
      ref={containerRef}
      className="relative w-full py-20 sm:py-28 overflow-hidden select-none border-t border-gray-100"
    >
      {/* FULL-WIDTH PARALLAX BACKGROUND GRAPHIC */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 -top-[20%] -bottom-[20%] w-full h-[140%] pointer-events-none z-0"
      >
        <img
          src="/images/Golden Roadside Adventure.png"
          alt="Golden Roadside Adventure with Taxiyaa Mascot and Cab"
          className="w-full h-full object-cover object-center"
        />
        {/* Modern Frosted Scrim Overlay ensuring high readability while preserving full-width visual */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/96 via-white/90 to-white/70 backdrop-blur-[0.5px]" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mb-12 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-300 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5 text-[#FAB304]" />
            <span>The Taxiya Advantage</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-950 tracking-tight leading-tight">
            WHY RIDERS CHOOSE TAXIYA OVER STANDARD CAB APPS
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 font-medium">
            Designed specifically for outstation journeys and intercity comfort without the typical app cancellations and surge pricing.
          </p>
        </div>

        {/* 4 Frosted Glass Bento Cards Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {bentoCards.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="glass-panel p-6 rounded-3xl border border-gray-200/90 hover:border-amber-400 hover:shadow-2xl transition-all flex flex-col justify-between group shadow-sm relative overflow-hidden"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 group-hover:bg-[#FAB304] group-hover:border-[#FAB304] flex items-center justify-center p-2.5 transition-colors shadow-2xs group-hover:scale-110">
                      <Icon className="w-6 h-6 text-amber-700 group-hover:text-gray-950 transition-colors" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-extrabold text-gray-950 group-hover:text-amber-800 transition-colors mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-amber-700">
                  <div className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 stroke-[3] text-[#FAB304]" />
                    <span>{item.highlight}</span>
                  </div>
                  <Sparkles className="w-3.5 h-3.5 opacity-60" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Floating Trust Strip */}
        <div className="mt-8 glass-panel p-4 rounded-2xl border border-white/80 shadow-md flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-2xs font-bold text-xs">
              ✓
            </div>
            <div>
              <div className="text-xs font-extrabold text-gray-900">Zero Cancellation Assurance</div>
              <div className="text-[11px] text-gray-500">Your cab is 100% confirmed upon booking with instant driver dispatch</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-gray-800">40-Point Vehicle Safety Check</span>
            <span className="text-amber-500">★★★★★</span>
          </div>
        </div>
      </div>
    </section>
  );
}
