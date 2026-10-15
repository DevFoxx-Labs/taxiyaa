"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Briefcase, Sparkles, Check, ArrowRight, ShieldCheck, Fuel } from "lucide-react";

interface FleetProps {
  onOpenBookingModal?: (service?: string) => void;
}

export default function Fleet({ onOpenBookingModal }: FleetProps) {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

  const fleetOptions = [
    {
      id: "hatchback",
      name: "Hatchback",
      badge: "Budget Friendly",
      models: "Maruti Swift, Hyundai Grand i10, Tata Tiago",
      passengers: "4 Passengers",
      luggage: "2 Bags",
      rate: "From ₹10.5/km",
      features: ["Chilled AC", "Clean Interiors", "Best for Solo/Couples"],
      image: "/images/fleet_hatchback_thumb.png",
    },
    {
      id: "sedan",
      name: "Executive Sedan",
      badge: "Most Popular",
      models: "Maruti Dzire, Toyota Etios, Honda Amaze",
      passengers: "4 Passengers",
      luggage: "3 Bags",
      rate: "From ₹12.5/km",
      features: ["Large Boot Space", "Pushback Comfort", "Ideal for Family Trips"],
      image: "/images/fleet_sedan_thumb.png",
    },
    {
      id: "suv",
      name: "Spacious SUV",
      badge: "Family & Highway",
      models: "Maruti Ertiga, Toyota Innova Crysta, Kia Carens",
      passengers: "6-7 Passengers",
      luggage: "4 Bags",
      rate: "From ₹16.5/km",
      features: ["Captain Seats Option", "Roof Carrier Available", "High Ground Clearance"],
      image: "/images/fleet_suv_thumb.png",
    },
    {
      id: "tempo",
      name: "Tempo Traveller",
      badge: "Group Expeditions",
      models: "Force Traveller, 12, 17, 20 & 26 Seater VIP",
      passengers: "12-26 Passengers",
      luggage: "8+ Bags",
      rate: "From ₹24/km",
      features: ["VIP Recliner Seats", "Dedicated Chauffeur", "Ample Luggage Bay"],
      image: "/images/fleet_tempo_thumb.png",
    },
  ];

  return (
    <section id="fleet" className="py-16 sm:py-24 bg-white border-t border-gray-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-300 text-amber-800 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#FAB304]" />
            <span>Well-Maintained Certified Fleet</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight">
            EXPLORE TAXIYA VEHICLE OPTIONS
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-medium">
            Choose from a wide range of spotless, sanitized vehicles operated by professional chauffeurs.
          </p>
        </div>

        {/* 4 Vehicle Cards Grid in Modern 21st.dev Style */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {fleetOptions.map((v, idx) => (
            <motion.div
              key={v.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="bg-white rounded-2xl border border-gray-200/90 hover:border-amber-400 hover:shadow-xl transition-all p-5 flex flex-col justify-between group relative overflow-hidden shadow-xs"
            >
              {/* Top Badge */}
              <div className="flex items-center justify-between w-full mb-3">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200">
                  {v.badge}
                </span>
                <span className="text-xs font-black text-gray-900">{v.rate}</span>
              </div>

              {/* Vehicle Image with Floating Glow */}
              <div className="h-32 w-full flex items-center justify-center p-2 mb-2 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-amber-50/40 rounded-xl -z-10 group-hover:to-amber-100/50 transition-colors" />
                <img
                  src={v.image}
                  alt={v.name}
                  className="max-h-full max-w-full object-contain group-hover:scale-108 transition-transform duration-500"
                />
              </div>

              {/* Details */}
              <div className="space-y-2 mb-4 w-full">
                <div>
                  <h3 className="text-base font-extrabold text-gray-900 group-hover:text-amber-700 transition-colors">
                    {v.name}
                  </h3>
                  <p className="text-xs text-gray-500 font-medium line-clamp-1">
                    {v.models}
                  </p>
                </div>

                {/* Capacity Badges */}
                <div className="flex items-center justify-between py-2 border-y border-gray-100 text-xs font-semibold text-gray-700">
                  <span className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-amber-500" />
                    <span>{v.passengers}</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-amber-500" />
                    <span>{v.luggage}</span>
                  </span>
                </div>

                {/* Features list */}
                <div className="space-y-1 pt-1">
                  {v.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-1.5 text-[11px] text-gray-600">
                      <Check className="w-3 h-3 text-[#FAB304] stroke-[3] flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Full Width Golden Yellow Book Now Button */}
              <button
                type="button"
                onClick={() => onOpenBookingModal?.(v.name)}
                className="w-full btn-brand-yellow py-2.5 text-xs font-bold uppercase tracking-wider shadow-2xs hover:shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Select & Book</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
