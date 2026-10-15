"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Car, Compass, Plane, Briefcase, Users, Sparkles } from "lucide-react";

interface ServicesProps {
  onOpenBookingModal: (service?: string) => void;
}

export default function Services({ onOpenBookingModal }: ServicesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Parallax transform for the full-width scenic background
  const bgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  const serviceCards = [
    {
      icon: Compass,
      title: "Outstation Cabs",
      tag: "1-Way & Round Trips",
      description: "Intercity cabs with fixed transparent fares and zero return trip penalty.",
      slug: "car-rental-local-outstation",
      features: ["350+ Connected Cities", "Verified Chauffeurs", "Zero Toll Markup"],
    },
    {
      icon: Car,
      title: "Local City Cabs",
      tag: "Flexible Rental",
      description: "Hourly packages for meetings, shopping, city sightseeing and errands.",
      slug: "car-rental-local-outstation",
      features: ["4hr / 8hr / 12hr Packages", "Multiple City Stops", "Chilled AC Comfort"],
    },
    {
      icon: Plane,
      title: "Airport Transfers",
      tag: "Flight-Tracked",
      description: "Reliable airport drops and pickup with 45 mins complimentary wait time.",
      slug: "airport-rental-car-transfer",
      features: ["All Major Airports", "Real-Time Flight Tracking", "Terminal Doorstep Pickup"],
    },
    {
      icon: Briefcase,
      title: "Corporate Travel",
      tag: "B2B Solutions",
      description: "Dedicated account manager, consolidated GST invoicing and executive cars.",
      slug: "corporate-travel-solutions",
      features: ["Consolidated GST Invoicing", "Monthly Account Billing", "Priority Dispatch Desk"],
    },
    {
      icon: Users,
      title: "Tempo Traveller",
      tag: "Group Travel",
      description: "Luxury 12 to 26 seater minibuses and VIP Force Urbanias for family tours.",
      slug: "bus-tempo-traveller-booking",
      features: ["Pushback Recliner Seats", "Dedicated Luggage Carrier", "Experienced Highway Drivers"],
    },
  ];

  return (
    <section
      ref={containerRef}
      id="services"
      className="relative w-full py-20 sm:py-28 overflow-hidden select-none border-t border-gray-100"
    >
      {/* FULL-WIDTH PARALLAX BACKGROUND GRAPHIC */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -top-[15%] -bottom-[15%] w-full h-[130%] pointer-events-none z-0"
      >
        <img
          src="/images/Sunny India Gate Taxi Welcome.png"
          alt="Sunny India Gate Taxi Welcome - Taxiya Services"
          className="w-full h-full object-cover object-center"
        />
        {/* Frosted Scrim Layer ensuring high readability of cards */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF9F5]/96 via-[#FAF9F5]/92 to-[#FAF9F5]/96 backdrop-blur-[1px]" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-300 text-amber-800 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#FAB304]" />
            <span>Tailored Mobility Solutions</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-950 tracking-tight">
            COMPREHENSIVE CAB & TRAVEL SERVICES
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 font-medium max-w-2xl mx-auto">
            From city commutes to cross-country road trips, airport transfers to corporate fleets — Taxiya covers every travel need with perfection.
          </p>
        </div>

        {/* 5 Clean Frosted Glass Cards (No cropped card photos) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {serviceCards.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="glass-panel rounded-3xl border border-gray-200/90 hover:border-amber-400 hover:shadow-2xl transition-all p-5 flex flex-col justify-between group shadow-sm relative overflow-hidden"
              >
                {/* Ambient Hover Glow */}
                <div className="absolute -right-10 -top-10 w-24 h-24 bg-[#FAB304]/10 rounded-full blur-xl group-hover:bg-[#FAB304]/25 transition-all" />

                <div>
                  {/* Top Bar with Icon & Tag */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-amber-50 group-hover:bg-[#FAB304] border border-amber-200 group-hover:border-[#FAB304] flex items-center justify-center p-2.5 transition-colors shadow-2xs group-hover:scale-110">
                      <Icon className="w-6 h-6 text-amber-700 group-hover:text-gray-950 transition-colors" />
                    </div>

                    <span className="text-[10px] font-bold tracking-wide uppercase px-2.5 py-0.5 rounded-full bg-white/90 text-gray-800 border border-gray-200 shadow-2xs">
                      {service.tag}
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="space-y-2">
                    <h3 className="text-base font-extrabold text-gray-950 group-hover:text-amber-800 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed font-normal">
                      {service.description}
                    </p>
                  </div>

                  {/* Micro Features */}
                  <div className="pt-3 mt-3 border-t border-gray-100 space-y-1.5">
                    {service.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-1.5 text-[11px] text-gray-600 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#FAB304] flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-4 mt-2 space-y-2">
                  <button
                    type="button"
                    onClick={() => onOpenBookingModal(service.title)}
                    className="w-full btn-brand-yellow py-2.5 text-xs font-bold tracking-wide uppercase shadow-2xs hover:shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Book Now</span>
                    <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  </button>
                  <Link
                    href={`/services/${service.slug}`}
                    className="block text-center text-[11px] font-bold text-gray-500 hover:text-amber-700 transition-colors py-0.5"
                  >
                    View Details & Rates →
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
