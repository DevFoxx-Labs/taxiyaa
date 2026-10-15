"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function FeatureHighlights() {
  const highlights = [
    {
      icon: "/icons/location.svg",
      title: "Pan India Coverage",
      subtitle: "350+ Connected Cities",
    },
    {
      icon: "/icons/car.svg",
      title: "Wide Vehicle Options",
      subtitle: "Sedans to Tempo Travellers",
    },
    {
      icon: "/icons/tag.svg",
      title: "Transparent Pricing",
      subtitle: "No Hidden Surcharges",
    },
    {
      icon: "/icons/support.svg",
      title: "24/7 Concierge Support",
      subtitle: "Human Assistance in <30s",
    },
    {
      icon: "/icons/star.svg",
      title: "Top Rated Chauffeurs",
      subtitle: "4.9★ Customer Rating",
    },
  ];

  const stats = [
    {
      icon: "/icons/users.svg",
      value: "100,000+",
      label: "Happy Travelers",
      sublabel: "Across 28 Indian States",
    },
    {
      icon: "/icons/shield.svg",
      value: "10,000+",
      label: "Verified Chauffeurs",
      sublabel: "Background Verified & Trained",
    },
    {
      icon: "/icons/map.svg",
      value: "350+",
      label: "Cities Covered",
      sublabel: "Tier 1, Tier 2 & Hill Stations",
    },
    {
      icon: "/icons/star.svg",
      value: "4.9★",
      label: "Average Rating",
      sublabel: "Over 12,000+ Reviews",
    },
  ];

  return (
    <section className="bg-white pt-6 pb-16 relative z-20 overflow-hidden">
      {/* Background Subtle Grid Texture */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top 5-Item Highlights Floating Bar with 21st.dev Glass & Hover Glow */}
        <div className="glass-panel rounded-2xl shadow-lg border border-gray-200/80 p-5 sm:p-6 -mt-12 sm:-mt-14 mb-14 relative z-30 glow-amber-sm">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-4 divide-y sm:divide-y-0 lg:divide-x divide-gray-100">
            {highlights.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className={`flex items-center gap-3.5 pt-3 sm:pt-0 group cursor-default ${
                  idx !== 0 ? "lg:pl-6" : ""
                }`}
              >
                <div className="w-11 h-11 rounded-xl bg-amber-50 group-hover:bg-[#FAB304]/20 border border-amber-200/80 group-hover:border-[#FAB304] flex items-center justify-center flex-shrink-0 p-2.5 transition-all shadow-2xs">
                  <img src={item.icon} alt={item.title} className="w-5 h-5 object-contain" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-gray-900 group-hover:text-amber-700 transition-colors leading-tight">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-gray-500 font-medium mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Why Travel With Taxiya Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-300 text-amber-800 text-xs font-bold uppercase tracking-wider mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FAB304] animate-pulse" />
            <span>Why Travel With Taxiya</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight">
            TRUSTED BY 100,000+ RIDERS ACROSS INDIA
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-2xl mx-auto font-normal">
            Every day, thousands of commuters, families, and corporate executives choose Taxiya for predictable fares, clean cabs, and verified drivers.
          </p>
        </div>

        {/* 4 Stats Bento Cards with 21st.dev Style Metric Rings */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="relative p-5 rounded-2xl bg-white border border-gray-200/90 hover:border-amber-400/80 shadow-xs hover:shadow-md transition-all group overflow-hidden"
            >
              {/* Subtle Ambient Hover Glow */}
              <div className="absolute -right-8 -top-8 w-24 h-24 bg-[#FAB304]/10 rounded-full blur-xl group-hover:bg-[#FAB304]/25 transition-all" />

              <div className="flex items-start justify-between">
                <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center p-2.5 shadow-2xs group-hover:scale-105 transition-transform">
                  <img src={stat.icon} alt={stat.label} className="w-6 h-6 object-contain" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 group-hover:bg-amber-100 group-hover:text-amber-800 transition-colors">
                  Verified
                </span>
              </div>

              <div className="mt-4">
                <div className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-sm font-bold text-gray-800 mt-1">
                  {stat.label}
                </div>
                <div className="text-xs text-gray-500 font-medium mt-0.5">
                  {stat.sublabel}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
