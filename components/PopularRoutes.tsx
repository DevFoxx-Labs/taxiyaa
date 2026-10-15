"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { MapPin, Clock, ArrowRight, Zap, ShieldCheck, Compass } from "lucide-react";

interface PopularRoutesProps {
  onOpenBookingModal?: (service?: string) => void;
}

export default function PopularRoutes({ onOpenBookingModal }: PopularRoutesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Parallax transform for the full-width highway background
  const bgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  const [activeFilter, setActiveFilter] = useState("all");

  const routes = [
    {
      title: "Delhi → Agra",
      from: "Delhi NCR",
      to: "Agra (Taj Mahal)",
      category: "north",
      highway: "Yamuna Expressway",
      distance: "233 km",
      duration: "3.5 hrs",
      price: "₹2,399",
      savings: "Save ₹600 vs Taxi Stand",
      slug: "delhi-to-agra-cab",
    },
    {
      title: "Mumbai → Pune",
      from: "Mumbai",
      to: "Pune City",
      category: "west",
      highway: "Mumbai-Pune Expressway",
      distance: "150 km",
      duration: "3 hrs",
      price: "₹2,499",
      savings: "Toll Assistance Included",
      slug: "mumbai-to-pune-cab",
    },
    {
      title: "Bangalore → Mysore",
      from: "Bengaluru",
      to: "Mysore Palace",
      category: "south",
      highway: "Bengaluru-Mysuru Access Hwy",
      distance: "145 km",
      duration: "3 hrs",
      price: "₹2,299",
      savings: "Free Heritage City Stops",
      slug: "bangalore-to-mysore-cab",
    },
    {
      title: "Delhi → Jaipur",
      from: "Delhi NCR",
      to: "Jaipur (Pink City)",
      category: "north",
      highway: "Delhi-Jaipur Super Expressway",
      distance: "280 km",
      duration: "4.5 hrs",
      price: "₹3,499",
      savings: "Sanitized Sedan Assured",
      slug: "delhi-to-jaipur-cab",
    },
    {
      title: "Chennai → Pondicherry",
      from: "Chennai",
      to: "Pondicherry Beach",
      category: "south",
      highway: "East Coast Road (ECR)",
      distance: "155 km",
      duration: "3.5 hrs",
      price: "₹3,599",
      savings: "Scenic Coast Route",
      slug: "chennai-to-pondicherry-cab",
    },
    {
      title: "Hyderabad → Warangal",
      from: "Hyderabad",
      to: "Warangal Fort",
      category: "south",
      highway: "Hyderabad-Warangal NH 163",
      distance: "150 km",
      duration: "3 hrs",
      price: "₹3,299",
      savings: "Temple Tour Special",
      slug: "hyderabad-to-warangal-cab",
    },
    {
      title: "Kolkata → Digha",
      from: "Kolkata",
      to: "Digha Coast",
      category: "east",
      highway: "NH 116B Seaside Corridor",
      distance: "185 km",
      duration: "4 hrs",
      price: "₹3,799",
      savings: "Beachside Drop Included",
      slug: "kolkata-to-digha-cab",
    },
    {
      title: "Ahmedabad → Udaipur",
      from: "Ahmedabad",
      to: "Udaipur Lake City",
      category: "west",
      highway: "NH 48 Golden Quadrilateral",
      distance: "260 km",
      duration: "5 hrs",
      price: "₹3,899",
      savings: "Rajasthan Border Assist",
      slug: "ahmedabad-to-udaipur-cab",
    },
  ];

  const filterTabs = [
    { id: "all", label: "All Popular Routes" },
    { id: "north", label: "North India" },
    { id: "west", label: "West India" },
    { id: "south", label: "South Corridors" },
  ];

  const filteredRoutes =
    activeFilter === "all"
      ? routes
      : routes.filter((r) => r.category === activeFilter);

  return (
    <section
      ref={containerRef}
      id="routes"
      className="relative w-full py-20 sm:py-28 overflow-hidden select-none border-t border-gray-100"
    >
      {/* FULL-WIDTH PARALLAX BACKGROUND GRAPHIC */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -top-[15%] -bottom-[15%] w-full h-[130%] pointer-events-none z-0"
      >
        <img
          src="/images/Sunny Airport Taxi Mascot Arrival.png"
          alt="Sunny Airport Taxi Highway - Popular Routes"
          className="w-full h-full object-cover object-center"
        />
        {/* Frosted Scrim Layer ensuring high contrast and readable text */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/96 via-white/92 to-white/96 backdrop-blur-[1px]" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-300 text-amber-800 text-xs font-bold uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5 text-[#FAB304]" />
              <span>Intercity Express</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-950 tracking-tight">
              POPULAR OUTSTATION ROUTES
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-medium max-w-xl">
              Fixed transparent pricing with zero return trip penalty. Book trusted chauffeurs for all major circuits.
            </p>
          </div>

          {/* 21st.dev Style Animated Filter Switcher */}
          <div className="flex flex-wrap items-center bg-gray-100/90 backdrop-blur-md p-1 rounded-2xl border border-gray-200/60 shadow-xs">
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative px-4 py-2 text-xs font-bold rounded-xl transition-colors cursor-pointer ${
                    isActive ? "text-gray-950 font-black" : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="routeTabIndicator"
                      className="absolute inset-0 bg-[#FAB304] rounded-xl shadow-xs"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 8 Clean Frosted Glass Route Cards (No cropped card images) */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {filteredRoutes.map((route) => (
              <motion.div
                key={route.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="glass-panel rounded-3xl border border-gray-200/90 hover:border-amber-400 hover:shadow-2xl transition-all p-5 flex flex-col justify-between group shadow-xs relative overflow-hidden"
              >
                <div>
                  {/* Top Highway & 1-Way Tag */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-bold text-gray-700 bg-gray-100/90 border border-gray-200/80 px-2.5 py-0.5 rounded-full line-clamp-1">
                      {route.highway}
                    </span>
                    <span className="text-[10px] font-black uppercase tracking-wider text-amber-950 bg-[#FAB304] px-2 py-0.5 rounded-full shadow-2xs flex-shrink-0">
                      1-Way
                    </span>
                  </div>

                  {/* Route Heading */}
                  <h3 className="text-base font-black text-gray-950 group-hover:text-amber-800 transition-colors">
                    {route.title}
                  </h3>

                  {/* Visual Journey Points */}
                  <div className="my-3 p-2.5 rounded-xl bg-gray-50/80 border border-gray-100 text-xs space-y-1.5">
                    <div className="flex items-center gap-2 text-gray-700 font-semibold">
                      <span className="w-2 h-2 rounded-full border-2 border-emerald-500 bg-white" />
                      <span>{route.from}</span>
                    </div>
                    <div className="w-0.5 h-2 bg-gray-300 ml-1" />
                    <div className="flex items-center gap-2 text-gray-900 font-bold">
                      <span className="w-2 h-2 rounded-full bg-amber-500" />
                      <span>{route.to}</span>
                    </div>
                  </div>

                  {/* Distance & Duration Badges */}
                  <div className="flex items-center justify-between text-xs text-gray-500 font-semibold py-1">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-amber-500" />
                      {route.distance}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-amber-500" />
                      {route.duration}
                    </span>
                  </div>

                  <p className="text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-1 rounded-md border border-emerald-100 flex items-center gap-1 mt-2">
                    <ShieldCheck className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                    {route.savings}
                  </p>
                </div>

                {/* Price & Book Action */}
                <div className="pt-4 mt-3 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">
                      All-Inclusive
                    </span>
                    <span className="text-lg font-black text-gray-950">
                      {route.price}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenBookingModal?.(route.title)}
                    className="btn-brand-yellow px-4 py-2 text-xs font-bold rounded-xl shadow-2xs hover:shadow-md transition-all flex items-center gap-1 cursor-pointer"
                  >
                    <span>Book</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
