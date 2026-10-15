"use client";

import { motion } from "framer-motion";
import { ShieldCheck, IndianRupee, Car, Headphones } from "lucide-react";

export default function FeatureHighlights() {
  const highlights = [
    {
      icon: ShieldCheck,
      title: "Verified",
      subtitle: "Drivers & Vendors",
    },
    {
      icon: IndianRupee,
      title: "Transparent",
      subtitle: "Pricing",
    },
    {
      icon: Car,
      title: "Wide Range",
      subtitle: "of Vehicles",
    },
    {
      icon: Headphones,
      title: "24/7",
      subtitle: "Customer Support",
    },
  ];

  return (
    <section className="bg-white relative z-20 -mt-7 sm:-mt-8 mb-12 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Floating White Pill Container Exactly Matching Mockup */}
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg border border-gray-100 p-4 sm:p-5 glow-amber-sm">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -2 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className={`flex items-center gap-3 pt-3 sm:pt-0 group ${
                    idx !== 0 ? "sm:pl-6" : ""
                  }`}
                >
                  {/* Golden Yellow Circle Icon */}
                  <div className="w-11 h-11 rounded-full bg-[#FAB304] flex items-center justify-center flex-shrink-0 shadow-2xs group-hover:scale-105 transition-transform text-gray-950 font-black">
                    <Icon className="w-5 h-5 text-gray-950" />
                  </div>

                  {/* Title & Subtitle */}
                  <div>
                    <h4 className="text-xs sm:text-sm font-extrabold text-gray-950 leading-tight">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm font-bold text-gray-800 leading-tight">
                      {item.subtitle}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
