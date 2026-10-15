import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Briefcase, CheckCircle2, ArrowRight, Phone, Mail, Award, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Careers at Taxiyaa · Join Our Team",
  description:
    "Explore job opportunities and driver-partner openings at Taxiyaa. Operations, customer care, dispatch management, and commercial fleet opportunities.",
};

export default function CareersPage() {
  const openings = [
    {
      title: "Commercial Fleet Chauffeur / Driver-Partner",
      department: "Fleet Operations",
      location: "Mumbai / Delhi NCR / Pune",
      type: "Full-Time / Flexible Contract",
      desc: "Drive commercial sedans, SUVs, and Force Urbania vans. Punctual weekly direct bank payouts, health insurance cover, and return load matching.",
    },
    {
      title: "24/7 Dispatch & Trip Controller",
      department: "Operations Desk",
      location: "Mumbai (Goregaon West HQ) / Remote",
      type: "Full-Time",
      desc: "Manage live vehicle GPS tracking, coordinate airport pickups, and optimize highway driver allocation across active intercity corridors.",
    },
    {
      title: "Customer Support & Booking Specialist",
      department: "Customer Experience",
      location: "Mumbai HQ",
      type: "Full-Time",
      desc: "Assist passengers via phone and WhatsApp with route quotes, booking modifications, emergency relays, and customer dispute resolution.",
    },
    {
      title: "Corporate Mobility Account Executive",
      department: "Enterprise Sales",
      location: "Delhi NCR / Mumbai",
      type: "Full-Time",
      desc: "Partner with corporate offices, MNCs, and event management firms to deliver contracted employee commute and VIP wedding fleet services.",
    },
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
            <span className="text-gray-900 font-semibold">Careers</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-950 text-xs font-bold">
            <Briefcase className="w-3.5 h-3.5 text-[#FAB304]" />
            <span>Join Our Growing Team</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black text-gray-950 tracking-tight leading-tight">
            Careers at Taxiyaa
          </h1>

          <p className="text-base sm:text-lg text-gray-600 font-medium max-w-xl mx-auto leading-relaxed">
            Build the future of comfortable, transparent, and respectful road travel across India.
          </p>
        </div>
      </section>

      {/* Openings Grid */}
      <section className="py-14 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2">
          <span className="text-xs font-bold text-amber-800 uppercase tracking-widest">Current Openings</span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-950 tracking-tight">
            Explore Opportunities
          </h2>
        </div>

        <div className="space-y-4">
          {openings.map((job, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-7 shadow-2xs hover:shadow-md hover:border-amber-300 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-6"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-bold text-amber-900 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                    {job.department}
                  </span>
                  <span className="text-gray-500 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#FAB304]" />
                    {job.location}
                  </span>
                  <span className="text-gray-400">·</span>
                  <span className="text-gray-500">{job.type}</span>
                </div>

                <h3 className="text-lg font-black text-gray-950">
                  {job.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 max-w-2xl leading-relaxed">
                  {job.desc}
                </p>
              </div>

              <a
                href={`https://wa.me/916392767985?text=${encodeURIComponent(
                  `Hello Taxiyaa HR! I am interested in applying for the position of: ${job.title}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand-yellow px-6 py-2.5 rounded-full text-xs font-bold text-gray-950 shadow-2xs whitespace-nowrap self-start sm:self-center"
              >
                Apply via WhatsApp ➔
              </a>
            </div>
          ))}
        </div>

        {/* General Application Note */}
        <div className="p-8 bg-white rounded-3xl border border-gray-200 shadow-2xs space-y-3 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="font-extrabold text-gray-950 text-base">Don&apos;t see an exact match?</h4>
            <p className="text-xs text-gray-600">Send your CV or driver credentials directly to our team at careers@taxiyaa.com</p>
          </div>
          <a
            href="mailto:careers@taxiyaa.com"
            className="px-6 py-2.5 rounded-full text-xs font-bold bg-white text-gray-900 border border-gray-200 hover:border-amber-400 shadow-2xs"
          >
            Email CV: careers@taxiyaa.com
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}

