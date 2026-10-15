"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { UserCheck, IndianRupee, TrendingUp, ShieldCheck, ArrowRight, Building } from "lucide-react";

interface VendorBannerProps {
  onOpenBookingModal?: (service?: string) => void;
}

export default function VendorBanner({ onOpenBookingModal }: VendorBannerProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Parallax transform for the 100% full-width panoramic vendor graphic
  const bgY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);

  const vendorPerks = [
    { icon: UserCheck, text: "List Your Vehicles Easily" },
    { icon: IndianRupee, text: "Get Bookings from a Wide Customer Base" },
    { icon: TrendingUp, text: "Manage Trips and Earnings Seamlessly" },
    { icon: ShieldCheck, text: "Be a Part of India's Most Trusted Travel Network" },
  ];

  return (
    <section
      ref={sectionRef}
      id="vendor"
      className="relative w-full overflow-hidden py-20 sm:py-28 border-t border-b border-gray-100 min-h-[500px] lg:min-h-[580px] flex items-center select-none bg-white"
    >
      {/* 100% FULL-WIDTH VIEWPORT PARALLAX BACKGROUND GRAPHIC */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 -top-[20%] -bottom-[20%] w-full h-[140%] pointer-events-none z-0"
      >
        <img
          src="/images/ai_vendor_banner.png"
          alt="Taxiyaa Vendor Partner Network - Mascot Beside Commercial Van in Front of Palace"
          className="w-full h-full object-cover object-left md:object-[35%_center]"
        />
        {/* Responsive light scrim protecting right column text while keeping panoramic visual on left/center */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/80 sm:via-white/90 to-white" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-white/40" />
      </motion.div>

      {/* Foreground Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 w-full">
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 lg:col-start-7 space-y-5 bg-white/70 sm:bg-transparent backdrop-blur-xs sm:backdrop-blur-none p-6 sm:p-0 rounded-2xl sm:rounded-none border border-white/50 sm:border-0"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-900 text-xs font-bold">
              <Building className="w-3.5 h-3.5 text-[#FAB304]" />
              <span>Partner Ecosystem</span>
            </div>

            <div className="space-y-1">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-950 tracking-tight leading-tight">
                Are You a Cab Owner
              </h2>
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#FAB304] tracking-tight leading-tight">
                or Travel Operator?
              </h3>
            </div>

            <p className="text-sm sm:text-base font-medium text-gray-700 leading-relaxed max-w-lg">
              Join Taxiyaa as a verified Vendor and expand your business. Get consistent outstation and airport bookings, guaranteed transparent payouts, and complete dispatch tools.
            </p>

            {/* 4 Value Props with Golden Yellow Circular Badges */}
            <div className="space-y-3.5 pt-2">
              {vendorPerks.map((perk, idx) => {
                const Icon = perk.icon;
                return (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#FAB304] flex items-center justify-center flex-shrink-0 text-gray-950 shadow-2xs">
                      <Icon className="w-4 h-4 text-gray-950" />
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-gray-900">
                      {perk.text}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <a
                href="https://wa.me/916392767985?text=Hello%20Taxiyaa!%20I%20am%20a%20cab%20owner%20or%20travel%20operator.%20I%20want%20to%20register%20as%20a%20Vendor."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand-yellow px-8 py-3.5 text-xs sm:text-sm font-bold rounded-full shadow-md hover:shadow-lg transition-all inline-flex items-center gap-2 cursor-pointer text-gray-950"
              >
                <span>Register as a Vendor</span>
                <span className="w-5 h-5 rounded-full bg-black flex items-center justify-center text-white">
                  <ArrowRight className="w-3 h-3 stroke-[3]" />
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
