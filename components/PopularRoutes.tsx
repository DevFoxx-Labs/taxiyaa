"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Compass } from "lucide-react";

interface PopularRoutesProps {
  onOpenBookingModal?: (service?: string) => void;
}

export default function PopularRoutes({ onOpenBookingModal }: PopularRoutesProps) {
  const [activeTab, setActiveTab] = useState<"delhi" | "mumbai" | "pilgrimage" | "hills">("delhi");
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Parallax transform for full-width highway/landmarks backdrop
  const bgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  const routesByTab = {
    delhi: [
      {
        title: "Delhi to Agra",
        image: "/images/route_delhi_agra.png",
        slug: "delhi-to-agra-cab",
        distance: "230 km • 3.5 hrs",
        fare: "₹2,499",
      },
      {
        title: "Delhi to Jaipur",
        image: "/images/route_delhi_jaipur.png",
        slug: "delhi-to-jaipur-cab",
        distance: "270 km • 4.0 hrs",
        fare: "₹3,299",
      },
      {
        title: "Delhi to Shimla",
        image: "/images/ai_dest_shimla.png",
        slug: "delhi-to-shimla-cab",
        distance: "340 km • 7.0 hrs",
        fare: "₹4,899",
      },
      {
        title: "Delhi to Rishikesh",
        image: "/images/ai_dest_rishikesh.png",
        slug: "delhi-to-rishikesh-cab",
        distance: "240 km • 4.5 hrs",
        fare: "₹3,299",
      },
      {
        title: "Delhi to Haridwar",
        image: "/images/ai_dest_haridwar.png",
        slug: "delhi-to-haridwar-cab",
        distance: "215 km • 4.0 hrs",
        fare: "₹2,999",
      },
    ],
    mumbai: [
      {
        title: "Mumbai to Pune",
        image: "/images/fleet/swift_dzire.jpg",
        slug: "mumbai-to-pune-cab",
        distance: "150 km • 3.0 hrs",
        fare: "₹2,499",
      },
      {
        title: "Mumbai to Shirdi",
        image: "/images/shirdi_temple.jpg",
        slug: "mumbai-to-shirdi-taxi",
        distance: "240 km • 4.5 hrs",
        fare: "₹3,999",
      },
      {
        title: "Mumbai to Goa",
        image: "/images/fleet/innova_crysta.jpg",
        slug: "mumbai-to-goa-outstation",
        distance: "580 km • 10.0 hrs",
        fare: "₹8,999",
      },
      {
        title: "Mumbai to Lonavala",
        image: "/images/fleet/ertiga_suv.jpg",
        slug: "mumbai-to-lonavala-cab",
        distance: "85 km • 2.0 hrs",
        fare: "₹1,899",
      },
      {
        title: "Mumbai to Nashik",
        image: "/images/shirdi_temple.jpg",
        slug: "mumbai-to-nashik-taxi",
        distance: "165 km • 3.5 hrs",
        fare: "₹2,799",
      },
    ],
    pilgrimage: [
      {
        title: "Char Dham Yatra",
        image: "/images/ai_dest_haridwar.png",
        slug: "char-dham-yatra-cab-package",
        distance: "1,600 km • 10-12 Days",
        fare: "Custom",
      },
      {
        title: "Delhi to Haridwar",
        image: "/images/ai_dest_haridwar.png",
        slug: "delhi-to-haridwar-cab",
        distance: "215 km • 4.0 hrs",
        fare: "₹2,999",
      },
      {
        title: "Mumbai to Shirdi",
        image: "/images/shirdi_temple.jpg",
        slug: "mumbai-to-shirdi-taxi",
        distance: "240 km • 4.5 hrs",
        fare: "₹3,999",
      },
      {
        title: "Ashtavinayak Yatra",
        image: "/images/shirdi_temple.jpg",
        slug: "mumbai-to-ashtavinayak-tour",
        distance: "650 km • 2-3 Days",
        fare: "Custom",
      },
      {
        title: "Delhi to Katra Vaishno Devi",
        image: "/images/Golden Journey with Taxiyaa.png",
        slug: "delhi-to-vaishno-devi-cab",
        distance: "650 km • 11.0 hrs",
        fare: "₹8,999",
      },
    ],
    hills: [
      {
        title: "Delhi to Shimla",
        image: "/images/ai_dest_shimla.png",
        slug: "delhi-to-shimla-cab",
        distance: "340 km • 7.0 hrs",
        fare: "₹4,899",
      },
      {
        title: "Delhi to Manali",
        image: "/images/Scenic Mountain Road Van Adventure.png",
        slug: "delhi-to-manali-cab",
        distance: "530 km • 11.0 hrs",
        fare: "₹7,499",
      },
      {
        title: "Delhi to Dehradun & Mussoorie",
        image: "/images/guide_weekend.png",
        slug: "delhi-to-dehradun-cab",
        distance: "250 km • 5.0 hrs",
        fare: "₹3,499",
      },
      {
        title: "Mumbai to Mahabaleshwar",
        image: "/images/services/service_corporate.jpg",
        slug: "mumbai-to-mahabaleshwar-cab",
        distance: "230 km • 5.0 hrs",
        fare: "₹3,899",
      },
      {
        title: "Delhi to Jim Corbett",
        image: "/images/Scenic Mountain Road Van Adventure.png",
        slug: "delhi-to-jim-corbett-cab",
        distance: "245 km • 5.0 hrs",
        fare: "₹3,999",
      },
    ],
  };

  const destinations = routesByTab[activeTab];

  return (
    <section
      ref={sectionRef}
      id="routes"
      className="relative py-20 sm:py-28 bg-[#FBFBFA] border-t border-gray-100 select-none overflow-hidden"
    >
      {/* 100% FULL-WIDTH VIEWPORT PARALLAX BACKGROUND GRAPHIC */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 -top-[20%] -bottom-[20%] w-full h-[140%] pointer-events-none z-0"
      >
        <img
          src="/images/Corporate Taxi Arrival with Friendly Mascot.png"
          alt="Taxiyaa Highway and Iconic Heritage Backdrop"
          className="w-full h-full object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-white" />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-900 text-xs font-bold mb-3 backdrop-blur-xs">
              <Compass className="w-3.5 h-3.5 text-[#FAB304]" />
              <span>Trending Intercity Corridors</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-950 tracking-tight">
              Popular <span className="text-[#FAB304]">Destinations</span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-medium mt-1.5">
              Explore India&apos;s most sought-after weekend getaways and pilgrimage corridors with zero surge pricing.
            </p>
          </div>

          <Link
            href="/routes"
            className="text-xs font-bold text-amber-950 bg-white/95 hover:bg-amber-50 border border-amber-200 px-5 py-2.5 rounded-full transition-all inline-flex items-center gap-2 cursor-pointer w-fit shadow-xs hover:shadow-md"
          >
            <span>Browse All 29 Routes Directory</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#FAB304]" />
          </Link>
        </div>

        {/* Tab Filters */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 scrollbar-none">
          {[
            { id: "delhi", label: "Delhi NCR Routes" },
            { id: "mumbai", label: "Mumbai & Maharashtra" },
            { id: "pilgrimage", label: "Pilgrimage & Sacred" },
            { id: "hills", label: "Hill Station Escapes" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeTab === tab.id
                  ? "bg-[#FAB304] text-gray-950 shadow-xs"
                  : "bg-white/80 border border-gray-200 text-gray-700 hover:bg-gray-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 5 Destination Cards Row with Direct Links */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {destinations.map((dest, idx) => (
            <motion.div
              key={dest.slug}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="bg-white/95 backdrop-blur-md rounded-2xl border border-gray-200 shadow-2xs hover:shadow-xl hover:border-amber-400 transition-all overflow-hidden flex flex-col justify-between group"
            >
              {/* Photo Thumbnail with Link */}
              <Link
                href={`/routes/${dest.slug}`}
                className="h-32 sm:h-36 overflow-hidden bg-gray-100 relative block"
              >
                <img
                  src={dest.image}
                  alt={dest.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-black/60 backdrop-blur-xs text-[10px] font-extrabold text-amber-300">
                  {dest.fare}
                </div>
              </Link>

              {/* Card Footer: Title, Distance & Link */}
              <div className="p-3.5 bg-white flex flex-col justify-between gap-2 border-t border-gray-100">
                <Link
                  href={`/routes/${dest.slug}`}
                  className="text-xs sm:text-sm font-extrabold text-gray-950 group-hover:text-amber-800 transition-colors line-clamp-1 block"
                >
                  {dest.title}
                </Link>
                
                <div className="flex items-center justify-between text-[11px] text-gray-500 font-medium">
                  <span>{dest.distance}</span>
                  <Link
                    href={`/routes/${dest.slug}`}
                    className="w-6 h-6 rounded-full bg-[#FAB304] hover:bg-amber-400 flex items-center justify-center text-gray-950 flex-shrink-0 group-hover:scale-110 transition-transform"
                    aria-label={`View ${dest.title}`}
                  >
                    <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
