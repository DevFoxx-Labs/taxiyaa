"use client";

import { useState, useRef } from "react";
import { MapPin, Calendar, Users, ArrowRight, ArrowLeftRight, Car, RefreshCw, Plane, Clock } from "lucide-react";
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

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const [tripType, setTripType] = useState<"oneway" | "roundtrip" | "airport" | "hourly">("oneway");
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [passengers, setPassengers] = useState("1 Passenger");

  const handleSwap = () => {
    const temp = pickup;
    setPickup(drop);
    setDrop(temp);
  };

  const handleSearchCabs = (e: React.FormEvent) => {
    e.preventDefault();
    const typeLabel =
      tripType === "oneway"
        ? "One Way"
        : tripType === "roundtrip"
        ? "Round Trip"
        : tripType === "airport"
        ? "Airport Transfer"
        : "Hourly Rental";

    const text = `Hello Taxiyaa! 🚖\n\nCab Booking Enquiry:\n- *Trip Type*: ${typeLabel}\n- *Pickup*: ${pickup || "Enter pickup"}\n- *Drop*: ${drop || "Enter drop"}\n- *Travel Date*: ${travelDate || "Today / Upcoming"}\n- *Passengers*: ${passengers}`;
    window.open(`https://wa.me/916392767985?text=${encodeURIComponent(text)}`, "_blank");
  };

  const tabs = [
    { id: "oneway", label: "One Way", icon: Car },
    { id: "roundtrip", label: "Round Trip", icon: RefreshCw },
    { id: "airport", label: "Airport", icon: Plane },
    { id: "hourly", label: "Hourly Rental", icon: Clock },
  ];

  return (
    <section
      ref={containerRef}
      id="booking"
      className="relative min-h-[660px] lg:min-h-[740px] flex items-center overflow-hidden border-b border-gray-100 py-12 lg:py-16 select-none bg-white"
    >
      {/* FULL-WIDTH HIGH-RESOLUTION AIRPORT MASCOT BACKGROUND */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 -top-[15%] -bottom-[15%] w-full h-[130%] pointer-events-none z-0"
      >
        <img
          src="/images/Sunny Airport Taxi Mascot Arrival.png"
          alt="Taxiyaa Airport Transfer - Mascot Waving by White Cab with Plane in Sky"
          className="w-full h-full object-cover object-right md:object-center"
        />
        {/* Soft light gradient scrim on the left for text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 sm:via-white/70 to-transparent" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-xl lg:max-w-2xl">
          {/* Main Headline Exactly as in Mockup:
              Your Journey
              Our Priority (in golden yellow) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-1 mb-3"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-950 tracking-tight leading-none">
              Your Journey
            </h1>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#FAB304] tracking-tight leading-none">
              Our Priority
            </h2>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-sm sm:text-base font-medium text-gray-700 leading-relaxed max-w-lg mb-6"
          >
            Cabs for city rides, outstation trips, airport transfers and custom travel. Safe. Reliable. Affordable.
          </motion.p>

          {/* Booking Card Container Exactly matching mockup */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl border border-gray-200/90 p-4 sm:p-6 glow-amber-sm max-w-xl"
          >
            {/* 4 Segmented Tabs at Top: One Way | Round Trip | Airport | Hourly Rental */}
            <div className="flex items-center gap-1.5 sm:gap-2 mb-5 overflow-x-auto pb-1 no-scrollbar">
              {tabs.map((tab) => {
                const isActive = tripType === tab.id;
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setTripType(tab.id as any)}
                    className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-bold rounded-full transition-all flex items-center gap-1.5 flex-shrink-0 cursor-pointer ${
                      isActive
                        ? "bg-[#FAB304] text-gray-950 shadow-xs"
                        : "bg-gray-100 text-gray-600 hover:text-gray-900 hover:bg-gray-200/80"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* 2x2 Form Input Grid */}
            <form onSubmit={handleSearchCabs} className="space-y-3">
              {/* Row 1: Pickup Location | Swap | Drop Location */}
              <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                {/* Pickup Location */}
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-amber-500">
                    <MapPin className="w-4 h-4 text-amber-500" />
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  </div>
                  <input
                    type="text"
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    placeholder="Pickup Location"
                    className="w-full pl-10 pr-3 py-2.5 text-xs sm:text-sm font-medium bg-gray-50/80 hover:bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FAB304] focus:ring-2 focus:ring-[#FAB304]/30 transition-all text-gray-900 placeholder-gray-400"
                  />
                </div>

                {/* Swap Icon Button on desktop */}
                <button
                  type="button"
                  onClick={handleSwap}
                  className="hidden sm:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-white border border-gray-200 shadow-xs items-center justify-center text-gray-500 hover:text-gray-900 hover:scale-105 transition-all cursor-pointer"
                  aria-label="Swap pickup and drop"
                >
                  <ArrowLeftRight className="w-3 h-3" />
                </button>

                {/* Drop Location */}
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-gray-400">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-400" />
                  </div>
                  <input
                    type="text"
                    value={drop}
                    onChange={(e) => setDrop(e.target.value)}
                    placeholder="Drop Location"
                    className="w-full pl-10 pr-3 py-2.5 text-xs sm:text-sm font-medium bg-gray-50/80 hover:bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FAB304] focus:ring-2 focus:ring-[#FAB304]/30 transition-all text-gray-900 placeholder-gray-400"
                  />
                </div>
              </div>

              {/* Row 2: Travel Date | Passengers Dropdown */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                {/* Travel Date */}
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 text-xs sm:text-sm font-medium bg-gray-50/80 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FAB304] focus:ring-2 focus:ring-[#FAB304]/30 transition-all text-gray-900"
                  />
                </div>

                {/* Passengers */}
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <select
                    value={passengers}
                    onChange={(e) => setPassengers(e.target.value)}
                    className="w-full pl-9 pr-8 py-2.5 text-xs sm:text-sm font-medium bg-gray-50/80 border border-gray-200 rounded-xl focus:outline-none focus:border-[#FAB304] focus:ring-2 focus:ring-[#FAB304]/30 transition-all text-gray-900 appearance-none cursor-pointer"
                  >
                    <option value="1 Passenger">1 Passenger</option>
                    <option value="2 Passengers">2 Passengers</option>
                    <option value="3 Passengers">3 Passengers</option>
                    <option value="4 Passengers">4 Passengers</option>
                    <option value="5+ Passengers">5+ Passengers (SUV / Van)</option>
                  </select>
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none text-xs">
                    ▾
                  </span>
                </div>
              </div>

              {/* Big Golden Yellow Search Button Exactly as in Mockup */}
              <button
                type="submit"
                className="w-full mt-2 btn-brand-yellow py-3.5 text-sm sm:text-base font-bold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer text-gray-950"
              >
                <span>Search Cabs</span>
                <span className="w-5 h-5 rounded-full bg-black flex items-center justify-center text-white">
                  <ArrowRight className="w-3 h-3 stroke-[3]" />
                </span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
