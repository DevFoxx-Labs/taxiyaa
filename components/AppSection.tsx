"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Star, ShieldCheck, Sparkles, Smartphone, Download } from "lucide-react";

export default function AppSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Parallax transform for full-width lake & mascot scenic graphic
  const bgY = useTransform(scrollYProgress, [0, 1], ["-16%", "16%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 sm:py-28 bg-[#FBFBFA] border-t border-b border-gray-100 select-none overflow-hidden min-h-[560px] lg:min-h-[640px] flex items-center"
    >
      {/* 100% FULL-WIDTH VIEWPORT PARALLAX BACKGROUND GRAPHIC */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 -top-[20%] -bottom-[20%] w-full h-[140%] pointer-events-none z-0"
      >
        <img
          src="/images/ai_app_mascot_lake.png"
          alt="Taxiyaa Mascot Relaxing by Mountain Lake with Travel Backpack"
          className="w-full h-full object-cover object-right md:object-[80%_center]"
        />
        {/* Multilayer gradient scrim protecting foreground typography while letting the panoramic mascot shine */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 sm:via-white/75 to-white/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white" />
      </motion.div>

      {/* Foreground Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Headline, Subtitle, Badges & Perks */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-900 text-xs font-bold backdrop-blur-xs">
              <Smartphone className="w-3.5 h-3.5 text-[#FAB304]" />
              <span>Mobile Experience</span>
            </div>

            <div className="space-y-1.5">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-950 tracking-tight leading-tight">
                Book, Track & Travel
              </h2>
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#FAB304] tracking-tight leading-tight">
                with the Taxiyaa App
              </h3>
            </div>

            <p className="text-sm sm:text-base text-gray-700 font-medium leading-relaxed max-w-lg">
              Download the Taxiyaa app for instant cab dispatch, live vehicle tracking, emergency SOS, zero cancellation penalties, and exclusive member discounts across 200+ Indian cities.
            </p>

            {/* App Store & Play Store Download Badges */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {/* Google Play */}
              <a
                href="https://play.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-black text-white hover:bg-gray-800 transition-all shadow-md group"
              >
                <svg className="w-5 h-5 fill-current text-white group-hover:scale-105 transition-transform" viewBox="0 0 24 24">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a1.996 1.996 0 01-.22-.924V2.738c0-.34.08-.654.22-.924zm11.24 11.24l2.562-2.562-11.7-6.75 9.138 9.312zm0 1.892l-9.138 9.312 11.7-6.75-2.562-2.562zm1.616-1.616l2.973 1.716a1.996 1.996 0 002.001 0l-4.974-2.87-1.157 1.154 1.157 1.154z" />
                </svg>
                <div className="text-left">
                  <div className="text-[9px] uppercase tracking-wider text-gray-400 leading-none">GET IT ON</div>
                  <div className="text-xs font-bold leading-tight text-white">Google Play</div>
                </div>
              </a>

              {/* App Store */}
              <a
                href="https://apple.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-black text-white hover:bg-gray-800 transition-all shadow-md group"
              >
                <svg className="w-5 h-5 fill-current text-white group-hover:scale-105 transition-transform" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.84c.67-.82 1.12-1.95 1-3.08-.96.04-2.13.65-2.81 1.45-.61.7-1.14 1.83-1 2.94 1.07.08 2.14-.49 2.81-1.31z" />
                </svg>
                <div className="text-left">
                  <div className="text-[9px] uppercase tracking-wider text-gray-400 leading-none">Download on the</div>
                  <div className="text-xs font-bold leading-tight text-white">App Store</div>
                </div>
              </a>
            </div>

            {/* Trust Chips */}
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-bold text-gray-700">
              <div className="flex items-center gap-1.5 bg-white/80 backdrop-blur-xs px-3 py-1.5 rounded-full border border-gray-200 shadow-2xs">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span>4.8 Rating (25K+ Reviews)</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/80 backdrop-blur-xs px-3 py-1.5 rounded-full border border-gray-200 shadow-2xs">
                <ShieldCheck className="w-3.5 h-3.5 text-[#FAB304]" />
                <span>100% Verified Drivers</span>
              </div>
            </div>
          </div>

          {/* Center/Right: 3D Smartphone Mockup Floating Over Parallax Landscape */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-end relative">
            {/* Handwritten Slogan Note Floating in Air */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-4 bg-white/80 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/90 shadow-sm text-right"
            >
              <div className="text-gray-900 font-serif italic text-base sm:text-lg font-bold flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#FAB304]" />
                <span>More Journeys, More Memories ✨</span>
              </div>
            </motion.div>

            {/* 3D Phone Container with Subtle Float Animation */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="relative w-64 sm:w-72 rounded-[2.8rem] p-3.5 bg-gray-950 shadow-2xl border-4 border-gray-800"
            >
              {/* Camera Island */}
              <div className="absolute top-5 left-1/2 -translate-x-1/2 w-20 h-4 bg-gray-950 rounded-full z-30" />

              {/* Inner Phone Screen */}
              <div className="rounded-[2.2rem] bg-[#FDFBF7] overflow-hidden pt-7 pb-3 px-3.5 space-y-3 border border-gray-200">
                {/* Phone Header */}
                <div className="flex items-center justify-between pb-1.5 border-b border-gray-100">
                  <span className="text-xs font-black tracking-tight text-gray-950">taxiyaa</span>
                  <span className="text-[10px] font-bold text-gray-500">9:41 AM</span>
                </div>

                {/* Booking Type Tabs in Phone */}
                <div className="flex gap-1 bg-gray-100 p-0.5 rounded-lg text-[9px] font-bold">
                  <span className="bg-[#FAB304] text-gray-950 px-2.5 py-1 rounded-md shadow-2xs">One Way</span>
                  <span className="text-gray-500 px-2 py-1">Round Trip</span>
                  <span className="text-gray-500 px-2 py-1">Airport</span>
                </div>

                {/* Inputs in Phone */}
                <div className="space-y-2 text-[10px]">
                  <div className="p-2 rounded-lg bg-white border border-gray-200 flex items-center gap-2 text-gray-700 shadow-2xs">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="font-medium">New Delhi Railway Stn</span>
                  </div>
                  <div className="p-2 rounded-lg bg-white border border-gray-200 flex items-center gap-2 text-gray-700 shadow-2xs">
                    <span className="w-2 h-2 rounded-full bg-rose-500" />
                    <span className="font-medium">Taj Mahal, Agra</span>
                  </div>
                  <div className="p-2 rounded-lg bg-white border border-gray-200 flex items-center justify-between text-gray-700 shadow-2xs">
                    <span>Sedan (4 Seater)</span>
                    <span className="text-amber-600 font-bold">₹2,499</span>
                  </div>
                </div>

                {/* Confirm Button in Phone */}
                <div className="py-2 rounded-xl bg-[#FAB304] text-center text-[10px] font-black text-gray-950 shadow-xs">
                  Confirm Cab Booking ➔
                </div>

                {/* Live Driver Tracking in Phone */}
                <div className="p-2 rounded-lg bg-white border border-gray-100 flex items-center justify-between text-[9px]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    <span className="font-bold text-gray-800">Driver 4 mins away</span>
                  </div>
                  <span className="text-amber-600 font-bold">DL-1Z-9821</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
