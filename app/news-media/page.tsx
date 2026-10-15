import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Newspaper, Calendar, ArrowRight, ExternalLink, Award } from "lucide-react";

export const metadata: Metadata = {
  title: "News & Media Coverage · Taxiyaa",
  description:
    "Press releases, company milestones, tourism partnerships, and media updates from Taxiyaa Technologies Private Limited.",
};

export default function NewsMediaPage() {
  const articles = [
    {
      title: "Taxiyaa Expands Verified Commercial Highway Fleet to 15 Indian Metros",
      category: "Press Release",
      date: "October 10, 2026",
      source: "National Mobility News",
      summary: "Taxiyaa announces nationwide onboarding of over 5,000 verified commercial vehicles, bringing zero-surge highway cabs to Delhi NCR, Mumbai, Pune, and Bengaluru.",
      link: "#",
    },
    {
      title: "How DPDP Act 2023 is Setting New Passenger Privacy Benchmarks for Cab Aggregators",
      category: "Industry Analysis",
      date: "September 24, 2026",
      source: "Tech India Dispatch",
      summary: "Taxiyaa leads digital personal data compliance with encrypted telemetry safeguards, a designated Grievance Officer, and child protection frameworks under Section 9.",
      link: "#",
    },
    {
      title: "New Samruddhi Mahamarg and Delhi-Mumbai Expressways Cut Travel Times by 40%",
      category: "Travel Corridor Update",
      date: "August 15, 2026",
      source: "Expressway Highway Gazette",
      summary: "Taxiyaa introduces dedicated high-speed intercity routes connecting Mumbai to Shirdi in 4.5 hours and Delhi to Jaipur in under 4 hours.",
      link: "#",
    },
    {
      title: "Luxury Van Boom: Why Force Urbania and 1x1 Maharaja Tempo Travellers are in High Demand",
      category: "Fleet Innovation",
      date: "July 29, 2026",
      source: "Automotive Tourism Review",
      summary: "Group travelers and corporate delegations shift from traditional minibuses to luxury monocoque Force Urbania vans featuring airline-style reclining comfort.",
      link: "#",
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
            <span className="text-gray-900 font-semibold">News &amp; Media</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-950 text-xs font-bold">
            <Newspaper className="w-3.5 h-3.5 text-[#FAB304]" />
            <span>Official Press &amp; Announcements</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black text-gray-950 tracking-tight leading-tight">
            News &amp; Media
          </h1>

          <p className="text-base sm:text-lg text-gray-600 font-medium max-w-xl mx-auto leading-relaxed">
            Stay updated with Taxiyaa announcements, fleet expansions, highway travel guides, and regulatory updates.
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-14 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {articles.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-7 shadow-2xs hover:shadow-md hover:border-amber-300 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-amber-900 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                    {item.category}
                  </span>
                  <span className="text-gray-400 font-medium flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {item.date}
                  </span>
                </div>

                <h3 className="text-lg font-black text-gray-950 leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {item.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                <span className="font-semibold text-gray-700">Source: {item.source}</span>
                <span className="text-amber-800 font-bold inline-flex items-center gap-1">
                  Taxiyaa Media
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}

