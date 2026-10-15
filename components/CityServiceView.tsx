"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CityData, CityServiceItem } from "@/data/citiesData";
import { CheckCircle2, ArrowRight, Phone, ShieldCheck, MapPin, Users, Fuel, Sparkles, Star } from "lucide-react";

export default function CityServiceView({
  city,
  service,
}: {
  city: CityData;
  service: CityServiceItem;
}) {
  const whatsappUrl = `https://wa.me/916392767985?text=${encodeURIComponent(
    `Hello Taxiyaa! I want to book ${service.title} in ${city.name}. Please share availability and exact quotation.`
  )}`;

  return (
    <main className="min-h-screen bg-[#FFF8F2] text-gray-900 font-sans selection:bg-[#FAB304] selection:text-gray-950">
      <Navbar />

      {/* Hero Header */}
      <section className="relative overflow-hidden pt-28 sm:pt-36 pb-16 bg-gradient-to-b from-amber-50/70 via-white to-[#FFF8F2]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs text-gray-500 font-medium">
            <Link href="/" className="hover:text-gray-900 transition-colors">Home</Link>
            <span>/</span>
            <Link href={`/${city.slug}`} className="hover:text-gray-900 transition-colors">{city.name}</Link>
            <span>/</span>
            <span className="text-gray-900 font-semibold">{service.title}</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-950 text-xs font-bold">
            <MapPin className="w-3.5 h-3.5 text-[#FAB304]" />
            <span>{city.name} Official Fleet</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-gray-950 tracking-tight leading-tight">
            {service.title}
          </h1>

          <p className="text-base sm:text-lg text-gray-600 font-medium max-w-3xl leading-relaxed">
            {service.description} Available across {city.name} with 24/7 doorstep pickup, experienced background-verified chauffeurs, and 100% transparent pricing starting at <strong>{service.startingPrice}</strong>.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brand-yellow px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold text-gray-950 shadow-sm inline-flex items-center gap-2 hover:shadow-md transition-all"
            >
              <span>Instant WhatsApp Booking ➔</span>
            </a>
            <a
              href="tel:+916392767985"
              className="px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold bg-white text-gray-900 border border-gray-200 shadow-2xs hover:border-amber-400 inline-flex items-center gap-2 transition-all"
            >
              <Phone className="w-4 h-4 text-[#FAB304]" />
              <span>Call Dispatch: +91 63927 67985</span>
            </a>
          </div>
        </div>
      </section>

      {/* Main Details */}
      <section className="py-14 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Specifications Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-6 bg-white rounded-3xl border border-gray-200 shadow-2xs space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-800 font-bold">
              <Users className="w-5 h-5 text-[#FAB304]" />
            </div>
            <h3 className="font-extrabold text-gray-950 text-base">Seating Capacity</h3>
            <p className="text-xs sm:text-sm text-gray-600">{service.capacity}</p>
          </div>

          <div className="p-6 bg-white rounded-3xl border border-gray-200 shadow-2xs space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-800 font-bold">
              <Fuel className="w-5 h-5 text-emerald-600" />
            </div>
            <h3 className="font-extrabold text-gray-950 text-base">Transparent Tariff</h3>
            <p className="text-xs sm:text-sm text-emerald-700 font-bold">Starting from {service.startingPrice}</p>
          </div>

          <div className="p-6 bg-white rounded-3xl border border-gray-200 shadow-2xs space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-800 font-bold">
              <ShieldCheck className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="font-extrabold text-gray-950 text-base">Vehicle Class</h3>
            <p className="text-xs sm:text-sm text-gray-600">{service.vehicleType}</p>
          </div>
        </div>

        {/* Key Features & Vehicles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl border border-gray-200 p-8 space-y-4 shadow-2xs">
            <h3 className="text-lg font-black text-gray-950 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#FAB304]" />
              <span>Service Features &amp; Standards</span>
            </h3>
            <div className="space-y-3 pt-2">
              {service.features.map((f, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-gray-200 p-8 space-y-4 shadow-2xs">
            <h3 className="text-lg font-black text-gray-950 flex items-center gap-2">
              <Star className="w-5 h-5 text-[#FAB304]" />
              <span>Recommended Models in Fleet</span>
            </h3>
            <div className="space-y-3 pt-2">
              {service.recommendedVehicles.map((v, idx) => (
                <div key={idx} className="p-3 bg-amber-50/40 rounded-xl border border-amber-100 flex items-center justify-between text-xs sm:text-sm">
                  <span className="font-bold text-gray-900">{v}</span>
                  <span className="text-amber-900 font-bold text-xs bg-amber-100 px-2 py-0.5 rounded">All India Permit</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Booking Box */}
        <div className="p-8 sm:p-10 rounded-3xl bg-white border-2 border-amber-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-xl font-black text-gray-950">Book {service.title} Today</h4>
            <p className="text-xs sm:text-sm text-gray-600">
              Immediate confirmation, clean AC vehicles, and 24/7 dedicated trip support across {city.name}.
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-brand-yellow px-8 py-3.5 rounded-full text-xs sm:text-sm font-bold text-gray-950 shadow-xs whitespace-nowrap"
          >
            Confirm via WhatsApp ➔
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}

