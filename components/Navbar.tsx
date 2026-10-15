"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, Menu, X, ShieldCheck, ChevronDown, Car, Compass, Layers, Info, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  onOpenBookingModal: (service?: string) => void;
}

export default function Navbar({ onOpenBookingModal }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileSection, setMobileSection] = useState<string | null>(null);

  const vehicleLinks = [
    { name: "Hatchback (Swift / i10 / Tiago)", href: "/#fleet" },
    { name: "Executive Sedans (Dzire / Etios)", href: "/#fleet" },
    { name: "Family SUVs (Maruti Ertiga)", href: "/#fleet" },
    { name: "Luxury SUVs (Innova Crysta)", href: "/#fleet" },
    { name: "Force Urbania Monocoque Van", href: "/services/maharaja-tempo-traveller-force-urbania" },
    { name: "Maharaja 1x1 VIP Recliner TT", href: "/services/maharaja-tempo-traveller-force-urbania" },
    { name: "Tempo Traveller (12 - 20 Seater)", href: "/#fleet" },
    { name: "Luxury Cars (Mercedes/BMW/Fortuner)", href: "/services/luxury-car-suv-rental" },
  ];

  const serviceLinks = [
    { name: "Outstation Cabs", href: "/#services" },
    { name: "Local City Cabs", href: "/#services" },
    { name: "Airport Rental Car Transfer", href: "/services/airport-rental-car-transfer" },
    { name: "Bus / Tempo Traveller Booking", href: "/services/bus-tempo-traveller-booking" },
    { name: "Maharaja TT & Force Urbania", href: "/services/maharaja-tempo-traveller-force-urbania" },
    { name: "Luxury Car & SUV Hire", href: "/services/luxury-car-suv-rental" },
    { name: "Corporate Travel Solutions", href: "/services/corporate-travel-solutions" },
    { name: "Employee Transportation", href: "/services/employee-transportation" },
  ];

  const routeLinks = [
    { name: "Delhi to Agra Cab", href: "/#routes" },
    { name: "Mumbai to Pune Cab", href: "/routes/mumbai-to-pune-cab" },
    { name: "Bangalore to Mysore Cab", href: "/#routes" },
    { name: "Delhi to Jaipur Taxi", href: "/#routes" },
    { name: "Chennai to Pondicherry", href: "/#routes" },
    { name: "Hyderabad to Warangal", href: "/#routes" },
    { name: "Kolkata to Digha", href: "/#routes" },
    { name: "Ahmedabad to Udaipur", href: "/#routes" },
  ];

  const toggleMobileSection = (section: string) => {
    setMobileSection(mobileSection === section ? null : section);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-xs select-none">
      {/* Top Announcement Bar */}
      <div className="bg-[#FFFDF5] border-b border-amber-100 py-1.5 px-4 text-xs font-semibold text-gray-700">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FAB304]/15 text-[#B45309] text-[11px] font-bold border border-[#FAB304]/30">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D97706]" /> 24/7 Verified Outstation & City Cabs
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
          <Link href="/" className="flex items-center gap-2 group">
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

          {/* Center Navigation Links Exactly as in Reference Image: Home, Outstation, Local, Hourly, Vehicles, Cities, Blogs, About */}
          <nav className="hidden xl:flex items-center gap-6">
            <Link
              href="/"
              className="text-[13px] font-semibold text-gray-800 hover:text-[#D97706] transition-colors"
            >
              Home
            </Link>

            <Link
              href="/#routes"
              className="text-[13px] font-semibold text-gray-700 hover:text-[#D97706] transition-colors"
            >
              Outstation
            </Link>

            <Link
              href="/#services"
              className="text-[13px] font-semibold text-gray-700 hover:text-[#D97706] transition-colors"
            >
              Local
            </Link>

            {/* Services Dropdown (Hourly & Custom) */}
            <div
              className="relative py-6"
              onMouseEnter={() => setActiveDropdown("services")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="text-[13px] font-semibold text-gray-700 hover:text-[#D97706] transition-colors flex items-center gap-1 cursor-pointer">
                <span>Hourly</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-300 ${
                    activeDropdown === "services" ? "rotate-180 text-[#FAB304]" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {activeDropdown === "services" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 w-72 bg-white border border-gray-200 rounded-2xl shadow-xl p-2.5 space-y-1 z-50"
                  >
                    <div className="px-3 py-1.5 border-b border-gray-100 mb-1 flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-[#B45309]">
                      <Layers className="w-3.5 h-3.5 text-[#FAB304]" />
                      <span>Cab Rental & Hourly Packages</span>
                    </div>
                    {serviceLinks.map((item, idx) => (
                      <Link
                        key={idx}
                        href={item.href}
                        onClick={() => setActiveDropdown(null)}
                        className="block px-3 py-2 rounded-xl text-xs font-semibold text-gray-700 hover:bg-amber-50 hover:text-[#B45309] transition-colors"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Vehicles Dropdown */}
            <div
              className="relative py-6"
              onMouseEnter={() => setActiveDropdown("vehicles")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="text-[13px] font-semibold text-gray-700 hover:text-[#D97706] transition-colors flex items-center gap-1 cursor-pointer">
                <span>Vehicles</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-300 ${
                    activeDropdown === "vehicles" ? "rotate-180 text-[#FAB304]" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {activeDropdown === "vehicles" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 w-72 bg-white border border-gray-200 rounded-2xl shadow-xl p-2.5 space-y-1 z-50"
                  >
                    <div className="px-3 py-1.5 border-b border-gray-100 mb-1 flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-[#B45309]">
                      <Car className="w-3.5 h-3.5 text-[#FAB304]" />
                      <span>Available Fleet Options</span>
                    </div>
                    {vehicleLinks.map((item, idx) => (
                      <Link
                        key={idx}
                        href={item.href}
                        onClick={() => setActiveDropdown(null)}
                        className="block px-3 py-2 rounded-xl text-xs font-semibold text-gray-700 hover:bg-amber-50 hover:text-[#B45309] transition-colors"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/#cities"
              className="text-[13px] font-semibold text-gray-700 hover:text-[#D97706] transition-colors"
            >
              Cities
            </Link>

            <Link
              href="/#guides"
              className="text-[13px] font-semibold text-gray-700 hover:text-[#D97706] transition-colors"
            >
              Blogs
            </Link>

            <Link
              href="/#about"
              className="text-[13px] font-semibold text-gray-700 hover:text-[#D97706] transition-colors"
            >
              About
            </Link>
          </nav>

          {/* Right Header Navigation Exactly as Reference: Partner with Us, Help, [Login / Sign Up] button */}
          <div className="hidden lg:flex items-center gap-5">
            <div className="flex items-center gap-4 text-xs font-semibold text-gray-700">
              <Link href="/#partner" className="hover:text-[#D97706] transition-colors flex items-center gap-0.5">
                <span>Partner with Us</span>
                <ChevronDown className="w-3 h-3 text-gray-400" />
              </Link>
              <Link href="/#faqs" className="hover:text-[#D97706] transition-colors flex items-center gap-0.5">
                <span>Help</span>
                <ChevronDown className="w-3 h-3 text-gray-400" />
              </Link>
            </div>

            {/* Golden-Yellow Pill / Rounded Button: Login / Sign Up */}
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => onOpenBookingModal()}
              className="btn-brand-yellow px-5 py-2.5 text-xs font-bold shadow-sm flex items-center gap-1.5 cursor-pointer"
            >
              <span>Login / Sign Up</span>
            </motion.button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={() => onOpenBookingModal()}
              className="btn-brand-yellow px-3.5 py-1.5 text-xs font-bold"
            >
              Book Cab
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-100"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#FAB304]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-b border-gray-200 px-4 pt-3 pb-6 space-y-2 max-h-[82vh] overflow-y-auto"
          >
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-gray-800 hover:bg-amber-50"
            >
              Home
            </Link>
            <Link
              href="/#routes"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-gray-800 hover:bg-amber-50"
            >
              Outstation
            </Link>
            <Link
              href="/#services"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-gray-800 hover:bg-amber-50"
            >
              Local City
            </Link>
            <Link
              href="/#fleet"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-gray-800 hover:bg-amber-50"
            >
              Vehicles
            </Link>
            <Link
              href="/#cities"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-gray-800 hover:bg-amber-50"
            >
              Cities
            </Link>
            <Link
              href="/#guides"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-gray-800 hover:bg-amber-50"
            >
              Blogs & Travel Guides
            </Link>
            <Link
              href="/#about"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-gray-800 hover:bg-amber-50"
            >
              About Taxiya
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
                  onOpenBookingModal();
                }}
                className="w-full btn-brand-yellow py-2.5 text-xs font-bold"
              >
                Login / Sign Up
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
