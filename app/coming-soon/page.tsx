import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Sparkles, MapPin, ArrowRight, Bell, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Coming Soon · Taxiyaa Expanding Across India",
  description:
    "Taxiyaa is expanding! Discover new cities launching soon across South and East India, including Bengaluru, Hyderabad, Chennai, Kochi, and Kolkata.",
};

export default function ComingSoonPage() {
  const upcomingCities = [
    { name: "Bengaluru", state: "Karnataka", hub: "Kempegowda International Airport", status: "Rolling out Q4 2026" },
    { name: "Hyderabad", state: "Telangana", hub: "Rajiv Gandhi International Airport", status: "Rolling out Q4 2026" },
    { name: "Chennai", state: "Tamil Nadu", hub: "Chennai International Airport", status: "Rolling out Q1 2027" },
    { name: "Kochi", state: "Kerala", hub: "Cochin International Airport", status: "Rolling out Q1 2027" },
    { name: "Kolkata", state: "West Bengal", hub: "Netaji Subhash Chandra Bose Airport", status: "Rolling out Q1 2027" },
    { name: "Goa (Mopa & Dabolim)", state: "Goa", hub: "Manohar International Airport", status: "Active High-Season Hub" },
  ];

  return (
    <main className="min-h-screen bg-[#FFF8F2] text-gray-900 font-sans selection:bg-[#FAB304] selection:text-gray-950">
      <Navbar />

      {/* Hero Header */}
      <section className="relative overflow-hidden pt-28 sm:pt-36 pb-16 bg-gradient-to-b from-amber-50/70 via-white to-[#FFF8F2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <nav className="flex items-center justify-center gap-2 text-xs text-gray-500 font-medium mb-2">
            <Link href="/" className="hover:text-gray-900 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-900 font-semibold">Coming Soon</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-950 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#FAB304]" />
            <span>Pan-India Expansion Roadmap</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black text-gray-950 tracking-tight leading-tight">
            Expanding to New Indian Hubs
          </h1>

          <p className="text-base sm:text-lg text-gray-600 font-medium max-w-xl mx-auto leading-relaxed">
            We are aggressively scaling our network of verified commercial vehicles, VIP luxury vans, and airport transfers to more major cities.
          </p>
        </div>
      </section>

      {/* Upcoming Cities Grid */}
      <section className="py-14 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingCities.map((c, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl border border-gray-200 p-6 shadow-2xs hover:shadow-md hover:border-amber-300 transition-all space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-900 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                  {c.state}
                </span>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                  {c.status}
                </span>
              </div>

              <h3 className="text-xl font-black text-gray-950 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#FAB304]" />
                <span>{c.name}</span>
              </h3>

              <p className="text-xs text-gray-600">
                Primary Hub: <strong>{c.hub}</strong>
              </p>

              <div className="pt-2 border-t border-gray-100">
                <a
                  href={`https://wa.me/916392767985?text=${encodeURIComponent(
                    `Hello Taxiyaa! I am looking for cab services in ${c.name}. Please let me know when bookings are active.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-amber-800 hover:text-amber-900 underline inline-flex items-center gap-1"
                >
                  <span>Pre-book on WhatsApp</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Currently Active Notice */}
        <div className="p-8 bg-white rounded-3xl border-2 border-amber-200 shadow-2xs text-center space-y-3">
          <h3 className="text-xl font-black text-gray-950">Looking for Instant Rides Today?</h3>
          <p className="text-xs sm:text-sm text-gray-600 max-w-lg mx-auto">
            Our fleets are active 24/7 across Mumbai, Pune, Delhi NCR, Gurugram, Noida, and over 200 outstation corridors.
          </p>
          <div className="pt-2 flex justify-center gap-3">
            <Link
              href="/#booking"
              className="btn-brand-yellow px-7 py-3 rounded-full text-xs sm:text-sm font-bold text-gray-950 shadow-2xs"
            >
              Book an Active Route Now ➔
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

