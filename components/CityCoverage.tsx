"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CityCoverage() {
  const cities = [
    { name: "Delhi", image: "/images/city_delhi_thumb.png" },
    { name: "Mumbai", image: "/images/city_mumbai_thumb.png" },
    { name: "Bangalore", image: "/images/city_bangalore_thumb.png" },
    { name: "Hyderabad", image: "/images/city_hyderabad_thumb.png" },
    { name: "Chennai", image: "/images/city_chennai_thumb.png" },
    { name: "Kolkata", image: "/images/city_kolkata_thumb.png" },
    { name: "Pune", image: "/images/city_pune_thumb.png" },
    { name: "Jaipur", image: "/images/city_jaipur_thumb.png" },
  ];

  return (
    <section id="cities" className="py-14 sm:py-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-1.5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
            TAXIYA AVAILABLE ACROSS MAJOR CITIES
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-medium">
            Book cabs in 200+ cities across India.
          </p>
        </div>

        {/* 8 City Cards in Horizontal Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4 mb-8">
          {cities.map((city, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className="bg-white rounded-xl border border-gray-200/90 shadow-2xs hover:shadow-md transition-all overflow-hidden flex flex-col group cursor-pointer text-center"
            >
              <div className="h-20 sm:h-22 overflow-hidden bg-gray-100">
                <img
                  src={city.image}
                  alt={city.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="py-2.5 px-1 bg-white">
                <span className="text-xs font-bold text-gray-800 group-hover:text-[#D97706] transition-colors">
                  {city.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Cities Button */}
        <div className="text-center">
          <button
            type="button"
            className="btn-brand-yellow px-6 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-2 shadow-2xs cursor-pointer"
          >
            <span>View All Cities</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
