"use client";

import Link from "next/link";
import { MapPin, Plane, ArrowRight, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function CityHubsSection() {
  const cities = [
    {
      name: "Delhi NCR",
      slug: "delhi",
      region: "North India Hub",
      tagline: "Capital Fleet Network & Taj Expressway",
      airport: "Delhi IGI Airport (T1, T2, T3)",
      fare: "From ₹12/km",
      image: "/images/delhi_city.jpg",
    },
    {
      name: "Mumbai",
      slug: "mumbai",
      region: "West India Hub",
      tagline: "Financial Capital & Samruddhi Expressway",
      airport: "Mumbai CSMIA Airport (T1 & T2)",
      fare: "From ₹13/km",
      image: "/images/mumbai_city.jpg",
    },
    {
      name: "Pune",
      slug: "pune",
      region: "Maharashtra Tech Hub",
      tagline: "IT Parks, Hinjewadi & Western Ghats",
      airport: "Pune International Airport (PNQ)",
      fare: "From ₹12/km",
      image: "/images/pune_city.jpg",
    },
    {
      name: "Gurugram",
      slug: "gurugram",
      region: "Corporate NCR Hub",
      tagline: "Cyber City & Golf Course Road Fleets",
      airport: "Delhi IGI Airport Express (15 mins)",
      fare: "From ₹12/km",
      image: "/images/delhi_city.jpg",
    },
    {
      name: "Noida",
      slug: "noida",
      region: "Industrial NCR Hub",
      tagline: "Expressway Corridors & Yamuna Express",
      airport: "Noida International Jewar Airport Corridor",
      fare: "From ₹12/km",
      image: "/images/delhi_city.jpg",
    },
  ];

  return (
    <section id="cities" className="py-20 sm:py-24 bg-white border-t border-gray-100 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-900 text-xs font-bold mb-3">
              <MapPin className="w-3.5 h-3.5 text-[#FAB304]" />
              <span>Pan-India Presence</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-950 tracking-tight leading-tight">
              Operating <span className="text-[#FAB304]">City Hubs</span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-medium mt-1.5 max-w-xl">
              Local verified garage networks, 24/7 dedicated dispatch, and guaranteed zero-surge pricing across India&apos;s leading metropolitan regions.
            </p>
          </div>

          <Link
            href="/coming-soon"
            className="text-xs font-bold text-amber-950 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-5 py-2.5 rounded-full transition-all inline-flex items-center gap-2 cursor-pointer w-fit shadow-2xs"
          >
            <span>+ 15 More Cities Coming Soon</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#FAB304]" />
          </Link>
        </div>

        {/* 5 City Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {cities.map((city, idx) => (
            <motion.div
              key={city.slug}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="bg-white rounded-3xl border border-gray-200 shadow-2xs hover:shadow-xl hover:border-amber-400 transition-all flex flex-col justify-between overflow-hidden group"
            >
              {/* Photo Thumbnail */}
              <Link href={`/${city.slug}`} className="h-36 overflow-hidden bg-gray-100 relative block">
                <img
                  src={city.image}
                  alt={city.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wider block">
                    {city.region}
                  </span>
                  <h3 className="text-lg font-black leading-tight">
                    {city.name}
                  </h3>
                </div>
              </Link>

              {/* Body */}
              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <p className="text-[11px] text-gray-500 font-medium leading-relaxed line-clamp-2">
                  {city.tagline}
                </p>

                <div className="space-y-1.5 pt-1 border-t border-gray-100 text-[11px]">
                  <div className="flex items-center gap-1.5 text-gray-700 font-semibold">
                    <Plane className="w-3.5 h-3.5 text-[#FAB304] flex-shrink-0" />
                    <span className="truncate">{city.airport}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="text-gray-400 font-semibold">Tariff:</span>
                    <span className="font-black text-gray-950">{city.fare}</span>
                  </div>
                </div>

                <Link
                  href={`/${city.slug}`}
                  className="w-full py-2 bg-amber-50 group-hover:bg-[#FAB304] text-gray-900 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-2xs"
                >
                  <span>Explore {city.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

