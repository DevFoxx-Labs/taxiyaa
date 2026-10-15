"use client";

import { motion } from "framer-motion";

interface ServicesProps {
  onOpenBookingModal: (service?: string) => void;
}

export default function Services({ onOpenBookingModal }: ServicesProps) {
  const serviceCards = [
    {
      title: "Outstation Cabs",
      description: "One-way & round-trip cabs for all your intercity travel needs.",
      image: "/images/Taxiyaa Sunrise Mountain Drive.png",
      slug: "car-rental-local-outstation",
    },
    {
      title: "Local City Cabs",
      description: "Affordable city rides for daily commute, meetings & more.",
      image: "/images/Sunny India Gate Taxi Welcome.png",
      slug: "car-rental-local-outstation",
    },
    {
      title: "Airport Transfers",
      description: "On-time pickup & drop at all major airports.",
      image: "/images/Sunny Airport Taxi Mascot Arrival.png",
      slug: "airport-rental-car-transfer",
    },
    {
      title: "Corporate Travel",
      description: "Reliable travel solution for your business team.",
      image: "/images/Corporate Taxi Arrival with Friendly Mascot.png",
      slug: "corporate-travel-solutions",
    },
    {
      title: "Tempo Traveller",
      description: "Spacious & comfortable travellers for group travel.",
      image: "/images/Scenic Mountain Road Van Adventure.png",
      slug: "bus-tempo-traveller-booking",
    },
  ];

  return (
    <section id="services" className="py-14 sm:py-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-widest text-[#D97706]">
            — OUR SERVICES —
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight">
            COMPREHENSIVE CAB & TRAVEL SERVICES
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-medium max-w-2xl mx-auto">
            From city rides to outstation trips, airport transfers to tour packages — Taxiya has you covered.
          </p>
        </div>

        {/* 5 Cards in a Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {serviceCards.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="bg-white rounded-2xl border border-gray-200 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
            >
              <div>
                {/* Thumbnail Image */}
                <div className="h-36 overflow-hidden bg-gray-100">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Card Body */}
                <div className="p-4 space-y-2">
                  <h3 className="text-sm font-bold text-gray-900 group-hover:text-[#D97706] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Full Width Golden Yellow Book Now Button */}
              <div className="p-4 pt-0">
                <button
                  type="button"
                  onClick={() => onOpenBookingModal(service.title)}
                  className="w-full btn-brand-yellow py-2 text-xs font-bold shadow-2xs cursor-pointer"
                >
                  Book Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
