"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CityData } from "@/data/citiesData";
import { 
  Car, Shield, Clock, Phone, MapPin, 
  CheckCircle2, ArrowRight, Plane, Star, 
  Users, Fuel, Sparkles 
} from "lucide-react";

export default function CityHubView({ city }: { city: CityData }) {
  const whatsappUrl = `https://wa.me/916392767985?text=${encodeURIComponent(
    `Hello Taxiyaa! I want to book a cab / tempo traveller in ${city.name}. Please share details & fares.`
  )}`;

  return (
    <main className="min-h-screen bg-[#FFF8F2] text-gray-900 font-sans selection:bg-[#FAB304] selection:text-gray-950">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-28 sm:pt-36 pb-16 bg-gradient-to-b from-amber-50/70 via-white to-[#FFF8F2]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs text-gray-500 font-medium mb-4">
            <Link href="/" className="hover:text-gray-900 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-900 font-semibold">{city.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-950 text-xs font-bold">
                <MapPin className="w-3.5 h-3.5 text-[#FAB304]" />
                <span>{city.region} · 24/7 Cab &amp; Bus Network</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-gray-950 tracking-tight leading-tight">
                {city.tagline}
              </h1>

              <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
                {city.description}
              </p>

              <div className="flex items-center gap-3 text-xs sm:text-sm text-gray-700 bg-white/80 p-3 rounded-xl border border-gray-200">
                <Plane className="w-4 h-4 text-[#FAB304] flex-shrink-0" />
                <span><strong>Airport Connectivity:</strong> {city.airport}</span>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brand-yellow px-6 py-3 rounded-full text-xs sm:text-sm font-bold text-gray-950 shadow-sm inline-flex items-center gap-2 hover:shadow-md transition-all"
                >
                  <span>Book Ride in {city.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="tel:+916392767985"
                  className="px-6 py-3 rounded-full text-xs sm:text-sm font-bold bg-white text-gray-900 border border-gray-200 hover:border-amber-400 shadow-2xs inline-flex items-center gap-2 transition-all"
                >
                  <Phone className="w-4 h-4 text-[#FAB304]" />
                  <span>Call 24/7: +91 63927 67985</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border border-gray-200 bg-white group">
                <img
                  src={city.heroImage}
                  alt={city.name}
                  className="w-full h-80 object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 text-white">
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Verified Commercial Network</span>
                  <h3 className="text-xl font-black">{city.name} City Fleet</h3>
                  <p className="text-xs text-gray-200 mt-1">Starting from ₹12/km · ₹0 Surge Guarantee</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-14 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-amber-800 uppercase tracking-widest">Available Fleets</span>
          <h2 className="text-2xl sm:text-4xl font-black text-gray-950 tracking-tight">
            Vehicle &amp; Cab Services in {city.name}
          </h2>
          <p className="text-xs sm:text-sm text-gray-600">
            Book online with upfront transparent fares, background-checked chauffeurs, and instant GPS tracking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {city.services.map((srv, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl border border-gray-200 p-6 shadow-2xs hover:shadow-md hover:border-amber-300 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold">
                    {srv.badge}
                  </span>
                  <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
                    From {srv.startingPrice}
                  </span>
                </div>

                <h3 className="text-lg font-black text-gray-950">
                  {srv.title}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {srv.description}
                </p>

                <div className="space-y-1.5 pt-2 border-t border-gray-100 text-xs text-gray-700">
                  {srv.features.map((f, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-gray-100">
                <Link
                  href={`/${city.slug}/${srv.slug}`}
                  className="text-xs font-bold text-amber-800 hover:text-amber-900 underline inline-flex items-center gap-1"
                >
                  <span>View Rates &amp; Details</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
                <a
                  href={`https://wa.me/916392767985?text=${encodeURIComponent(
                    `Hello Taxiyaa! I want to book ${srv.title} in ${city.name}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brand-yellow px-3.5 py-1.5 rounded-full text-xs font-bold text-gray-950 shadow-2xs"
                >
                  Book Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Local Hourly Packages Table */}
      {city.localPackages && city.localPackages.length > 0 && (
        <section className="py-12 bg-white border-y border-gray-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="text-center space-y-1">
              <span className="text-xs font-bold text-amber-800 uppercase tracking-widest">Local City Rentals</span>
              <h3 className="text-xl sm:text-2xl font-black text-gray-950">
                {city.name} Local Hourly Rental Tariffs
              </h3>
              <p className="text-xs text-gray-500">Fixed packages for shopping, meetings, and local city tours</p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-2xs">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead className="bg-gray-50 text-gray-900 font-bold border-b border-gray-200">
                  <tr>
                    <th className="p-3.5">Package</th>
                    <th className="p-3.5">Included Distance</th>
                    <th className="p-3.5">Sedan (Dzire/Etios)</th>
                    <th className="p-3.5">SUV (Ertiga/Innova)</th>
                    <th className="p-3.5">Tempo Traveller</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700 font-medium">
                  {city.localPackages.map((pkg, idx) => (
                    <tr key={idx} className="hover:bg-amber-50/20">
                      <td className="p-3.5 font-bold text-gray-950">{pkg.hours}</td>
                      <td className="p-3.5">{pkg.distance}</td>
                      <td className="p-3.5 font-bold text-amber-900">{pkg.sedan}</td>
                      <td className="p-3.5 font-bold text-amber-900">{pkg.suv}</td>
                      <td className="p-3.5 font-bold text-amber-900">{pkg.tempo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Popular Outstation Routes from this city */}
      {city.popularRoutes && city.popularRoutes.length > 0 && (
        <section className="py-14 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-amber-800 uppercase tracking-widest">Intercity Travel</span>
              <h3 className="text-xl sm:text-2xl font-black text-gray-950">
                Popular Outstation Routes from {city.name}
              </h3>
            </div>
            <Link href="/#routes" className="text-xs font-bold text-amber-800 underline">
              View All India Routes ➔
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {city.popularRoutes.map((r, idx) => (
              <div
                key={idx}
                className="p-5 bg-white rounded-2xl border border-gray-200 flex items-center justify-between shadow-2xs hover:border-amber-300 transition-all"
              >
                <div>
                  <h4 className="font-extrabold text-gray-950 text-sm">{city.name} → {r.to}</h4>
                  <p className="text-xs text-gray-500 mt-0.5">{r.distance} · ~{r.time}</p>
                  <span className="text-xs font-bold text-emerald-700 mt-1 inline-block">Starting {r.startingFare}</span>
                </div>
                <a
                  href={`https://wa.me/916392767985?text=${encodeURIComponent(
                    `Hello Taxiyaa! I want to book a cab from ${city.name} to ${r.to}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brand-yellow px-3 py-1.5 rounded-full text-xs font-bold text-gray-950 shadow-2xs"
                >
                  Book
                </a>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Bottom CTA */}
      <section className="py-12 bg-white border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
          <h3 className="text-2xl font-black text-gray-950">
            Need a Custom Cab or Fleet Solution in {city.name}?
          </h3>
          <p className="text-xs sm:text-sm text-gray-600 max-w-xl mx-auto">
            Our 24/7 local dispatch controllers can coordinate custom corporate rentals, wedding convoys, and outstation trips with instant quotes.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brand-yellow px-7 py-3 rounded-full text-xs sm:text-sm font-bold text-gray-950 shadow-sm"
            >
              Chat on WhatsApp ➔
            </a>
            <a
              href="tel:+916392767985"
              className="px-7 py-3 rounded-full text-xs sm:text-sm font-bold bg-white text-gray-900 border border-gray-200 shadow-2xs hover:border-amber-400"
            >
              Call +91 63927 67985
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

