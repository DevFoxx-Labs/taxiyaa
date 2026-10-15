"use client";

import { motion } from "framer-motion";
import { Users, Briefcase } from "lucide-react";

interface FleetProps {
  onOpenBookingModal?: (service?: string) => void;
}

export default function Fleet({ onOpenBookingModal }: FleetProps) {
  const fleetOptions = [
    {
      name: "Hatchback (4 Seater)",
      models: "Swift, i10, Tiago etc.",
      passengers: "4",
      luggage: "2",
      image: "/images/fleet_hatchback_thumb.png",
    },
    {
      name: "Sedan (4 Seater)",
      models: "Dzire, Etios, Ciaz etc.",
      passengers: "4",
      luggage: "3",
      image: "/images/fleet_sedan_thumb.png",
    },
    {
      name: "SUV (6-7 Seater)",
      models: "Innova, Ertiga, Xylo etc.",
      passengers: "6-7",
      luggage: "4",
      image: "/images/fleet_suv_thumb.png",
    },
    {
      name: "Tempo Traveller",
      models: "12, 16, 20 Seater",
      passengers: "12-20",
      luggage: "8+",
      image: "/images/fleet_tempo_thumb.png",
    },
  ];

  return (
    <section id="fleet" className="py-14 sm:py-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-1.5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
            EXPLORE TAXIYA VEHICLE OPTIONS
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-medium">
            Choose from a wide range of well-maintained vehicles for your journey.
          </p>
        </div>

        {/* 4 Vehicle Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {fleetOptions.map((v, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className="bg-white rounded-2xl border border-gray-200 shadow-2xs hover:shadow-md transition-all p-5 flex flex-col justify-between items-center text-center group"
            >
              {/* Vehicle Image */}
              <div className="h-28 w-full flex items-center justify-center p-2 mb-2">
                <img
                  src={v.image}
                  alt={v.name}
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Title & Subtitle */}
              <div className="space-y-1 mb-4 w-full">
                <h3 className="text-sm font-bold text-gray-900 leading-snug">
                  {v.name}
                </h3>
                <p className="text-xs text-gray-500 font-medium">
                  {v.models}
                </p>

                {/* Capacity Badges */}
                <div className="flex items-center justify-center gap-4 pt-2 text-xs font-semibold text-gray-600">
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-gray-400" />
                    <span>{v.passengers}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase className="w-3.5 h-3.5 text-gray-400" />
                    <span>{v.luggage}</span>
                  </span>
                </div>
              </div>

              {/* Full Width Golden Yellow Book Now Button */}
              <button
                type="button"
                onClick={() => onOpenBookingModal?.(v.name)}
                className="w-full btn-brand-yellow py-2 text-xs font-bold shadow-2xs cursor-pointer"
              >
                Book Now
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
