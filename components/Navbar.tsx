"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { 
  Phone, Menu, X, ShieldCheck, ChevronDown, 
  MapPin, Compass, Car, Sparkles, Bus, ArrowRight 
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  onOpenBookingModal?: (service?: string) => void;
}

export default function Navbar({ onOpenBookingModal }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  const handleBookingClick = (service?: string) => {
    if (onOpenBookingModal) {
      onOpenBookingModal(service);
    } else {
      window.location.href = "/#booking";
    }
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const cities = [
    { name: "Delhi NCR", href: "/delhi", desc: "Capital hub, Airport & Taj Expressway", tag: "Hub 1" },
    { name: "Mumbai", href: "/mumbai", desc: "Financial capital, CSMIA & Samruddhi", tag: "Hub 2" },
    { name: "Pune", href: "/pune", desc: "IT hubs, Hinjewadi & Western Ghats", tag: "Hub 3" },
    { name: "Gurugram", href: "/gurugram", desc: "Cyber City & Golf Course Road", tag: "NCR" },
    { name: "Noida", href: "/noida", desc: "Sector hubs & Yamuna Expressway", tag: "NCR" },
  ];

  const fleetServices = [
    { name: "Sedan & SUV Rental", href: "/hire-car-on-rent-suv-on-rent", desc: "Dzire, Etios, Ertiga & Innova Crysta" },
    { name: "Tempo Traveller on Rent", href: "/hire-tempo-traveller-on-rent", desc: "9, 12, 16, 20 & 26-seater group vans" },
    { name: "Maharaja 1x1 VIP Recliner", href: "/maharaja-tempo-traveller-on-rent", desc: "Ultra-luxury plush recliners & mood lights" },
    { name: "Mini Bus Rental (20-33 Seats)", href: "/hire-minibus-on-rent", desc: "Coaches for school & corporate events" },
    { name: "Luxury Volvo & BharatBenz Bus", href: "/hire-luxury-bus-on-rent", desc: "35 - 53 seater AC sleeper & semi-sleeper" },
    { name: "Luxury Cars & Premium SUVs", href: "/hire-luxury-cars-luxury-suvs-luxury-vans-on-rent", desc: "Mercedes, BMW, Audi & Fortuner VIP" },
    { name: "Local Tours & Airport Transfers", href: "/local-travel-city-tours-airport-transfers", desc: "Hourly rentals & guaranteed airport pickups" },
    { name: "Corporate Staff Transportation", href: "/corporate-travel-staff-transportation-services-in-india", desc: "Employee commute rosters & GST invoicing" },
    { name: "Wedding Car & Bus Rental", href: "/wedding-car-rental-wedding-bus-rental", desc: "Baraat coaches & luxury bridal cars" },
    { name: "Pilgrimage & Holiday Packages", href: "/vacations-holidays-pilgrimage-bus-rental", desc: "Char Dham, Shirdi & custom tour packages" },
  ];

  const northRoutes = [
    { name: "Delhi to Agra Cab", href: "/routes/delhi-to-agra-cab", fare: "₹2,499" },
    { name: "Delhi to Jaipur Cab", href: "/routes/delhi-to-jaipur-cab", fare: "₹3,299" },
    { name: "Delhi to Shimla Cab", href: "/routes/delhi-to-shimla-cab", fare: "₹4,899" },
    { name: "Delhi to Rishikesh Cab", href: "/routes/delhi-to-rishikesh-cab", fare: "₹3,299" },
    { name: "Delhi to Haridwar Cab", href: "/routes/delhi-to-haridwar-cab", fare: "₹2,999" },
    { name: "Delhi to Dehradun Cab", href: "/routes/delhi-to-dehradun-cab", fare: "₹3,499" },
    { name: "Delhi to Chandigarh Taxi", href: "/routes/delhi-to-chandigarh-cab", fare: "₹2,899" },
    { name: "Delhi to Manali Cab", href: "/routes/delhi-to-manali-cab", fare: "₹7,499" },
    { name: "Char Dham Yatra Package", href: "/routes/char-dham-yatra-cab-package", fare: "Custom" },
  ];

  const westSouthRoutes = [
    { name: "Mumbai to Pune Cab", href: "/routes/mumbai-to-pune-cab", fare: "₹2,499" },
    { name: "Mumbai to Shirdi Taxi", href: "/routes/mumbai-to-shirdi-taxi", fare: "₹3,999" },
    { name: "Mumbai to Goa Outstation", href: "/routes/mumbai-to-goa-outstation", fare: "₹8,999" },
    { name: "Mumbai to Lonavala Cab", href: "/routes/mumbai-to-lonavala-cab", fare: "₹1,899" },
    { name: "Mumbai to Nashik Taxi", href: "/routes/mumbai-to-nashik-taxi", fare: "₹2,799" },
    { name: "Mumbai to Mahabaleshwar", href: "/routes/mumbai-to-mahabaleshwar-cab", fare: "₹3,899" },
    { name: "Bangalore to Mysore Cab", href: "/routes/bangalore-to-mysore-cab", fare: "₹2,299" },
    { name: "Chennai to Pondicherry", href: "/routes/chennai-to-pondicherry-cab", fare: "₹2,499" },
    { name: "Ahmedabad to Udaipur", href: "/routes/ahmedabad-to-udaipur-cab", fare: "₹3,499" },
  ];

  const toggleMobileSection = (section: string) => {
    setMobileSection(mobileSection === section ? null : section);
  };

  return (
    <header ref={navRef} className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-xs select-none">
      {/* Top Announcement Bar */}
      <div className="bg-[#FFFDF5] border-b border-amber-100 py-1.5 px-4 text-xs font-semibold text-gray-700">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FAB304]/15 text-[#B45309] text-[11px] font-bold border border-[#FAB304]/30">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D97706]" /> 24/7 Verified Outstation &amp; City Cabs
            </span>
            <span className="hidden md:inline text-gray-500 text-xs font-normal">
              Pan-India Coverage • Zero Hidden Charges • Clean Sanitized Vehicles
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="tel:+916392767985"
              className="flex items-center gap-1 text-gray-800 hover:text-[#D97706] transition-colors text-xs font-bold"
            >
              <Phone className="w-3.5 h-3.5 text-[#FAB304]" />
              <span>+91 63927 67985</span>
            </a>
            <span className="text-gray-300 hidden sm:inline">|</span>
            <a
              href="tel:+918808527577"
              className="hidden sm:flex items-center gap-1 text-gray-700 hover:text-[#D97706] transition-colors text-xs font-medium"
            >
              <span>+91 88085 27577</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group flex-shrink-0">
            <img
              src="/taxiyaa-logo-dark.webp"
              alt="Taxiyaa Logo"
              width={160}
              height={44}
              loading="eager"
              decoding="async"
              className="h-10 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Center Navigation Links with Interactive Dropdowns */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
            <Link
              href="/"
              className="text-[13px] font-bold text-[#FAB304] transition-colors relative py-2"
            >
              Home
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-[#FAB304] rounded-full" />
            </Link>

            {/* 1. Cities Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown("cities")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === "cities" ? null : "cities")}
                className={`text-[13px] font-semibold flex items-center gap-1 py-2 transition-colors cursor-pointer ${
                  activeDropdown === "cities" ? "text-[#FAB304]" : "text-gray-700 hover:text-[#FAB304]"
                }`}
              >
                <span>Cities</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === "cities" ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {activeDropdown === "cities" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-0 w-72 bg-white rounded-2xl shadow-xl border border-gray-200 p-3 z-50"
                  >
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 px-3 py-1">
                      Operating Hubs
                    </div>
                    <div className="space-y-1">
                      {cities.map((city) => (
                        <Link
                          key={city.name}
                          href={city.href}
                          onClick={() => setActiveDropdown(null)}
                          className="flex items-start gap-2.5 p-2.5 rounded-xl hover:bg-amber-50/70 transition-colors group"
                        >
                          <div className="w-7 h-7 rounded-lg bg-amber-100 flex items-center justify-center text-gray-900 group-hover:bg-[#FAB304] transition-colors mt-0.5 flex-shrink-0">
                            <MapPin className="w-3.5 h-3.5 text-gray-900" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-gray-900 group-hover:text-[#B45309]">
                                {city.name}
                              </span>
                              <span className="text-[9px] font-bold px-1.5 py-0.5 bg-gray-100 rounded text-gray-500">
                                {city.tag}
                              </span>
                            </div>
                            <p className="text-[11px] text-gray-500 line-clamp-1">
                              {city.desc}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                    <div className="pt-2 mt-2 border-t border-gray-100 px-2 flex justify-between items-center text-xs">
                      <Link
                        href="/coming-soon"
                        onClick={() => setActiveDropdown(null)}
                        className="text-[11px] font-bold text-amber-700 hover:text-amber-900"
                      >
                        + New Cities Coming Soon
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 2. Popular Routes Mega Menu */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown("routes")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === "routes" ? null : "routes")}
                className={`text-[13px] font-semibold flex items-center gap-1 py-2 transition-colors cursor-pointer ${
                  activeDropdown === "routes" ? "text-[#FAB304]" : "text-gray-700 hover:text-[#FAB304]"
                }`}
              >
                <span>Popular Routes</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === "routes" ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {activeDropdown === "routes" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full -left-20 w-[580px] bg-white rounded-3xl shadow-2xl border border-gray-200 p-5 z-50"
                  >
                    <div className="grid grid-cols-2 gap-6">
                      {/* Column 1: North India Routes */}
                      <div>
                        <div className="flex items-center gap-1.5 text-xs font-black text-gray-900 pb-2 border-b border-gray-100 mb-2">
                          <Compass className="w-3.5 h-3.5 text-[#FAB304]" />
                          <span>Delhi NCR &amp; North India</span>
                        </div>
                        <ul className="space-y-1">
                          {northRoutes.slice(0, 7).map((r) => (
                            <li key={r.href}>
                              <Link
                                href={r.href}
                                onClick={() => setActiveDropdown(null)}
                                className="flex items-center justify-between py-1.5 px-2 rounded-lg text-xs font-medium text-gray-700 hover:bg-amber-50 hover:text-[#B45309] transition-colors"
                              >
                                <span>{r.name}</span>
                                <span className="text-[10px] font-bold text-gray-400">{r.fare}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Column 2: West, South & Pilgrimage */}
                      <div>
                        <div className="flex items-center gap-1.5 text-xs font-black text-gray-900 pb-2 border-b border-gray-100 mb-2">
                          <Sparkles className="w-3.5 h-3.5 text-[#FAB304]" />
                          <span>Maharashtra &amp; South India</span>
                        </div>
                        <ul className="space-y-1">
                          {westSouthRoutes.slice(0, 7).map((r) => (
                            <li key={r.href}>
                              <Link
                                href={r.href}
                                onClick={() => setActiveDropdown(null)}
                                className="flex items-center justify-between py-1.5 px-2 rounded-lg text-xs font-medium text-gray-700 hover:bg-amber-50 hover:text-[#B45309] transition-colors"
                              >
                                <span>{r.name}</span>
                                <span className="text-[10px] font-bold text-gray-400">{r.fare}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Bottom CTA to View All 29 Routes Directory */}
                    <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between bg-amber-50/50 -mx-5 -mb-5 px-5 py-3 rounded-b-3xl">
                      <span className="text-xs font-semibold text-gray-600">
                        Zero surge pricing on all 29 outstation corridors.
                      </span>
                      <Link
                        href="/routes"
                        onClick={() => setActiveDropdown(null)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-gray-950 bg-[#FAB304] hover:bg-amber-400 px-3.5 py-1.5 rounded-full transition-colors shadow-2xs"
                      >
                        <span>Browse All 29 Routes</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 3. Fleet & Services Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown("fleet")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === "fleet" ? null : "fleet")}
                className={`text-[13px] font-semibold flex items-center gap-1 py-2 transition-colors cursor-pointer ${
                  activeDropdown === "fleet" ? "text-[#FAB304]" : "text-gray-700 hover:text-[#FAB304]"
                }`}
              >
                <span>Fleet &amp; Rental</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === "fleet" ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {activeDropdown === "fleet" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full -left-28 w-[520px] bg-white rounded-3xl shadow-2xl border border-gray-200 p-5 z-50"
                  >
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 pb-2 border-b border-gray-100 mb-3">
                      Commercial Passenger Fleet &amp; Charters
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {fleetServices.map((service) => (
                        <Link
                          key={service.href}
                          href={service.href}
                          onClick={() => setActiveDropdown(null)}
                          className="p-2 rounded-xl hover:bg-amber-50/70 transition-colors group block"
                        >
                          <span className="text-xs font-bold text-gray-900 group-hover:text-[#B45309] block leading-tight">
                            {service.name}
                          </span>
                          <span className="text-[11px] text-gray-500 line-clamp-1 block mt-0.5">
                            {service.desc}
                          </span>
                        </Link>
                      ))}
                    </div>

                    <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between bg-amber-50/50 -mx-5 -mb-5 px-5 py-3 rounded-b-3xl">
                      <span className="text-xs font-semibold text-gray-600">
                        100% Sanitized &amp; Commercial Insurance Verified.
                      </span>
                      <Link
                        href="/services"
                        onClick={() => setActiveDropdown(null)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-gray-950 bg-[#FAB304] hover:bg-amber-400 px-3.5 py-1.5 rounded-full transition-colors shadow-2xs"
                      >
                        <span>View All Services</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/#booking"
              className="text-[13px] font-semibold text-gray-700 hover:text-[#FAB304] transition-colors"
            >
              Book Cab
            </Link>

            <Link
              href="/#vendor"
              className="text-[13px] font-semibold text-gray-700 hover:text-[#FAB304] transition-colors"
            >
              For Vendors
            </Link>

            <Link
              href="/about"
              className="text-[13px] font-semibold text-gray-700 hover:text-[#FAB304] transition-colors"
            >
              About
            </Link>

            <Link
              href="/contact"
              className="text-[13px] font-semibold text-gray-700 hover:text-[#FAB304] transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Right Header Navigation */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleBookingClick()}
              className="w-9 h-9 rounded-full flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors cursor-pointer"
              aria-label="Search rides"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            <button
              onClick={() => handleBookingClick("Login")}
              className="px-5 py-2 text-xs font-bold text-gray-800 bg-white border border-gray-300 rounded-full hover:bg-gray-50 transition-all cursor-pointer shadow-2xs"
            >
              Login
            </button>

            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => handleBookingClick("Sign Up")}
              className="btn-brand-yellow px-5 py-2 text-xs font-bold rounded-full shadow-xs hover:shadow-md transition-all cursor-pointer"
            >
              Sign Up
            </motion.button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={() => handleBookingClick()}
              className="btn-brand-yellow px-3.5 py-1.5 text-xs font-bold"
            >
              Book Cab
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-100 cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#FAB304]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation with Accordions */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-b border-gray-200 px-4 pt-3 pb-6 space-y-2 max-h-[85vh] overflow-y-auto"
          >
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-gray-800 hover:bg-amber-50"
            >
              Home
            </Link>

            {/* Mobile Accordion: Cities */}
            <div>
              <button
                type="button"
                onClick={() => toggleMobileSection("cities")}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-semibold text-gray-800 hover:bg-amber-50"
              >
                <span>Operating Cities</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileSection === "cities" ? "rotate-180" : ""}`} />
              </button>
              {mobileSection === "cities" && (
                <div className="pl-4 pr-2 py-1 space-y-1 bg-amber-50/40 rounded-xl my-1">
                  {cities.map((c) => (
                    <Link
                      key={c.href}
                      href={c.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-1.5 text-xs font-medium text-gray-700 hover:text-amber-800"
                    >
                      {c.name}
                    </Link>
                  ))}
                  <Link
                    href="/coming-soon"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-1.5 text-xs font-bold text-amber-700"
                  >
                    + More Cities Coming Soon
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Accordion: Popular Routes */}
            <div>
              <button
                type="button"
                onClick={() => toggleMobileSection("routes")}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-semibold text-gray-800 hover:bg-amber-50"
              >
                <span>Popular Routes</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileSection === "routes" ? "rotate-180" : ""}`} />
              </button>
              {mobileSection === "routes" && (
                <div className="pl-4 pr-2 py-2 space-y-1 bg-amber-50/40 rounded-xl my-1">
                  <div className="text-[10px] font-bold text-gray-400 uppercase pt-1">North India</div>
                  {northRoutes.slice(0, 5).map((r) => (
                    <Link
                      key={r.href}
                      href={r.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between py-1 text-xs text-gray-700"
                    >
                      <span>{r.name}</span>
                      <span className="text-[10px] font-bold text-amber-800">{r.fare}</span>
                    </Link>
                  ))}
                  <div className="text-[10px] font-bold text-gray-400 uppercase pt-2">Maharashtra &amp; South</div>
                  {westSouthRoutes.slice(0, 5).map((r) => (
                    <Link
                      key={r.href}
                      href={r.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between py-1 text-xs text-gray-700"
                    >
                      <span>{r.name}</span>
                      <span className="text-[10px] font-bold text-amber-800">{r.fare}</span>
                    </Link>
                  ))}
                  <Link
                    href="/routes"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block pt-2 text-xs font-bold text-[#B45309]"
                  >
                    Browse All 29 Routes Directory →
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Accordion: Fleet & Rental */}
            <div>
              <button
                type="button"
                onClick={() => toggleMobileSection("fleet")}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-semibold text-gray-800 hover:bg-amber-50"
              >
                <span>Fleet &amp; Rental</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileSection === "fleet" ? "rotate-180" : ""}`} />
              </button>
              {mobileSection === "fleet" && (
                <div className="pl-4 pr-2 py-2 space-y-1 bg-amber-50/40 rounded-xl my-1">
                  {fleetServices.slice(0, 6).map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-1 text-xs text-gray-700 hover:text-amber-800"
                    >
                      {s.name}
                    </Link>
                  ))}
                  <Link
                    href="/services"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block pt-2 text-xs font-bold text-[#B45309]"
                  >
                    View All Services Directory →
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/#booking"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-gray-800 hover:bg-amber-50"
            >
              Book Cab
            </Link>

            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-gray-800 hover:bg-amber-50"
            >
              About Taxiyaa
            </Link>

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-gray-800 hover:bg-amber-50"
            >
              Contact Us
            </Link>

            <div className="pt-2 border-t border-gray-100 flex flex-col gap-2">
              <a
                href="tel:+916392767985"
                className="flex items-center justify-center gap-2 py-2.5 rounded-lg border border-gray-200 text-gray-800 text-xs font-bold"
              >
                <Phone className="w-3.5 h-3.5 text-[#FAB304]" /> Call +91 63927 67985
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleBookingClick();
                }}
                className="w-full btn-brand-yellow py-2.5 text-xs font-bold"
              >
                Book a Ride Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
