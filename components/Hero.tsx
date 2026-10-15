"use client";

import { useState } from "react";
import { ShieldCheck, Sparkles, Headphones, MapPin, Calendar, Car, ChevronDown, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

interface HeroProps {
  onOpenBookingModal: (service?: string) => void;
}

export default function Hero({ onOpenBookingModal }: HeroProps) {
  const [tripType, setTripType] = useState<"outstation" | "local" | "airport">("outstation");
  const [fromCity, setFromCity] = useState("");
  const [toCity, setToCity] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [cabType, setCabType] = useState("Hatchback (4 Seater)");

  const handleSearchCabs = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello Taxiya! 🚖\n\nCab Booking Enquiry:\n- *Trip Type*: ${tripType.toUpperCase()}\n- *From*: ${fromCity || "Enter pickup city"}\n- *To*: ${toCity || (tripType === "outstation" ? "Enter drop city" : "Local Area")}\n- *Travel Date*: ${travelDate || "Today / Upcoming"}\n- *Cab Type*: ${cabType}`;
    window.open(`https://wa.me/916392767985?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <section className="relative min-h-[580px] lg:min-h-[640px] flex items-center bg-[#FDFBF7] overflow-hidden border-b border-gray-100 py-10 lg:py-16">
      {/* Background Scenic Landscape & Monuments Overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-25 sm:opacity-30">
        <img
          src="/images/Taxiyaa at a Sunlit Palace Lake.png"
          alt="Scenic Indian monuments and highway travel"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FDFBF7] via-[#FDFBF7]/90 to-[#FDFBF7]/70" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Headline, Trust Pill, Subtitle, Badges & Hero Car */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Top Pill Tag: Reliable • Safe • Affordable */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-50 border border-amber-300 text-amber-800 text-xs font-semibold mb-4 w-fit shadow-2xs"
            >
              <span>Reliable</span>
              <span className="text-amber-400">•</span>
              <span>Safe</span>
              <span className="text-amber-400">•</span>
              <span>Affordable</span>
            </motion.div>

            {/* Main Heading Exactly matching image:
                YOUR TRUSTED 24/7
                CAB & OUTSTATION
                TRAVEL PARTNER */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-[1.15]"
            >
              YOUR TRUSTED <span className="text-[#FAB304]">24/7</span><br />
              CAB & OUTSTATION<br />
              TRAVEL PARTNER
            </motion.h1>

            {/* Subtitle: Comfortable. Transparent. Pan-India. */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-3 text-sm sm:text-base text-gray-700 font-medium"
            >
              <span className="text-[#D97706] font-bold italic">Comfortable.</span>{" "}
              Transparent. Pan-India.
            </motion.p>

            {/* 3 Horizontal Badges: Verified Drivers • Clean Vehicles • 24/7 Support */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-4 flex flex-wrap items-center gap-3 sm:gap-6 text-xs sm:text-sm font-semibold text-gray-800"
            >
              <div className="flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center text-[#D97706]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </span>
                <span>Verified Drivers</span>
              </div>
              <span className="text-gray-300 hidden sm:inline">•</span>
              <div className="flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center text-[#D97706]">
                  <Sparkles className="w-3.5 h-3.5" />
                </span>
                <span>Clean Vehicles</span>
              </div>
              <span className="text-gray-300 hidden sm:inline">•</span>
              <div className="flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center text-[#D97706]">
                  <Headphones className="w-3.5 h-3.5" />
                </span>
                <span>24/7 Support</span>
              </div>
            </motion.div>

            {/* Hero Car & Mascot Illustration with Taxiyaa branding */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-6 relative max-w-md sm:max-w-lg rounded-2xl overflow-hidden border border-amber-200/60 shadow-md group bg-white"
            >
              <img
                src="/images/Taxiyaa at a Sunlit Palace Lake.png"
                alt="Taxiyaa Outstation Cab with Friendly Mascot"
                className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500"
              />
            </motion.div>
          </div>

          {/* Right Column: Hero Booking Form Card Exactly as reference */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 p-5 sm:p-6"
            >
              {/* Top Segmented Tab Switcher: Outstation | Local | Airport */}
              <div className="flex items-center bg-gray-100 p-1 rounded-xl mb-5">
                <button
                  type="button"
                  onClick={() => setTripType("outstation")}
                  className={`flex-1 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all ${
                    tripType === "outstation"
                      ? "bg-[#FAB304] text-gray-900 shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  Outstation
                </button>
                <button
                  type="button"
                  onClick={() => setTripType("local")}
                  className={`flex-1 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all ${
                    tripType === "local"
                      ? "bg-[#FAB304] text-gray-900 shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  Local
                </button>
                <button
                  type="button"
                  onClick={() => setTripType("airport")}
                  className={`flex-1 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all ${
                    tripType === "airport"
                      ? "bg-[#FAB304] text-gray-900 shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  Airport
                </button>
              </div>

              {/* Booking Form */}
              <form onSubmit={handleSearchCabs} className="space-y-3.5">
                {/* From Input */}
                <div>
                  <label className="block text-[11px] font-bold text-gray-600 uppercase mb-1">
                    From
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={fromCity}
                      onChange={(e) => setFromCity(e.target.value)}
                      placeholder="Enter pickup city"
                      className="w-full pl-9 pr-3 py-2.5 text-xs sm:text-sm font-medium bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-[#FAB304] focus:ring-2 focus:ring-[#FAB304]/20 transition-all text-gray-900 placeholder-gray-400"
                    />
                  </div>
                </div>

                {/* To Input */}
                <div>
                  <label className="block text-[11px] font-bold text-gray-600 uppercase mb-1">
                    To
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={toCity}
                      onChange={(e) => setToCity(e.target.value)}
                      placeholder={tripType === "outstation" ? "Enter drop city" : tripType === "airport" ? "Airport Terminal (T1/T2)" : "Local destination / 8hr package"}
                      className="w-full pl-9 pr-3 py-2.5 text-xs sm:text-sm font-medium bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-[#FAB304] focus:ring-2 focus:ring-[#FAB304]/20 transition-all text-gray-900 placeholder-gray-400"
                    />
                  </div>
                </div>

                {/* Travel Date */}
                <div>
                  <label className="block text-[11px] font-bold text-gray-600 uppercase mb-1">
                    Travel Date
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 text-xs sm:text-sm font-medium bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-[#FAB304] focus:ring-2 focus:ring-[#FAB304]/20 transition-all text-gray-900"
                    />
                  </div>
                </div>

                {/* Cab Type Dropdown */}
                <div>
                  <label className="block text-[11px] font-bold text-gray-600 uppercase mb-1">
                    Cab Type
                  </label>
                  <div className="relative">
                    <Car className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <select
                      value={cabType}
                      onChange={(e) => setCabType(e.target.value)}
                      className="w-full pl-9 pr-8 py-2.5 text-xs sm:text-sm font-semibold bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-[#FAB304] focus:ring-2 focus:ring-[#FAB304]/20 transition-all text-gray-900 appearance-none cursor-pointer"
                    >
                      <option value="Hatchback (4 Seater)">Hatchback (4 Seater)</option>
                      <option value="Sedan (4 Seater)">Sedan (4 Seater - Dzire / Etios)</option>
                      <option value="SUV (6-7 Seater)">SUV (6-7 Seater - Ertiga / Innova)</option>
                      <option value="Tempo Traveller (12-20 Seater)">Tempo Traveller (12-20 Seater)</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                {/* Big Golden Yellow Search Cabs Button */}
                <button
                  type="submit"
                  className="w-full mt-2 btn-brand-yellow py-3 text-sm font-bold tracking-wide uppercase shadow-md cursor-pointer"
                >
                  Search Cabs
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
