import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Star, CheckCircle2, ThumbsUp, ArrowRight, Quote, MessageSquare } from "lucide-react";

export const metadata: Metadata = {
  title: "Customer Reviews & Testimonials · Taxiyaa (4.9/5)",
  description:
    "Read genuine reviews and travel experiences from passengers who booked outstation cabs, airport transfers, and Tempo Travellers with Taxiyaa.",
};

export default function TestimonialsPage() {
  const reviews = [
    {
      name: "Prakash Gupta",
      city: "Mumbai",
      route: "Mumbai to Shirdi (Round-Trip)",
      rating: 5,
      vehicle: "Toyota Innova Crysta",
      review: "Booked an Innova Crysta for our family trip to Shirdi Sai Baba via Samruddhi Mahamarg. The driver arrived 10 minutes early in Goregaon, cab was spotless, and the driving on the expressway was exceptionally safe and smooth. Zero hidden fees at checkout!",
      date: "October 2026",
    },
    {
      name: "Ila Parikh",
      city: "Delhi NCR",
      route: "Delhi to Agra Day Tour",
      rating: 5,
      vehicle: "Swift Dzire Sedan",
      review: "Smooth journey to Taj Mahal on Yamuna Expressway. Driver Mr. Satish was very polite, knew the best parking access points, and recommended great family restaurants on the highway. Extremely transparent pricing.",
      date: "September 2026",
    },
    {
      name: "Simone D'Souza",
      city: "Pune",
      route: "Pune to Mumbai CSMIA Airport",
      rating: 5,
      vehicle: "Executive Sedan",
      review: "Had a 4:00 AM international flight from Mumbai Terminal 2. The driver picked me up on time from Hinjewadi Pune and navigated the expressway comfortably. Got live flight tracking updates. Best airport transfer service!",
      date: "August 2026",
    },
    {
      name: "Jitendra Yadav",
      city: "Gurugram",
      route: "Gurugram to Jaipur (Delhi-Mumbai Exp)",
      rating: 5,
      vehicle: "1x1 Maharaja Tempo Traveller",
      review: "Organized our corporate leadership offsite to Jaipur. The 1x1 Maharaja recliner tempo traveller was pure luxury! Individual charging sockets, ambient lighting, and great suspension. Whole team loved the journey.",
      date: "August 2026",
    },
    {
      name: "Harshed Lad",
      city: "Mumbai",
      route: "Mumbai to Mahabaleshwar Weekend",
      rating: 5,
      vehicle: "Maruti Ertiga",
      review: "Family trip to Panchgani & Mahabaleshwar. The driver was very skilled on the Pasarni ghat mountain curves and took us to Mapro Garden and Arthur's Seat without any rush. Highly recommended for hill station getaways.",
      date: "July 2026",
    },
    {
      name: "Meera Venkatesh",
      city: "Bangalore",
      route: "Bangalore to Mysore Expressway",
      rating: 5,
      vehicle: "Toyota Innova Crysta",
      review: "Doorstep pickup in Whitefield and reached Mysore Palace in just 2.5 hours via the new expressway. Clean cab, sanitized interior, and courteous chauffeur. Will book Taxiyaa again for our Coorg trip.",
      date: "June 2026",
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
            <span className="text-gray-900 font-semibold">Testimonials</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-950 text-xs font-bold">
            <Star className="w-3.5 h-3.5 fill-[#FAB304] text-[#FAB304]" />
            <span>4.9 / 5.0 Average Rating (2,500+ Verified Trips)</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black text-gray-950 tracking-tight leading-tight">
            Customer Stories &amp; Reviews
          </h1>

          <p className="text-base sm:text-lg text-gray-600 font-medium max-w-xl mx-auto leading-relaxed">
            Real feedback from commuters, families, and corporate groups who travel across India with Taxiyaa.
          </p>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-14 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-7 shadow-2xs hover:shadow-md hover:border-amber-300 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#FAB304]">
                    {[...Array(r.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#FAB304]" />
                    ))}
                  </div>
                  <span className="text-[11px] font-bold text-gray-400">{r.date}</span>
                </div>

                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed italic">
                  &ldquo;{r.review}&rdquo;
                </p>
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <h4 className="font-extrabold text-gray-950 text-sm flex items-center gap-1">
                    <span>{r.name}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  </h4>
                  <p className="text-[11px] text-gray-500">{r.route}</p>
                </div>
                <span className="text-[10px] font-bold bg-amber-50 text-amber-900 border border-amber-200 px-2 py-0.5 rounded-full">
                  {r.vehicle}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-14 p-8 sm:p-10 rounded-3xl bg-white border-2 border-amber-200 text-center space-y-4 shadow-xs">
          <h3 className="text-2xl font-black text-gray-950">
            Experience the Taxiyaa Advantage for Yourself
          </h3>
          <p className="text-xs sm:text-sm text-gray-600 max-w-lg mx-auto">
            Book your next outstation, airport, or group trip today with zero surge rates and 24/7 dedicated support.
          </p>
          <div className="pt-2 flex justify-center gap-3">
            <Link
              href="/#booking"
              className="btn-brand-yellow px-8 py-3.5 rounded-full text-xs sm:text-sm font-bold text-gray-950 shadow-xs inline-flex items-center gap-2"
            >
              <span>Book Your Cab Now ➔</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

