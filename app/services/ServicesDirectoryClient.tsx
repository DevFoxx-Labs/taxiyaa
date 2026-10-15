"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import BookingModal from "@/components/BookingModal";
import { 
  Car, Users, Briefcase, Sparkles, 
  ArrowRight, ShieldCheck, ChevronRight, Bus, HeartHandshake, Plane
} from "lucide-react";
import { motion } from "framer-motion";

export default function ServicesDirectoryClient() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalService, setModalService] = useState("Vehicle Rental");

  const services = [
    {
      title: "Hire Car on Rent & SUV on Rent",
      slug: "hire-car-on-rent-suv-on-rent",
      description: "Clean, verified Hatchbacks, Executive Sedans (Dzire, Etios), and Family SUVs (Ertiga, Innova Crysta) for local city, outstation, and airport transfers.",
      capacity: "4 - 7 Passengers",
      price: "From ₹12/km",
      badge: "Most Popular",
      image: "/images/fleet/ertiga_suv.jpg",
      icon: Car,
    },
    {
      title: "Hire Tempo Traveller on Rent",
      slug: "hire-tempo-traveller-on-rent",
      description: "9, 12, 16, 20 & 26-seater Force Tempo Travellers equipped with push-back seats, separate AC vents, high luggage storage, and experienced highway captains.",
      capacity: "9 - 26 Passengers",
      price: "From ₹22/km",
      badge: "Group Travel",
      image: "/images/ai_vehicle_tempo.png",
      icon: Users,
    },
    {
      title: "Maharaja Tempo Traveller 1x1 Recliner",
      slug: "maharaja-tempo-traveller-on-rent",
      description: "Ultra-luxury VIP 1x1 Maharaja seating with plush leather recliners, individual LED screens, ambient mood lighting, and onboard charging points.",
      capacity: "9 - 12 VIP Seats",
      price: "From ₹28/km",
      badge: "VIP Luxury",
      image: "/images/fleet/tempo_interior.jpg",
      icon: Sparkles,
    },
    {
      title: "Hire Minibus on Rent (20 to 33 Seater)",
      slug: "hire-minibus-on-rent",
      description: "Comfortable air-conditioned mini coaches for family reunions, school excursions, corporate team offsites, and local event shuttles.",
      capacity: "20 - 33 Passengers",
      price: "Custom Package",
      badge: "Mid Size Groups",
      image: "/images/services/service_bus.jpg",
      icon: Bus,
    },
    {
      title: "Hire Luxury Bus on Rent & Volvo Coaches",
      slug: "hire-luxury-bus-on-rent",
      description: "35, 45, and 53-seater multi-axle luxury Volvo, Scania, and BharatBenz coaches with air-suspension, chemical toilets, and sleeper berths.",
      capacity: "35 - 53 Passengers",
      price: "Custom Charter",
      badge: "Large Events",
      image: "/images/fleet/volvo_bus.jpg",
      icon: Bus,
    },
    {
      title: "Hire Luxury Cars, Luxury SUVs & Vans",
      slug: "hire-luxury-cars-luxury-suvs-luxury-vans-on-rent",
      description: "Premium chauffeur-driven Mercedes-Benz, BMW, Audi, Toyota Fortuner, and Force Urbania for VIP delegates, diplomatic visits, and celebrity travel.",
      capacity: "3 - 7 Passengers",
      price: "From ₹4,500/8hrs",
      badge: "Executive VIP",
      image: "/images/ai_vehicle_luxury.png",
      icon: Sparkles,
    },
    {
      title: "Local Travel, City Tours & Airport Transfers",
      slug: "local-travel-city-tours-airport-transfers",
      description: "Dedicated airport pickups with flight monitoring and doorstep drops, 4hr/40km or 8hr/80km local sightseeing packages with zero surge.",
      capacity: "4 - 16 Passengers",
      price: "From ₹1,499 Flat",
      badge: "City & Airport",
      image: "/images/airport_transfer.jpg",
      icon: Plane,
    },
    {
      title: "Corporate Travel & Staff Transportation",
      slug: "corporate-travel-staff-transportation-services-in-india",
      description: "Scalable daily employee commute shuttles, corporate cab rosters, monthly billing with GST invoices, and real-time enterprise fleet management.",
      capacity: "Enterprise Fleets",
      price: "Corporate Contracts",
      badge: "B2B Solutions",
      image: "/images/services/service_corporate.jpg",
      icon: Briefcase,
    },
    {
      title: "Wedding Car Rental & Wedding Bus Rental",
      slug: "wedding-car-rental-wedding-bus-rental",
      description: "Decorated luxury bridal cars, vintage cars, and guest transfer buses ensuring seamless baraat and reception logistics for destination weddings.",
      capacity: "Bridal & Baraat",
      price: "Custom Wedding Packages",
      badge: "Weddings",
      image: "/images/wedding_car.jpg",
      icon: HeartHandshake,
    },
    {
      title: "Vacations, Holidays & Pilgrimage Bus Rental",
      slug: "vacations-holidays-pilgrimage-bus-rental",
      description: "All-inclusive road trip packages for Char Dham Yatra, Ashtavinayak, Jyotirlinga circuits, Rajasthan royal tours, and Himalayan holidays.",
      capacity: "Families & Yatris",
      price: "All-Inclusive Tours",
      badge: "Spiritual & Holidays",
      image: "/images/shirdi_temple.jpg",
      icon: Sparkles,
    },
  ];

  const handleOpenBooking = (serviceName?: string) => {
    if (serviceName) setModalService(serviceName);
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
              <span className="text-gray-900">Services &amp; Fleets Directory</span>
            </nav>

            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-950 text-xs font-bold">
                <Car className="w-3.5 h-3.5 text-[#FAB304]" />
                <span>Pan-India Commercial Fleet Network • 10 Core Services</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-gray-950 tracking-tight leading-tight">
                Vehicle Rentals &amp; <span className="text-[#FAB304]">Chauffeur Services</span>
              </h1>

              <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
                From budget sedans and luxury SUVs to 26-seater Maharaja Tempo Travellers and 53-seater Volvo buses. Transparent quotes, verified professional drivers, and clean sanitized vehicles.
              </p>
            </div>
          </div>
        </section>

        {/* Services Directory Grid */}
        <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <motion.div
                  key={item.slug}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="bg-white rounded-3xl border border-gray-200/90 shadow-2xs hover:shadow-xl hover:border-amber-400 transition-all flex flex-col justify-between overflow-hidden group"
                >
                  {/* Photo Thumbnail */}
                  <div className="h-44 sm:h-48 overflow-hidden bg-gray-100 relative">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-black/60 backdrop-blur-md text-amber-300 border border-amber-300/30">
                        {item.badge}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <h3 className="text-lg font-black leading-tight drop-shadow-xs">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="grid grid-cols-2 gap-2 py-2.5 px-3 bg-amber-50/50 rounded-xl border border-amber-100/60 text-xs">
                      <div className="flex items-center gap-1.5 text-gray-700 font-semibold">
                        <Users className="w-3.5 h-3.5 text-[#FAB304]" />
                        <span>{item.capacity}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-gray-700 font-semibold justify-end">
                        <span className="text-[#B45309] font-bold">{item.price}</span>
                      </div>
                    </div>

                    {/* CTAs */}
                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => handleOpenBooking(item.title)}
                        className="px-3.5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold rounded-lg transition-colors cursor-pointer"
                      >
                        Quick Quote
                      </button>

                      <Link
                        href={`/${item.slug}`}
                        className="inline-flex items-center gap-1 px-4 py-2 bg-[#FAB304] hover:bg-amber-400 text-gray-950 text-xs font-bold rounded-lg shadow-2xs hover:shadow-xs transition-all"
                      >
                        <span>Explore Fleet</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>
      </div>

      <Footer />
      <FloatingWhatsApp onOpenBookingModal={() => handleOpenBooking("Services Help")} />
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultService={modalService}
      />
    </main>
  );
}

