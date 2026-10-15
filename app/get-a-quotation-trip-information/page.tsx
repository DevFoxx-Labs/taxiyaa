"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calculator, CheckCircle2, Phone, Calendar, MapPin, Users, Send, ArrowRight } from "lucide-react";

export default function GetQuotationPage() {
  const [tripType, setTripType] = useState("outstation_oneway");
  const [fromCity, setFromCity] = useState("Mumbai");
  const [toCity, setToCity] = useState("Pune");
  const [date, setDate] = useState("");
  const [vehicle, setVehicle] = useState("Sedan (Swift Dzire)");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [passengers, setPassengers] = useState("2");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const waText = `Hello Taxiyaa! 📋\n\nI need a Trip Quotation:\n- Type: ${tripType}\n- From: ${fromCity}\n- To: ${toCity}\n- Date: ${date}\n- Vehicle: ${vehicle}\n- Passengers: ${passengers}\n- Name: ${name}\n- Phone: ${phone}`;
    window.open(`https://wa.me/916392767985?text=${encodeURIComponent(waText)}`, "_blank");
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#FFF8F2] text-gray-900 font-sans selection:bg-[#FAB304] selection:text-gray-950">
      <Navbar />

      {/* Hero Header */}
      <section className="relative overflow-hidden pt-28 sm:pt-36 pb-16 bg-gradient-to-b from-amber-50/70 via-white to-[#FFF8F2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <nav className="flex items-center justify-center gap-2 text-xs text-gray-500 font-medium mb-2">
            <Link href="/" className="hover:text-gray-900 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-900 font-semibold">Get a Quotation</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-950 text-xs font-bold">
            <Calculator className="w-3.5 h-3.5 text-[#FAB304]" />
            <span>Instant Free Trip Estimation</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black text-gray-950 tracking-tight leading-tight">
            Get a Free Quotation &amp; Trip Information
          </h1>

          <p className="text-base sm:text-lg text-gray-600 font-medium max-w-xl mx-auto leading-relaxed">
            Fill in your travel details below to receive an upfront, itemized fare breakdown with zero surge pricing.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-14 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-10 shadow-sm space-y-6">
          {submitted ? (
            <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="font-extrabold text-xl text-emerald-950">Quotation Request Forwarded!</h3>
              <p className="text-xs sm:text-sm text-emerald-800 max-w-md mx-auto">
                Your quotation request has been sent to our dispatch desk via WhatsApp. A travel consultant will reply with exact vehicle availability and inclusive pricing within minutes.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-3 text-xs font-bold text-emerald-900 underline"
              >
                Request Another Quote
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Trip Type Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-800 uppercase tracking-wider">Trip Category</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: "outstation_oneway", label: "Outstation One-Way" },
                    { id: "outstation_round", label: "Round Trip" },
                    { id: "local_rental", label: "Local Hourly" },
                    { id: "airport_transfer", label: "Airport Transfer" },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTripType(t.id)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                        tripType === t.id
                          ? "bg-[#FAB304] text-gray-950 border-[#FAB304] shadow-xs"
                          : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Locations */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-800">From / Pickup City</label>
                  <input
                    type="text"
                    required
                    value={fromCity}
                    onChange={(e) => setFromCity(e.target.value)}
                    placeholder="e.g. Mumbai / Delhi / Pune"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-800">To / Destination City</label>
                  <input
                    type="text"
                    required
                    value={toCity}
                    onChange={(e) => setToCity(e.target.value)}
                    placeholder="e.g. Pune / Agra / Jaipur / Shirdi"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              {/* Date & Vehicle */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-800">Date of Travel</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-800">Preferred Vehicle</label>
                  <select
                    value={vehicle}
                    onChange={(e) => setVehicle(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-amber-400 bg-white"
                  >
                    <option>Sedan (Swift Dzire / Etios - 4 Seats)</option>
                    <option>Family SUV (Maruti Ertiga - 6 Seats)</option>
                    <option>Luxury SUV (Toyota Innova Crysta - 7 Seats)</option>
                    <option>VIP Monocoque (Force Urbania - 13/17 Seats)</option>
                    <option>Maharaja Tempo Traveller (1x1 VIP Recliner - 12 Seats)</option>
                    <option>Tempo Traveller (17/26 Seater Minibus)</option>
                    <option>Luxury Tourist Bus (Volvo / Washroom Coach - 45 Seats)</option>
                  </select>
                </div>
              </div>

              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-800">Your Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Anand Sharma"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-800">Mobile Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="btn-brand-yellow w-full py-3.5 rounded-full text-xs sm:text-sm font-bold text-gray-950 shadow-xs inline-flex items-center justify-center gap-2 cursor-pointer hover:shadow-md transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Get Instant WhatsApp Quotation ➔</span>
                </button>
              </div>

              <p className="text-[11px] text-gray-500 text-center">
                🔒 We respect your privacy under India&apos;s DPDP Act, 2023. No spam, ever.
              </p>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}

