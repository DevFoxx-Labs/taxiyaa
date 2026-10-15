"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Compass, Sparkles } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function TravelGuides() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Parallax transform for the mountain road travel background
  const bgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  const guides = [
    {
      title: "Top 10 Weekend Getaways Near You",
      tag: "Weekend Itinerary",
      readTime: "4 min read",
      summary: "Curated escapes from bustling metros to tranquil hills and heritage retreats.",
      link: "/routes/mumbai-to-lonavala-cab",
    },
    {
      title: "Best Scenic Road Trips in Maharashtra",
      tag: "Western Ghats",
      readTime: "5 min read",
      summary: "Monsoon waterfalls, misty expressway passes, and scenic hill forts.",
      link: "/routes/mumbai-to-pune-cab",
    },
    {
      title: "Expert Tips for a Safe Outstation Highway Journey",
      tag: "Travel Advice",
      readTime: "3 min read",
      summary: "Speed regulations, optimal rest stop intervals, and nighttime chauffeur safety.",
      link: "/routes/mumbai-to-shirdi-taxi",
    },
    {
      title: "Hidden Heritage Gems & Palaces Around Bangalore",
      tag: "South Exploration",
      readTime: "6 min read",
      summary: "Royal Mysore, Hoysala architecture in Belur, and serene coffee estates in Coorg.",
      link: "/#routes",
    },
  ];

  return (
    <section
      ref={containerRef}
      id="guides"
      className="relative w-full py-20 sm:py-28 overflow-hidden select-none border-t border-gray-100"
    >
      {/* FULL-WIDTH PARALLAX BACKGROUND GRAPHIC */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -top-[15%] -bottom-[15%] w-full h-[130%] pointer-events-none z-0"
      >
        <img
          src="/images/Scenic Mountain Road Van Adventure.png"
          alt="Scenic Mountain Road Adventure - Taxiya Travel Guides"
          className="w-full h-full object-cover object-center"
        />
        {/* Frosted Scrim Layer ensuring high contrast and readable text */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/96 via-white/90 to-white/96 backdrop-blur-[1px]" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-300 text-amber-800 text-xs font-bold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5 text-[#FAB304]" />
            <span>Curated Travel Inspiration</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-950 tracking-tight">
            TRAVEL GUIDES & ROAD TRIP ESSENTIALS
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 font-medium">
            Explore itineraries, highway insights, and hidden destination gems across India.
          </p>
        </div>

        {/* 4 Clean Frosted Editorial Cards (No cropped card photos) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {guides.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="glass-panel rounded-3xl border border-gray-200/90 hover:border-amber-400 hover:shadow-2xl transition-all p-6 flex flex-col justify-between group shadow-xs relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold text-gray-700 bg-gray-100/90 border border-gray-200/80 px-2.5 py-0.5 rounded-full">
                    {item.tag}
                  </span>
                  <span className="text-[10px] font-semibold text-gray-500 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-amber-500" />
                    {item.readTime}
                  </span>
                </div>

                <div className="space-y-2 mt-2">
                  <h3 className="text-base font-extrabold text-gray-950 group-hover:text-amber-800 transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-normal">
                    {item.summary}
                  </p>
                </div>
              </div>

              <div className="pt-5 mt-4 border-t border-gray-100">
                <Link
                  href={item.link}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D97706] hover:text-[#B45309] transition-colors group-hover:translate-x-1 duration-200"
                >
                  <span>Explore Route Itinerary</span>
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
