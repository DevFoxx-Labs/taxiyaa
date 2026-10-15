"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Compass, Sparkles } from "lucide-react";

interface ServicesProps {
  onOpenBookingModal: (service?: string) => void;
}

export default function Services({ onOpenBookingModal }: ServicesProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Parallax transform for full-width background graphic
  const bgY = useTransform(scrollYProgress, [0, 1], ["-14%", "14%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);

  const serviceCards = [
    {
      title: "City Rides",
      description: "Quick, safe and reliable rides across your city.",
      badge: "Local",
      icon: "🏙️",
      features: "Point to point • Hourly • Instant dispatch",
      href: "/local-travel-city-tours-airport-transfers",
    },
    {
      title: "Outstation Cabs",
      description: "Comfortable rides to nearby and far destinations.",
      badge: "Intercity",
      icon: "🛣️",
      features: "One-way drops • Round trips • Sanitized fleet",
      href: "/routes",
    },
    {
      title: "Airport Transfers",
      description: "On-time pickups and drop-offs with flight tracking.",
      badge: "24/7 Airport",
      icon: "✈️",
      features: "Zero surge • Terminal pickup • Flight delay buffer",
      href: "/local-travel-city-tours-airport-transfers",
    },
    {
      title: "Tour & Travel",
      description: "Explore India with customized sightseeing packages.",
      badge: "Sightseeing",
      icon: "🌄",
      features: "Multi-day packages • Custom itineraries • Local guide drivers",
      href: "/vacations-holidays-pilgrimage-bus-rental",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative py-20 sm:py-28 bg-[#FBFBFA] border-t border-gray-100 select-none overflow-hidden"
    >
      {/* 100% FULL-WIDTH PARALLAX BACKGROUND GRAPHIC */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 -top-[20%] -bottom-[20%] w-full h-[140%] pointer-events-none z-0"
      >
        <img
          src="/images/ai_travel_your_way_mascot.png"
          alt="Taxiyaa Mascot Waving from Car on Mountain Highway"
          className="w-full h-full object-cover object-right md:object-[75%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 sm:via-white/75 to-white/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Header Row with Parallax Elevation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-900 text-xs font-bold backdrop-blur-xs">
              <Compass className="w-3.5 h-3.5 text-[#FAB304]" />
              <span>Tailored Cab Services</span>
            </div>

            <div className="space-y-1">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-950 tracking-tight leading-none">
                Travel Your Way
              </h2>
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#FAB304] tracking-tight leading-none">
                With Taxiyaa
              </h3>
            </div>

            <p className="text-sm sm:text-base text-gray-700 font-medium leading-relaxed max-w-xl">
              From daily city rides to outstation trips, airport transfers to custom holiday tours — enjoy transparent fixed pricing, verified drivers, and guaranteed comfort on every mile.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenBookingModal?.("Travel Your Way")}
                className="btn-brand-yellow px-7 py-3.5 text-xs sm:text-sm font-bold rounded-full shadow-md hover:shadow-lg transition-all inline-flex items-center gap-2 cursor-pointer text-gray-950"
              >
                <span>Book Your Ride</span>
                <span className="w-5 h-5 rounded-full bg-black flex items-center justify-center text-white">
                  <ArrowRight className="w-3 h-3 stroke-[3]" />
                </span>
              </button>

              <Link
                href="/services"
                className="px-6 py-3.5 text-xs sm:text-sm font-bold rounded-full bg-white/90 hover:bg-white border border-gray-300 text-gray-800 shadow-2xs hover:shadow-sm transition-all inline-flex items-center gap-1.5"
              >
                <span>Explore All Services</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#FAB304]" />
              </Link>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-5 flex justify-start lg:justify-end">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white/80 backdrop-blur-md border border-white/90 rounded-2xl p-4 shadow-sm max-w-xs"
            >
              <div className="text-gray-900 font-serif italic text-base sm:text-lg font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#FAB304]" />
                <span>Explore More Places</span>
                <span className="text-xl text-[#FAB304]">⤵</span>
              </div>
              <p className="text-xs text-gray-600 font-medium mt-1">
                Select a service below to book your verified cab with transparent pricing.
              </p>
            </motion.div>
          </div>
        </div>

        {/* 4 Service Cards Floating Over Full-Width Scenic Background */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceCards.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="bg-white/92 backdrop-blur-md rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-xl hover:bg-white hover:-translate-y-1.5 transition-all p-6 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Card Header: Icon & Badge */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200/60 flex items-center justify-center text-2xl shadow-2xs group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#FAB304]/15 text-amber-950 border border-[#FAB304]/30">
                    {service.badge}
                  </span>
                </div>

                {/* Content */}
                <div className="space-y-1.5">
                  <Link
                    href={service.href}
                    className="text-lg font-black text-gray-950 group-hover:text-amber-800 transition-colors block"
                  >
                    {service.title}
                  </Link>
                  <p className="text-xs text-gray-600 font-medium leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-gray-100 text-[11px] font-medium text-gray-500">
                  {service.features}
                </div>
              </div>

              {/* Bottom Action */}
              <div className="pt-5 flex items-center justify-between">
                <Link
                  href={service.href}
                  className="text-xs font-bold text-gray-800 group-hover:text-[#FAB304] transition-colors"
                >
                  View Details
                </Link>
                <Link
                  href={service.href}
                  className="w-8 h-8 rounded-full bg-[#FAB304] hover:bg-amber-400 flex items-center justify-center text-gray-950 shadow-xs group-hover:scale-110 transition-all cursor-pointer"
                  aria-label={`View ${service.title}`}
                >
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
