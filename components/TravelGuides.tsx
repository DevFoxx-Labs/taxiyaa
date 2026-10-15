"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function TravelGuides() {
  const guides = [
    {
      title: "Top 10 Weekend Getaways Near You",
      image: "/images/guide_weekend.png",
      link: "/routes/mumbai-to-lonavala-cab",
    },
    {
      title: "Best Road Trips in Maharashtra",
      image: "/images/guide_maharashtra.png",
      link: "/routes/mumbai-to-pune-cab",
    },
    {
      title: "Travel Tips for a Safe Outstation Journey",
      image: "/images/guide_safety.png",
      link: "/routes/mumbai-to-shirdi-taxi",
    },
    {
      title: "Hidden Gems Near Bangalore",
      image: "/images/guide_bangalore.png",
      link: "/#routes",
    },
  ];

  return (
    <section id="guides" className="py-14 sm:py-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-1.5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
            TRAVEL GUIDES & ROAD TRIPS
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-medium">
            Explore itineraries, destination guides and more.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {guides.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <div className="h-32 overflow-hidden bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-gray-900 group-hover:text-[#D97706] transition-colors leading-snug">
                    {item.title}
                  </h3>
                </div>
              </div>

              <div className="p-4 pt-0">
                <Link
                  href={item.link}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D97706] hover:text-[#B45309] transition-colors"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#FAB304]" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
