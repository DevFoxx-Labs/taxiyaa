"use client";

import { motion } from "framer-motion";

interface PopularRoutesProps {
  onOpenBookingModal?: (service?: string) => void;
}

export default function PopularRoutes({ onOpenBookingModal }: PopularRoutesProps) {
  const routes = [
    {
      title: "Delhi → Agra",
      distance: "233 km • 3.5 hrs",
      price: "₹2,399",
      image: "/images/route_delhi_agra.png",
      slug: "delhi-to-agra-cab",
    },
    {
      title: "Mumbai → Pune",
      distance: "150 km • 3 hrs",
      price: "₹2,499",
      image: "/images/route_mumbai_pune.png",
      slug: "mumbai-to-pune-cab",
    },
    {
      title: "Bangalore → Mysore",
      distance: "145 km • 3 hrs",
      price: "₹2,299",
      image: "/images/route_bangalore_mysore.png",
      slug: "bangalore-to-mysore-cab",
    },
    {
      title: "Delhi → Jaipur",
      distance: "280 km • 5 hrs",
      price: "₹3,499",
      image: "/images/route_delhi_jaipur.png",
      slug: "delhi-to-jaipur-cab",
    },
    {
      title: "Chennai → Pondicherry",
      distance: "155 km • 3.5 hrs",
      price: "₹3,599",
      image: "/images/route_chennai_pondy.png",
      slug: "chennai-to-pondicherry-cab",
    },
    {
      title: "Hyderabad → Warangal",
      distance: "150 km • 3 hrs",
      price: "₹3,299",
      image: "/images/route_hyd_warangal.png",
      slug: "hyderabad-to-warangal-cab",
    },
    {
      title: "Kolkata → Digha",
      distance: "185 km • 4 hrs",
      price: "₹3,799",
      image: "/images/route_kolkata_digha.png",
      slug: "kolkata-to-digha-cab",
    },
    {
      title: "Ahmedabad → Udaipur",
      distance: "260 km • 5 hrs",
      price: "₹3,899",
      image: "/images/route_ahm_udaipur.png",
      slug: "ahmedabad-to-udaipur-cab",
    },
  ];

  return (
    <section id="routes" className="py-14 sm:py-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-1.5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
            POPULAR OUTSTATION ROUTES
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-medium">
            Explore top destinations with comfortable outstation cabs.
          </p>
        </div>

        {/* 8 Cards in 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {routes.map((route, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="bg-white rounded-2xl border border-gray-200 shadow-2xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between group"
            >
              <div>
                {/* Route Thumbnail Image */}
                <div className="h-28 overflow-hidden bg-gray-100">
                  <img
                    src={route.image}
                    alt={route.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Route Info */}
                <div className="p-4 space-y-1">
                  <h3 className="text-sm font-bold text-gray-900 leading-snug group-hover:text-[#D97706] transition-colors">
                    {route.title}
                  </h3>
                  <p className="text-xs text-gray-500 font-medium">
                    {route.distance}
                  </p>
                </div>
              </div>

              {/* Price & Book Now CTA */}
              <div className="p-4 pt-1 flex items-center justify-between border-t border-gray-100 mt-2">
                <div>
                  <span className="text-[10px] text-gray-400 block font-medium">From</span>
                  <span className="text-sm font-extrabold text-gray-900">
                    {route.price}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenBookingModal?.(route.title)}
                  className="btn-brand-yellow px-4 py-1.5 text-xs font-bold shadow-2xs cursor-pointer"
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
