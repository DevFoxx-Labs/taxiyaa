"use client";

import { useRef } from "react";
import Link from "next/link";
import { Users, Briefcase, ChevronLeft, ChevronRight, ArrowRight, Car } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

interface FleetProps {
  onOpenBookingModal?: (service?: string) => void;
}

export default function Fleet({ onOpenBookingModal }: FleetProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Parallax transform for full-width highway landscape backdrop
  const bgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  const vehicles = [
    {
      name: "Hatchback",
      passengers: 4,
      luggage: 2,
      image: "/images/ai_vehicle_hatchback.png",
      tag: "Best for Solo & Couples",
      href: "/hire-car-on-rent-suv-on-rent",
    },
    {
      name: "Sedan",
      passengers: 4,
      luggage: 3,
      image: "/images/ai_vehicle_sedan.png",
      tag: "Most Popular for Families",
      href: "/hire-car-on-rent-suv-on-rent",
    },
    {
      name: "SUV",
      passengers: 6,
      luggage: 4,
      image: "/images/ai_vehicle_suv.png",
      tag: "Ideal for Long Road Trips",
      href: "/hire-car-on-rent-suv-on-rent",
    },
    {
      name: "Tempo Traveller",
      passengers: 12,
      luggage: 8,
      image: "/images/ai_vehicle_tempo.png",
      tag: "Best for Large Groups",
      href: "/hire-tempo-traveller-on-rent",
    },
    {
      name: "Luxury Cars",
      passengers: 4,
      luggage: 3,
      image: "/images/ai_vehicle_luxury.png",
      tag: "Executive & VIP Travel",
      href: "/hire-luxury-cars-luxury-suvs-luxury-vans-on-rent",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="fleet"
      className="relative py-20 sm:py-28 bg-[#FBFBFA] border-t border-gray-100 select-none overflow-hidden"
    >
      {/* 100% FULL-WIDTH VIEWPORT PARALLAX BACKGROUND GRAPHIC */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 -top-[20%] -bottom-[20%] w-full h-[140%] pointer-events-none z-0"
      >
        <img
          src="/images/Taxiyaa Sunrise Mountain Drive.png"
          alt="Taxiyaa Highway Fleet Route"
          className="w-full h-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-white" />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-900 text-xs font-bold mb-3 backdrop-blur-xs">
              <Car className="w-3.5 h-3.5 text-[#FAB304]" />
              <span>Sanitized &amp; Verified Fleet</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-950 tracking-tight leading-tight">
              Choose the <span className="text-[#FAB304]">Right Vehicle</span>
              <br />
              for Your Journey
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-medium mt-1.5 max-w-lg">
              A comprehensive selection of commercial passenger vehicles, from budget hatchbacks to 26-seater Maharaja Tempo Travellers and Volvo coaches.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/services"
              className="text-xs font-bold text-amber-950 bg-white/95 hover:bg-amber-50 border border-amber-200 px-5 py-2.5 rounded-full transition-all inline-flex items-center gap-1.5 cursor-pointer shadow-2xs hover:shadow-sm"
            >
              <span>View All Fleet &amp; Services</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#FAB304]" />
            </Link>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                className="w-8 h-8 rounded-full border border-gray-200 bg-white hover:bg-gray-100 flex items-center justify-center text-gray-600 transition-colors cursor-pointer shadow-2xs"
                aria-label="Previous vehicles"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                className="w-8 h-8 rounded-full border border-gray-200 bg-white hover:bg-gray-100 flex items-center justify-center text-gray-600 transition-colors cursor-pointer shadow-2xs"
                aria-label="Next vehicles"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 5 Vehicle Cards in a Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {vehicles.map((v, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="bg-white/92 backdrop-blur-md rounded-2xl border border-gray-200/90 shadow-2xs hover:shadow-xl hover:border-amber-400 hover:bg-white transition-all p-4 sm:p-5 flex flex-col justify-between items-center text-center group"
            >
              {/* Clean White Car Studio Photograph */}
              <Link href={v.href} className="w-full aspect-[4/3] flex items-center justify-center overflow-hidden mb-3 block">
                <img
                  src={v.image}
                  alt={`Taxiyaa ${v.name}`}
                  className="max-h-24 sm:max-h-28 w-auto object-contain group-hover:scale-108 transition-transform duration-300"
                />
              </Link>

              {/* Title & Specs */}
              <div className="w-full space-y-1">
                <Link
                  href={v.href}
                  className="text-sm sm:text-base font-extrabold text-gray-950 group-hover:text-amber-800 transition-colors block"
                >
                  {v.name}
                </Link>

                <div className="flex items-center justify-center gap-3 text-[11px] text-gray-500 font-semibold pt-1">
                  <span className="flex items-center gap-1">
                    <Users className="w-3 h-3 text-[#FAB304]" />
                    {v.passengers}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Briefcase className="w-3 h-3 text-[#FAB304]" />
                    {v.luggage} Bags
                  </span>
                </div>

                <div className="text-[10px] text-amber-900/80 font-medium pt-1">
                  {v.tag}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="w-full pt-3 mt-2 border-t border-gray-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onOpenBookingModal?.(v.name)}
                  className="text-[11px] font-bold text-gray-500 hover:text-gray-900 cursor-pointer"
                >
                  Book
                </button>
                <Link
                  href={v.href}
                  className="text-[11px] font-bold text-[#B45309] hover:text-amber-800 flex items-center gap-1 transition-colors"
                >
                  <span>Details</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
