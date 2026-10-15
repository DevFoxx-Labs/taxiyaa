"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import BookingModal from "@/components/BookingModal";
import { routesData } from "@/data/routesData";
import { 
  MapPin, Clock, ArrowRight, Search, 
  Sparkles, Compass, ShieldCheck, ChevronRight 
} from "lucide-react";
import { motion } from "framer-motion";

export default function RoutesDirectoryClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalService, setModalService] = useState("Outstation Cabs");

  const categories = [
    { id: "all", label: "All Routes (29)" },
    { id: "delhi", label: "Delhi NCR Hub" },
    { id: "mumbai", label: "Mumbai & Maharashtra" },
    { id: "pilgrimage", label: "Pilgrimage & Sacred" },
    { id: "hill-station", label: "Hill Stations" },
    { id: "expressway", label: "Expressway Corridors" },
  ];

  const filteredRoutes = useMemo(() => {
    return routesData.filter((r) => {
      // Category filter
      let matchesCategory = true;
      if (selectedCategory === "delhi") {
        matchesCategory = r.from.toLowerCase().includes("delhi");
      } else if (selectedCategory === "mumbai") {
        matchesCategory = r.from.toLowerCase().includes("mumbai") || r.to.toLowerCase().includes("pune");
      } else if (selectedCategory !== "all") {
        matchesCategory = r.category === selectedCategory;
      }

      // Search query filter
      const matchesSearch =
        r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.to.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.description.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleOpenBooking = (title?: string) => {
    if (title) setModalService(title);
    setIsModalOpen(true);
  };

  return (
    <main className="min-h-screen bg-[#FFF8F2] text-gray-900 font-sans selection:bg-[#FAB304] selection:text-gray-950 flex flex-col justify-between">
      <div>
        <Navbar onOpenBookingModal={handleOpenBooking} />

        {/* Hero Section */}
        <section className="relative pt-28 sm:pt-36 pb-12 sm:pb-16 bg-gradient-to-b from-amber-50/80 via-white to-[#FFF8F2] border-b border-amber-100/60 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-4">
              <Link href="/" className="hover:text-gray-900 transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-gray-900">Intercity Routes Directory</span>
            </nav>

            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-950 text-xs font-bold">
                <Compass className="w-3.5 h-3.5 text-[#FAB304]" />
                <span>Pan-India Outstation Directory • 29 Handcrafted Corridors</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-gray-950 tracking-tight leading-tight">
                Explore All Outstation <span className="text-[#FAB304]">Cab &amp; Taxi Routes</span>
              </h1>

              <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
                Guaranteed on-time pickups, transparent fixed fares with zero hidden surcharges, all-weather verified vehicles, and expert highway chauffeurs across India.
              </p>
            </div>

            {/* Search & Filter Toolbar */}
            <div className="mt-8 bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-amber-200/80 shadow-md space-y-4">
              {/* Search Bar */}
              <div className="relative">
                <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search route by city, state, or temple (e.g. Agra, Jaipur, Shimla, Shirdi, Haridwar)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#FAB304] focus:bg-white transition-all"
                />
              </div>

              {/* Category Filter Pills */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                      selectedCategory === cat.id
                        ? "bg-[#FAB304] text-gray-950 shadow-xs"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Routes Grid Section */}
        <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl sm:text-2xl font-black text-gray-950">
              Showing {filteredRoutes.length} Available Routes
            </h2>
            <span className="text-xs font-bold text-gray-500">
              Fixed Transparent Quotes · 24/7 Dispatch
            </span>
          </div>

          {filteredRoutes.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-gray-300 p-8">
              <Compass className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-gray-800">No matching routes found</h3>
              <p className="text-sm text-gray-500 mt-1">
                Try searching with another keyword or reset the category filters.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                }}
                className="mt-4 px-4 py-2 bg-[#FAB304] text-gray-950 text-xs font-bold rounded-full"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredRoutes.map((route, idx) => (
                <motion.div
                  key={route.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  className="bg-white rounded-3xl border border-gray-200/90 shadow-2xs hover:shadow-xl hover:border-amber-400 transition-all flex flex-col justify-between overflow-hidden group"
                >
                  {/* Card Thumbnail */}
                  <div className="h-44 sm:h-48 overflow-hidden bg-gray-100 relative">
                    <img
                      src={route.heroImage || "/images/route_delhi_agra.png"}
                      alt={route.title}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    
                    {/* Badge */}
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-black/60 backdrop-blur-md text-amber-300 border border-amber-300/30">
                        {route.category.replace("-", " ")}
                      </span>
                    </div>

                    {/* From - To Overlay */}
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <span className="text-[11px] font-semibold text-amber-300 block">
                        {route.from} ➔ {route.to}
                      </span>
                      <h3 className="text-base font-black leading-tight drop-shadow-xs">
                        {route.title}
                      </h3>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                      {route.description}
                    </p>

                    {/* Distance & Duration Strip */}
                    <div className="grid grid-cols-2 gap-2 py-2.5 px-3 bg-amber-50/50 rounded-xl border border-amber-100/60 text-xs">
                      <div className="flex items-center gap-1.5 text-gray-700 font-semibold">
                        <MapPin className="w-3.5 h-3.5 text-[#FAB304]" />
                        <span>{route.distance}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-gray-700 font-semibold justify-end">
                        <Clock className="w-3.5 h-3.5 text-[#FAB304]" />
                        <span>{route.duration}</span>
                      </div>
                    </div>

                    {/* Fare & Direct Links */}
                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                      <div>
                        <span className="block text-[10px] font-semibold text-gray-400 uppercase">
                          Starting Fare
                        </span>
                        <span className="text-base font-black text-gray-950">
                          {route.startingFare}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleOpenBooking(route.title)}
                          className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold rounded-lg transition-colors cursor-pointer"
                        >
                          Book Now
                        </button>

                        <Link
                          href={`/routes/${route.slug}`}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 bg-[#FAB304] hover:bg-amber-400 text-gray-950 text-xs font-bold rounded-lg shadow-2xs hover:shadow-xs transition-all"
                        >
                          <span>View Details</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* City Hub Quick Navigation Banner */}
          <div className="mt-16 bg-gradient-to-r from-gray-950 via-gray-900 to-gray-950 rounded-3xl p-8 sm:p-10 text-white relative overflow-hidden">
            <div className="relative z-10 max-w-3xl space-y-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#FAB304] text-gray-950">
                Local Fleet Hubs
              </span>
              <h2 className="text-2xl sm:text-3xl font-black">
                Need Local City Cabs or Airport Transfers?
              </h2>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                Taxiyaa operates dedicated verified fleets with local garage hubs across India&apos;s prime metro regions. Select your home city to view local hourly tariffs and airport drops.
              </p>
              <div className="pt-2 flex flex-wrap gap-2.5">
                {[
                  { name: "Delhi NCR", href: "/delhi" },
                  { name: "Mumbai", href: "/mumbai" },
                  { name: "Pune", href: "/pune" },
                  { name: "Gurugram", href: "/gurugram" },
                  { name: "Noida", href: "/noida" },
                ].map((city) => (
                  <Link
                    key={city.name}
                    href={city.href}
                    className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white transition-colors flex items-center gap-1.5"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#FAB304]" />
                    <span>{city.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
      <FloatingWhatsApp onOpenBookingModal={() => handleOpenBooking("Outstation Help")} />
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultService={modalService}
      />
    </main>
  );
}

