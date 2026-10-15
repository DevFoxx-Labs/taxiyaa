"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MapPin, Building2, Plane, Sparkles } from "lucide-react";

export default function CityCoverage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  const cities = [
    { name: "Delhi NCR", hub: "IGI T1/T2/T3 Hub", state: "North Hub", cabs: "1,500+ Daily Cabs" },
    { name: "Mumbai", hub: "BOM Airport & Navi", state: "West Hub", cabs: "1,800+ Daily Cabs" },
    { name: "Bangalore", hub: "KIA & Tech Corridor", state: "South Hub", cabs: "1,400+ Daily Cabs" },
    { name: "Hyderabad", hub: "RGI & HITEC City", state: "South Hub", cabs: "1,100+ Daily Cabs" },
    { name: "Chennai", hub: "MAA Airport & OMR", state: "South Hub", cabs: "950+ Daily Cabs" },
    { name: "Kolkata", hub: "CCU & Howrah Link", state: "East Hub", cabs: "900+ Daily Cabs" },
    { name: "Pune", hub: "Hinjawadi & Expy", state: "West Hub", cabs: "1,050+ Daily Cabs" },
    { name: "Jaipur", hub: "Pink City & Heritage", state: "North Hub", cabs: "850+ Daily Cabs" },
  ];

  return (
    <section
      ref={containerRef}
      id="cities"
      className="relative w-full py-20 sm:py-28 overflow-hidden select-none bg-[#FAF9F5] border-t border-gray-100"
    >
      {/* Background Dot Texture */}
      <div className="absolute inset-0 bg-dot-pattern opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-300 text-amber-800 text-xs font-bold uppercase tracking-wider">
            <Building2 className="w-3.5 h-3.5 text-[#FAB304]" />
            <span>Pan-India Mobility Network</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-950 tracking-tight">
            TAXIYA AVAILABLE ACROSS MAJOR METROS & HUBS
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 font-medium">
            Seamless outstation pickups, daily city rides, and airport transfers spanning 350+ cities across India.
          </p>
        </div>

        {/* 8 Clean Frosted Hub Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {cities.map((city, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="glass-panel p-5 rounded-3xl border border-gray-200/90 hover:border-amber-400 hover:shadow-xl transition-all flex flex-col justify-between group cursor-pointer shadow-xs relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center p-2 group-hover:bg-[#FAB304] transition-colors shadow-2xs">
                    <Building2 className="w-5 h-5 text-amber-700 group-hover:text-gray-950 transition-colors" />
                  </div>
                  <span className="text-[10px] font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                    {city.state}
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-gray-950 group-hover:text-amber-800 transition-colors">
                  {city.name}
                </h3>
                <p className="text-xs text-gray-500 font-medium flex items-center gap-1.5 mt-1">
                  <Plane className="w-3.5 h-3.5 text-amber-500" />
                  <span>{city.hub}</span>
                </p>
              </div>

              <div className="pt-4 mt-3 border-t border-gray-100 flex items-center justify-between text-[11px] font-semibold text-emerald-700">
                <span>{city.cabs}</span>
                <span className="text-amber-600 group-hover:translate-x-1 transition-transform">Book →</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Cities Button with 21st.dev Shimmer */}
        <div className="text-center">
          <a
            href="https://wa.me/916392767985?text=Hello%20Taxiya!%20I%20want%20to%20check%20cab%20availability%20in%20my%20city."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-brand-yellow px-8 py-3.5 text-xs sm:text-sm font-bold inline-flex items-center gap-2.5 shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            <MapPin className="w-4 h-4 text-gray-900" />
            <span>Check Availability in Your City</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
