"use client";

import { motion } from "framer-motion";

export default function FeatureHighlights() {
  const highlights = [
    {
      icon: "/icons/location.svg",
      title: "Pan India Coverage",
      subtitle: "350+ Cities",
    },
    {
      icon: "/icons/car.svg",
      title: "Wide Vehicle Options",
      subtitle: "Hatchback to Tempo Traveller",
    },
    {
      icon: "/icons/tag.svg",
      title: "Transparent Pricing",
      subtitle: "No Hidden Charges",
    },
    {
      icon: "/icons/support.svg",
      title: "24/7 Customer Support",
      subtitle: "We're Always Here",
    },
    {
      icon: "/icons/star.svg",
      title: "Trusted by Thousands",
      subtitle: "4.8★ Customer Rating",
    },
  ];

  const stats = [
    {
      icon: "/icons/users.svg",
      value: "1L+",
      label: "Happy Customers",
    },
    {
      icon: "/icons/shield.svg",
      value: "10K+",
      label: "Verified Drivers",
    },
    {
      icon: "/icons/map.svg",
      value: "200+",
      label: "Cities Covered",
    },
    {
      icon: "/icons/star.svg",
      value: "4.8★",
      label: "Average Rating",
    },
  ];

  return (
    <section className="bg-white pt-6 pb-14 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top 5-Item Highlights Floating Bar */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-4 sm:p-6 -mt-10 sm:-mt-12 mb-14 relative z-30">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-4 divide-y sm:divide-y-0 lg:divide-x divide-gray-100">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className={`flex items-center gap-3.5 pt-3 sm:pt-0 ${
                  idx !== 0 ? "lg:pl-6" : ""
                }`}
              >
                <div className="w-11 h-11 rounded-full bg-[#FAB304]/15 border border-[#FAB304]/30 flex items-center justify-center flex-shrink-0 p-2">
                  <img src={item.icon} alt={item.title} className="w-5 h-5 object-contain" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-gray-900 leading-tight">
                    {item.title}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-gray-500 font-medium mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why Travel With Taxiya Section */}
        <div className="text-center max-w-3xl mx-auto space-y-2 mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-[#D97706]">
            — WHY TRAVEL WITH TAXIYA —
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
            TRUSTED BY 100,000+ TRAVELERS ACROSS INDIA
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-2xl mx-auto">
            From every city street to long outstation journeys, travelers pick Taxiya everyday for safe, comfortable and reliable travel experiences.
          </p>
        </div>

        {/* 4 Stats Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="flex items-center justify-center gap-3.5 p-3 rounded-xl bg-gray-50/70 border border-gray-100"
            >
              <div className="w-10 h-10 rounded-full bg-[#FAB304]/15 border border-[#FAB304]/30 flex items-center justify-center flex-shrink-0 p-2">
                <img src={stat.icon} alt={stat.label} className="w-5 h-5 object-contain" />
              </div>
              <div className="text-left">
                <div className="text-xl sm:text-2xl font-black text-gray-900 leading-none">
                  {stat.value}
                </div>
                <div className="text-xs text-gray-500 font-medium mt-1">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
