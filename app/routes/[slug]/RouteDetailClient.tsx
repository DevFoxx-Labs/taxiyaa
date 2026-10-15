"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import BookingModal from "@/components/BookingModal";
import { RouteItem } from "@/data/routesData";
import { MapPin, Clock, ShieldCheck, ChevronRight, Phone, ArrowLeft, Car, HelpCircle, Compass } from "lucide-react";

interface RouteDetailClientProps {
  routeItem: RouteItem;
}

export default function RouteDetailClient({ routeItem }: RouteDetailClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <main className="min-h-screen bg-white text-gray-900 flex flex-col selection:bg-[#FAB304] selection:text-gray-900">
      <Navbar onOpenBookingModal={() => setIsModalOpen(true)} />

      {/* Hero Header */}
      <section className="relative py-16 bg-[#FDFBF7] border-b border-gray-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="space-y-4">
            <Link
              href="/#routes"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#D97706] hover:underline uppercase tracking-wider"
            >
              <ArrowLeft className="w-4 h-4" /> Back to All Routes
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-[#B45309] text-xs font-bold uppercase">
                {routeItem.category} Circuit
              </span>
              <span className="text-xs font-semibold text-gray-600 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#FAB304]" /> {routeItem.duration}
              </span>
              <span className="text-xs font-semibold text-gray-600 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#FAB304]" /> {routeItem.distance}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-gray-900 tracking-tight leading-tight">
              {routeItem.title}
            </h1>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => setIsModalOpen(true)}
                className="btn-brand-yellow px-6 py-3 text-xs font-bold uppercase flex items-center gap-2 shadow-xs cursor-pointer"
              >
                <span>Book This Route</span>
                <ChevronRight className="w-4 h-4 stroke-[3]" />
              </button>
              <a
                href="tel:+916392767985"
                className="px-6 py-3 rounded-lg border border-gray-300 bg-white text-gray-800 text-xs font-bold uppercase hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#FAB304]" />
                <span>Call Helpline</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Details */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Column: Route Deep Dive */}
            <div className="lg:col-span-8 space-y-8">
              {/* Image Banner */}
              <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm h-72 sm:h-80 relative bg-gray-100">
                <img
                  src={routeItem.heroImage}
                  alt={routeItem.title}
                  width={800}
                  height={320}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Description */}
              <div className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Route Overview & Highway Guide</h2>
                <p className="text-sm text-gray-600 leading-relaxed font-normal">
                  {routeItem.description}
                </p>
              </div>

              {/* Highlights */}
              <div className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Trip Highlights & Advantages</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {routeItem.highlights.map((h, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-gray-50 border border-gray-100 flex items-start gap-3">
                      <ShieldCheck className="w-5 h-5 text-[#D97706] flex-shrink-0 mt-0.5" />
                      <span className="text-xs font-semibold text-gray-800">{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Attractions */}
              <div className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <Compass className="w-5 h-5 text-[#FAB304]" /> Key Sightseeing & Stopovers
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {routeItem.keyAttractions.map((spot, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-gray-50 border border-gray-100 text-center">
                      <span className="text-xs font-bold text-gray-800">{spot}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Vehicle Options & Fare Rates */}
              <div className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <Car className="w-5 h-5 text-[#FAB304]" /> Recommended Fleet Options
                </h2>
                <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-2xs">
                  <div className="grid grid-cols-12 bg-gray-50 p-3 text-xs font-bold uppercase text-gray-600 border-b border-gray-200">
                    <div className="col-span-6">Vehicle Name</div>
                    <div className="col-span-3">Seating Type</div>
                    <div className="col-span-3 text-right">Dispatch Status</div>
                  </div>
                  <div className="divide-y divide-gray-100">
                    {routeItem.recommendedFleet.map((f, idx) => (
                      <div key={idx} className="grid grid-cols-12 p-3 text-xs items-center">
                        <div className="col-span-6 font-bold text-gray-900">{f.vehicle}</div>
                        <div className="col-span-3 font-medium text-gray-600">{f.type}</div>
                        <div className="col-span-3 text-right font-bold text-[#D97706]">Ready for Dispatch</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* FAQs */}
              {routeItem.faqs && routeItem.faqs.length > 0 && (
                <div className="space-y-4 pt-4 border-t border-gray-100">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-[#FAB304]" /> Route FAQs
                  </h2>
                  <div className="space-y-3">
                    {routeItem.faqs.map((faq, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-gray-50 border border-gray-100 space-y-1">
                        <h3 className="text-sm font-bold text-gray-900">{faq.question}</h3>
                        <p className="text-xs text-gray-600 font-normal leading-relaxed">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Quick Booking Card Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-5 shadow-xs sticky top-28">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold tracking-widest text-[#D97706] uppercase">
                    INSTANT ROUTE BOOKING
                  </span>
                  <h3 className="text-lg font-bold text-gray-900">{routeItem.from} ➔ {routeItem.to}</h3>
                  <p className="text-xs text-gray-500 font-normal">
                    Pre-book your intercity cab with zero surge fees & instant WhatsApp dispatch confirmation.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold text-gray-600">
                    <span>Starting Fare</span>
                    <span className="text-[#D97706] font-bold text-sm">{routeItem.startingFare}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-semibold text-gray-600">
                    <span>Est. Distance</span>
                    <span className="text-gray-900 font-bold">{routeItem.distance}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-semibold text-gray-600">
                    <span>Est. Travel Time</span>
                    <span className="text-gray-900 font-bold">{routeItem.duration}</span>
                  </div>
                </div>

                <button
                  onClick={() => setIsModalOpen(true)}
                  className="btn-brand-yellow w-full py-3 uppercase text-xs font-bold tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Book {routeItem.title}</span>
                  <ChevronRight className="w-4 h-4 stroke-[3]" />
                </button>

                <div className="pt-1 text-center">
                  <a
                    href="tel:+916392767985"
                    className="text-xs font-semibold text-gray-600 hover:text-[#D97706] flex items-center justify-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#FAB304]" />
                    <span>Helpline: +91 63927 67985</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp onOpenBookingModal={() => setIsModalOpen(true)} />

      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultService={`Outstation - ${routeItem.title}`}
      />
    </main>
  );
}
