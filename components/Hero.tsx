"use client";

import { useState, useRef } from "react";
import { ShieldCheck, Sparkles, Headphones, MapPin, Calendar, Car, ChevronDown, CheckCircle2, ArrowRight, Star, Clock, Zap, Award } from "lucide-react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

interface HeroProps {
  onOpenBookingModal: (service?: string) => void;
}

export default function Hero({ onOpenBookingModal }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax transform for the full-width background graphic
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const [tripType, setTripType] = useState<"outstation" | "local" | "airport">("outstation");
  const [fromCity, setFromCity] = useState("");
  const [toCity, setToCity] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [cabType, setCabType] = useState("Hatchback (4 Seater)");

  const quickPicks = {
    outstation: ["Agra", "Jaipur", "Pune", "Lonavala", "Dehradun"],
    local: ["8 Hr / 80 Km Package", "12 Hr / 120 Km Package", "City Sightseeing"],
    airport: ["Terminal 3 Departure", "Terminal 1 Arrival", "Airport Express Transfer"],
  };

  const getPerks = () => {
    switch (cabType) {
      case "Sedan (4 Seater)":
        return { rate: "₹12.5/km", perk: "Complimentary Water & AC" };
      case "SUV (6-7 Seater)":
        return { rate: "₹16.5/km", perk: "Spacious Boot & Roof Carrier" };
      case "Tempo Traveller (12-20 Seater)":
        return { rate: "₹24/km", perk: "Pushback Seats & Group Special" };
      default:
        return { rate: "₹10.5/km", perk: "Pocket Friendly & Sanitized" };
    }
  };

  const perks = getPerks();

  const handleSearchCabs = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello Taxiya! 🚖\n\nCab Booking Enquiry:\n- *Trip Type*: ${tripType.toUpperCase()}\n- *From*: ${fromCity || "Enter pickup city"}\n- *To*: ${toCity || (tripType === "outstation" ? "Enter drop city" : "Local Area")}\n- *Travel Date*: ${travelDate || "Today / Upcoming"}\n- *Cab Type*: ${cabType}`;
    window.open(`https://wa.me/916392767985?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-[640px] lg:min-h-[720px] flex items-center overflow-hidden border-b border-gray-100 py-12 lg:py-20 select-none"
    >
      {/* FULL-WIDTH PARALLAX BACKGROUND GRAPHIC */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 -top-[10%] -bottom-[10%] w-full h-[120%] pointer-events-none z-0"
      >
        <img
          src="/images/Taxiyaa at a Sunlit Palace Lake.png"
          alt="Scenic Indian monuments and Taxiyaa travel"
          className="w-full h-full object-cover object-center"
        />
        {/* Modern Frosted Scrim Overlay ensuring high readability while preserving full-width visual */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/88 to-white/75 backdrop-blur-[1px]" />
      </motion.div>

      {/* Modern Ambient Radial Glow */}
      <div className="pointer-events-none absolute top-1/4 left-1/3 w-96 h-96 bg-[#FAB304]/20 rounded-full blur-3xl z-1" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Headline, Trust Pill, Subtitle, Badges & Highlights */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Top Pill Tag: Reliable • Safe • Affordable */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-50/90 backdrop-blur-md border border-amber-300 text-amber-900 text-xs font-bold mb-4 w-fit shadow-xs"
            >
              <span className="w-2 h-2 rounded-full bg-[#FAB304] animate-pulse" />
              <span>Reliable</span>
              <span className="text-amber-400">•</span>
              <span>Safe</span>
              <span className="text-amber-400">•</span>
              <span>Affordable</span>
              <span className="text-amber-400">•</span>
              <span className="text-[#D97706] font-black uppercase">Pan-India</span>
            </motion.div>

            {/* Main Heading Exactly matching image */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-gray-950 tracking-tight leading-[1.12]"
            >
              YOUR TRUSTED <span className="text-[#FAB304] drop-shadow-xs">24/7</span><br />
              CAB & OUTSTATION<br />
              TRAVEL PARTNER
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-4 text-base sm:text-lg text-gray-700 font-medium max-w-xl"
            >
              <span className="text-[#D97706] font-bold italic">Comfortable.</span>{" "}
              Transparent fares with zero surge charges across 350+ cities.
            </motion.p>

            {/* 3 Horizontal Badges with Frosted Glass Styling */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm font-bold text-gray-800"
            >
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/80 backdrop-blur-md border border-gray-200/80 shadow-2xs">
                <span className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center text-[#D97706]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </span>
                <span>Verified Chauffeurs</span>
              </div>

              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/80 backdrop-blur-md border border-gray-200/80 shadow-2xs">
                <span className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center text-[#D97706]">
                  <Sparkles className="w-3.5 h-3.5" />
                </span>
                <span>Sanitized AC Cabs</span>
              </div>

              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/80 backdrop-blur-md border border-gray-200/80 shadow-2xs">
                <span className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center text-[#D97706]">
                  <Headphones className="w-3.5 h-3.5" />
                </span>
                <span>24/7 Human Dispatch</span>
              </div>
            </motion.div>

            {/* Live Trust Metrics Row */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-6 flex flex-wrap items-center gap-4 text-xs font-semibold text-gray-700"
            >
              <div className="flex items-center gap-1.5 bg-amber-50/90 backdrop-blur-md px-3 py-1 rounded-full border border-amber-200">
                <Star className="w-3.5 h-3.5 fill-[#FAB304] text-[#FAB304]" />
                <span className="font-black text-gray-950">4.9/5 Rating</span>
                <span className="text-gray-400">|</span>
                <span className="text-gray-600">12,000+ Reviews</span>
              </div>

              <div className="flex items-center gap-1.5 bg-emerald-50/90 backdrop-blur-md px-3 py-1 rounded-full border border-emerald-200 text-emerald-800">
                <Zap className="w-3.5 h-3.5 text-emerald-600" />
                <span className="font-bold">Avg Arrival: 15 Mins</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Hero Booking Form Card with Modern 21st.dev Glassmorphism */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="w-full max-w-md bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-200/80 p-5 sm:p-7 relative glow-amber"
            >
              {/* Top Segmented Tab Switcher with Framer Motion layoutId */}
              <div className="relative flex items-center bg-gray-100/90 p-1 rounded-xl mb-4">
                {(["outstation", "local", "airport"] as const).map((type) => {
                  const isActive = tripType === type;
                  const label =
                    type === "outstation"
                      ? "Outstation"
                      : type === "local"
                      ? "Local City"
                      : "Airport";
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setTripType(type)}
                      className={`relative flex-1 py-2 text-xs sm:text-sm font-bold rounded-lg transition-colors cursor-pointer z-10 ${
                        isActive ? "text-gray-950 font-black" : "text-gray-600 hover:text-gray-900"
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="heroTabIndicator"
                          className="absolute inset-0 bg-[#FAB304] rounded-lg shadow-xs"
                          transition={{ type: "spring", stiffness: 450, damping: 32 }}
                        />
                      )}
                      <span className="relative z-10">{label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Booking Form */}
              <form onSubmit={handleSearchCabs} className="space-y-3.5">
                {/* From Input */}
                <div>
                  <label className="block text-[11px] font-bold text-gray-600 uppercase mb-1">
                    Pickup Location
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-500" />
                    <input
                      type="text"
                      value={fromCity}
                      onChange={(e) => setFromCity(e.target.value)}
                      placeholder="Enter pickup city or landmark"
                      className="w-full pl-9 pr-3 py-2.5 text-xs sm:text-sm font-medium bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-[#FAB304] focus:ring-2 focus:ring-[#FAB304]/30 transition-all text-gray-900 placeholder-gray-400"
                    />
                  </div>
                </div>

                {/* To Input with Quick-Pick Suggestions */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-[11px] font-bold text-gray-600 uppercase">
                      Drop Destination
                    </label>
                    <span className="text-[10px] text-amber-600 font-semibold">Quick picks</span>
                  </div>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={toCity}
                      onChange={(e) => setToCity(e.target.value)}
                      placeholder={
                        tripType === "outstation"
                          ? "Enter drop city (e.g. Agra, Jaipur)"
                          : tripType === "airport"
                          ? "Airport Terminal (e.g. T1 / T2 / T3)"
                          : "Local area or full-day package"
                      }
                      className="w-full pl-9 pr-3 py-2.5 text-xs sm:text-sm font-medium bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-[#FAB304] focus:ring-2 focus:ring-[#FAB304]/30 transition-all text-gray-900 placeholder-gray-400"
                    />
                  </div>

                  {/* Interactive Quick Pick Chips */}
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {quickPicks[tripType].map((city, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setToCity(city)}
                        className={`text-[10px] px-2 py-0.5 rounded-md border transition-all cursor-pointer ${
                          toCity === city
                            ? "bg-amber-100 border-[#FAB304] text-amber-900 font-bold"
                            : "bg-gray-50 hover:bg-amber-50/60 border-gray-200 text-gray-600 hover:text-gray-900"
                        }`}
                      >
                        + {city}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Travel Date */}
                <div>
                  <label className="block text-[11px] font-bold text-gray-600 uppercase mb-1">
                    Travel Date & Time
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 text-xs sm:text-sm font-medium bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-[#FAB304] focus:ring-2 focus:ring-[#FAB304]/30 transition-all text-gray-900"
                    />
                  </div>
                </div>

                {/* Cab Type Dropdown */}
                <div>
                  <label className="block text-[11px] font-bold text-gray-600 uppercase mb-1">
                    Vehicle Category
                  </label>
                  <div className="relative">
                    <Car className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <select
                      value={cabType}
                      onChange={(e) => setCabType(e.target.value)}
                      className="w-full pl-9 pr-8 py-2.5 text-xs sm:text-sm font-semibold bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-[#FAB304] focus:ring-2 focus:ring-[#FAB304]/30 transition-all text-gray-900 appearance-none cursor-pointer"
                    >
                      <option value="Hatchback (4 Seater)">Hatchback (4 Seater) — Swift, i10</option>
                      <option value="Sedan (4 Seater)">Sedan (4 Seater) — Dzire, Etios, Ciaz</option>
                      <option value="SUV (6-7 Seater)">SUV (6-7 Seater) — Innova, Ertiga</option>
                      <option value="Tempo Traveller (12-20 Seater)">Tempo Traveller (12-20 Seater)</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                {/* Live Rate & Perk Micro-Strip */}
                <div className="p-2.5 rounded-xl bg-amber-50/80 border border-amber-200/80 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
                    <span className="font-bold text-gray-900">{perks.rate}</span>
                    <span className="text-[11px] text-gray-600">• {perks.perk}</span>
                  </div>
                  <span className="text-[10px] font-bold uppercase text-[#D97706]">Zero Surge</span>
                </div>

                {/* Big Golden Yellow Search Cabs Button with Modern Shimmer */}
                <button
                  type="submit"
                  className="w-full mt-2 btn-brand-yellow animate-shimmer py-3.5 text-sm font-bold tracking-wide uppercase shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Search & Calculate Fare</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
