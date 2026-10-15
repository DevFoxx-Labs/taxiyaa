import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ShieldCheck, Award, Users, HeartHandshake, MapPin, Phone, ArrowRight, Star, Clock, Car } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us · Taxiyaa | India's Trusted Cab & Fleet Network",
  description:
    "Learn about Taxiyaa: our journey, 24/7 commercial fleet network across Mumbai, Delhi, Pune, and India, DPDP Act compliance, and transparent zero-surge cab booking.",
};

export default function AboutPage() {
  const stats = [
    { label: "Cities Connected", value: "200+" },
    { label: "Verified Commercial Cabs", value: "5,000+" },
    { label: "Happy Travelers", value: "250,000+" },
    { label: "Customer Rating", value: "4.9 / 5.0" },
  ];

  const values = [
    {
      title: "Zero Surge Pricing",
      desc: "Transparent fixed tariffs and per-kilometer rates regardless of weather, peak hours, or festivals.",
      icon: Award,
    },
    {
      title: "100% Commercial Fleet",
      desc: "Every vehicle holds yellow-plate commercial registration, active passenger insurance, and fitness permits.",
      icon: Car,
    },
    {
      title: "Verified Professional Drivers",
      desc: "Background-checked chauffeurs with commercial transport badges and mountain/expressway driving mastery.",
      icon: ShieldCheck,
    },
    {
      title: "DPDP Act Privacy Standards",
      desc: "Encrypted ride telemetry, strict passenger data protection, and a designated Grievance Officer.",
      icon: HeartHandshake,
    },
  ];

  return (
    <main className="min-h-screen bg-[#FFF8F2] text-gray-900 font-sans selection:bg-[#FAB304] selection:text-gray-950">
      <Navbar />

      {/* Hero Header */}
      <section className="relative overflow-hidden pt-28 sm:pt-36 pb-16 bg-gradient-to-b from-amber-50/70 via-white to-[#FFF8F2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <nav className="flex items-center justify-center gap-2 text-xs text-gray-500 font-medium mb-2">
            <Link href="/" className="hover:text-gray-900 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-900 font-semibold">About Us</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-950 text-xs font-bold">
            <Award className="w-3.5 h-3.5 text-[#FAB304]" />
            <span>Redefining Indian Highway &amp; City Travel</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black text-gray-950 tracking-tight leading-tight">
            About Taxiyaa
          </h1>

          <p className="text-base sm:text-lg text-gray-600 font-medium max-w-2xl mx-auto leading-relaxed">
            Taxiyaa is an Indian cab aggregator and travel technology platform connecting prospective passengers with independent, verified commercial vehicle operators, licensed chauffeurs, and regional fleet owners.
          </p>
        </div>
      </section>

      {/* Stats Counter */}
      <section className="py-10 bg-white border-y border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s, idx) => (
            <div key={idx} className="space-y-1">
              <span className="text-3xl sm:text-4xl font-black text-gray-950 block">{s.value}</span>
              <span className="text-xs sm:text-sm font-semibold text-gray-500">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Story & Philosophy */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 leading-relaxed text-gray-600 text-base">
        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-950 tracking-tight">
            Our Journey &amp; Mission
          </h2>
          <p>
            Founded with the conviction that intercity and outstation road travel in India should be transparent, punctual, and safe, Taxiyaa eliminates the anxiety of unvetted drivers, hidden toll surcharges, and sudden ride cancellations.
          </p>
          <p>
            From our headquarters in Mumbai (Goregaon West), we have expanded our commercial network to cover major urban centers including Delhi NCR, Gurugram, Noida, Pune, Bangalore, Hyderabad, and over 200 travel corridors across India.
          </p>
        </div>

        {/* Core Values */}
        <div className="space-y-6 pt-4">
          <h3 className="text-xl sm:text-2xl font-black text-gray-950 tracking-tight">
            What Sets Taxiyaa Apart
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {values.map((v, idx) => {
              const Icon = v.icon;
              return (
                <div key={idx} className="p-6 bg-white rounded-3xl border border-gray-200 shadow-2xs space-y-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-900 flex items-center justify-center font-bold">
                    <Icon className="w-5 h-5 text-[#FAB304]" />
                  </div>
                  <h4 className="font-extrabold text-gray-950 text-base">{v.title}</h4>
                  <p className="text-xs sm:text-sm text-gray-600">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Head Office & Legal Compliance */}
        <div className="p-8 bg-white rounded-3xl border border-gray-200 shadow-2xs space-y-4">
          <div className="flex items-center gap-2 text-gray-950 font-bold text-base">
            <MapPin className="w-5 h-5 text-[#FAB304]" />
            <span>Registered Office &amp; Operations Centre</span>
          </div>
          <p className="text-sm text-gray-700">
            <strong>Taxiyaa Technologies Private Limited</strong><br />
            Shop No. 8, E-Wing, Kaveri, Mahima Society Bangur Nagar Goregaon (w).<br />
            Helpline: +91 63927 67985 / +91 88085 27577<br />
            Support: support@taxiyaa.com · Legal: legal@taxiyaa.com
          </p>
          <p className="text-xs text-gray-500 pt-2 border-t border-gray-100">
            Compliant with the Ministry of Road Transport &amp; Highways (MoRTH) Motor Vehicle Aggregator Guidelines, 2020 and India’s Digital Personal Data Protection Act, 2023. Grievance Officer: Mr. Karunendu Mishra.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}

