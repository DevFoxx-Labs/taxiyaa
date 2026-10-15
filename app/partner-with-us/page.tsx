"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { UserCheck, IndianRupee, TrendingUp, ShieldCheck, FileCheck, CheckCircle2, ArrowRight, Phone, MessageSquare, Building2, Truck } from "lucide-react";

export default function PartnerWithUsPage() {
  const [vendorType, setVendorType] = useState("owner_driver");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [vehicleType, setVehicleType] = useState("Sedan");
  const [vehicleCount, setVehicleCount] = useState("1");
  const [submitted, setSubmitted] = useState(false);

  const perks = [
    {
      title: "Consistent Bookings",
      description: "Get regular long-distance outstation and airport transfer bookings across all seasons.",
      icon: TrendingUp,
    },
    {
      title: "Transparent Weekly Payouts",
      description: "Direct bank settlements every Tuesday with detailed trip logs and zero hidden deductions.",
      icon: IndianRupee,
    },
    {
      title: "Reduced Return Deadheads",
      description: "Our smart dispatch system matches you with return loads so you don't travel empty.",
      icon: Truck,
    },
    {
      title: "24/7 Operator Helpline",
      description: "Dedicated vendor support desk for en-route assistance, toll disputes, and emergency breakdown relays.",
      icon: Phone,
    },
  ];

  const requiredDocuments = [
    "Commercial Registration Certificate (Yellow Plate RC)",
    "Commercial Driving Licence with Transport Badge",
    "Comprehensive Commercial Vehicle Insurance Policy",
    "Valid Vehicle Fitness & Pollution (PUC) Certificate",
    "All India Tourist Permit (AITP) or State Tourist Permit",
    "Police Verification Certificate of Driver(s)",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hello Taxiyaa Partner Desk! 🤝\n\nI want to register as a Vendor / Fleet Partner:\n- *Category*: ${vendorType}\n- *Name*: ${fullName}\n- *Phone*: ${phone}\n- *City*: ${city}\n- *Vehicle*: ${vehicleType}\n- *Fleet Size*: ${vehicleCount}`;
    window.open(`https://wa.me/916392767985?text=${encodeURIComponent(message)}`, "_blank");
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#FDFBF7] text-gray-900 flex flex-col selection:bg-[#FAB304] selection:text-gray-950">
      <Navbar />

      {/* Hero Header */}
      <section className="relative bg-white border-b border-gray-200 py-16 sm:py-24 overflow-hidden">
        {/* Scenic Background with mascot and van */}
        <div className="absolute inset-0 z-0 opacity-15 pointer-events-none">
          <img
            src="/images/ai_vendor_banner.png"
            alt="Taxiyaa Vendor Network"
            className="w-full h-full object-cover object-center"
          />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-950 text-xs font-bold">
            <Building2 className="w-4 h-4 text-[#FAB304]" />
            <span>Official Vendor &amp; Fleet Partner Program</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-950 tracking-tight leading-tight">
            Grow Your Travel Business <br className="hidden sm:inline" />
            with <span className="text-[#FAB304]">Taxiyaa</span>
          </h1>

          <p className="text-sm sm:text-base text-gray-600 font-medium max-w-2xl mx-auto">
            Partner with India&apos;s leading intercity cab platform. List your Sedan, SUV, or Tempo Traveller to receive verified bookings with guaranteed weekly payouts.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Perks Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {perks.map((p, idx) => {
              const Icon = p.icon;
              return (
                <div
                  key={idx}
                  className="p-5 bg-white rounded-2xl border border-gray-200 shadow-2xs hover:shadow-md transition-all space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FAB304] flex items-center justify-center text-gray-950 font-bold">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-extrabold text-gray-950 text-sm">{p.title}</h3>
                  <p className="text-xs text-gray-500 font-medium leading-relaxed">
                    {p.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Registration Form & Requirements Two-Column */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Registration Form */}
            <div className="lg:col-span-7 bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-sm space-y-5">
              <div className="space-y-1">
                <h2 className="text-xl sm:text-2xl font-black text-gray-950 tracking-tight">
                  Vendor Partner Registration
                </h2>
                <p className="text-xs text-gray-500">
                  Fill in your details below. Our partner onboarding manager will reach out within 2 hours.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Vendor Category */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-800">You Are Registering As:</label>
                  <div className="grid grid-cols-3 gap-2 text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => setVendorType("Individual Owner-Driver")}
                      className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                        vendorType === "Individual Owner-Driver"
                          ? "bg-[#FAB304] border-[#FAB304] text-gray-950"
                          : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      Owner Driver
                    </button>
                    <button
                      type="button"
                      onClick={() => setVendorType("Fleet Operator (2+ Cabs)")}
                      className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                        vendorType === "Fleet Operator (2+ Cabs)"
                          ? "bg-[#FAB304] border-[#FAB304] text-gray-950"
                          : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      Fleet Owner
                    </button>
                    <button
                      type="button"
                      onClick={() => setVendorType("Travel Agency / Operator")}
                      className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                        vendorType === "Travel Agency / Operator"
                          ? "bg-[#FAB304] border-[#FAB304] text-gray-950"
                          : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      Travel Agent
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-800">Full Name</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Rajesh Kumar"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-800">WhatsApp / Mobile Number</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1 sm:col-span-1">
                    <label className="text-xs font-bold text-gray-800">Operating City</label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Delhi, Jaipur"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div className="space-y-1 sm:col-span-1">
                    <label className="text-xs font-bold text-gray-800">Vehicle Category</label>
                    <select
                      value={vehicleType}
                      onChange={(e) => setVehicleType(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-amber-400 bg-white"
                    >
                      <option value="Hatchback">Hatchback (Swift, i10)</option>
                      <option value="Sedan">Sedan (Dzire, Etios)</option>
                      <option value="SUV">SUV (Ertiga, Innova)</option>
                      <option value="Tempo Traveller">Tempo Traveller (12-16s)</option>
                      <option value="Luxury Car">Luxury (Fortuner, BMW)</option>
                    </select>
                  </div>
                  <div className="space-y-1 sm:col-span-1">
                    <label className="text-xs font-bold text-gray-800">No. of Vehicles</label>
                    <input
                      type="number"
                      min="1"
                      value={vehicleCount}
                      onChange={(e) => setVehicleCount(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full btn-brand-yellow py-3 rounded-xl text-xs sm:text-sm font-bold text-gray-950 shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Submit &amp; Connect with Vendor Desk</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </button>

                <p className="text-[11px] text-gray-500 text-center">
                  By submitting, you consent to our onboarding team contacting you on WhatsApp/Phone.
                </p>
              </form>
            </div>

            {/* Right: Required Documents & Driver DPDP Notice */}
            <div className="lg:col-span-5 space-y-6">
              {/* Mandatory Checklist Card */}
              <div className="bg-white rounded-3xl border border-gray-200 p-6 space-y-4 shadow-2xs">
                <div className="flex items-center gap-2">
                  <FileCheck className="w-5 h-5 text-[#FAB304]" />
                  <h3 className="font-extrabold text-gray-950 text-base">Mandatory Verification Checklist</h3>
                </div>
                <p className="text-xs text-gray-500">
                  Required under Motor Vehicles Aggregator Guidelines, 2020:
                </p>
                <div className="space-y-2.5 pt-1">
                  {requiredDocuments.map((doc, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs font-medium text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>{doc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* DPDP Act 2023 Driver Partner Notice */}
              <div className="bg-white rounded-3xl border border-amber-200 p-6 space-y-3 shadow-2xs">
                <div className="flex items-center gap-2 text-amber-950 font-bold text-sm">
                  <ShieldCheck className="w-4 h-4 text-[#FAB304]" />
                  <span>Driver &amp; Partner Privacy Notice (DPDP Act, 2023)</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Taxiyaa values the privacy of its driver-partners. In accordance with the <strong>Digital Personal Data Protection Act, 2023</strong>:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-[11px] text-gray-600 leading-relaxed">
                  <li>Your KYC details (Driving License, RC, Bank Details) are processed strictly for legal verification and automated direct payment settlement.</li>
                  <li>In-vehicle GPS telemetry is tracked during active assigned trips exclusively for trip execution, route navigation, and passenger &amp; driver safety.</li>
                  <li>Driver ratings and performance feedback are maintained transparently with the right of correction.</li>
                </ul>
                <div className="pt-2">
                  <Link href="/privacy-policy" className="text-xs font-bold text-amber-900 underline">
                    Read Driver &amp; User Privacy Rights ➔
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

