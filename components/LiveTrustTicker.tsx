"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Star, Clock, Zap, MapPin, Sparkles, CheckCircle } from "lucide-react";

export default function LiveTrustTicker() {
  const tickerItems = [
    {
      icon: Zap,
      badge: "LIVE",
      text: "Delhi → Agra booked 3 mins ago",
      color: "text-emerald-700 bg-emerald-50 border-emerald-200",
      dot: "bg-emerald-500",
    },
    {
      icon: Star,
      badge: "4.9/5",
      text: "12,800+ Verified 5-Star Reviews",
      color: "text-amber-800 bg-amber-50 border-amber-200",
      dot: "bg-[#FAB304]",
    },
    {
      icon: ShieldCheck,
      badge: "GUARANTEED",
      text: "Zero Surge Pricing & No Hidden Charges",
      color: "text-blue-800 bg-blue-50 border-blue-200",
      dot: "bg-blue-500",
    },
    {
      icon: Clock,
      badge: "ON-TIME",
      text: "Instant Dispatch & 24/7 Live Concierge",
      color: "text-purple-800 bg-purple-50 border-purple-200",
      dot: "bg-purple-500",
    },
    {
      icon: MapPin,
      badge: "350+ CITIES",
      text: "Pan-India Outstation & Airport Transfers",
      color: "text-rose-800 bg-rose-50 border-rose-200",
      dot: "bg-rose-500",
    },
    {
      icon: Sparkles,
      badge: "CLEAN",
      text: "100% Sanitized AC Cabs with Chauffeurs",
      color: "text-amber-800 bg-amber-50 border-amber-200",
      dot: "bg-[#FAB304]",
    },
  ];

  // Double items for seamless infinite loop
  const displayItems = [...tickerItems, ...tickerItems];

  return (
    <div className="relative w-full overflow-hidden bg-white/80 backdrop-blur-md border-y border-gray-100 py-3 select-none">
      {/* Edge gradient masks for modern 21st.dev fading effect */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-white via-white/80 to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-white via-white/80 to-transparent z-10" />

      <div className="flex animate-marquee hover:[animation-play-state:paused] whitespace-nowrap">
        {displayItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="inline-flex items-center gap-3 mx-4 sm:mx-6 px-3.5 py-1.5 rounded-full bg-gray-50/80 hover:bg-amber-50/50 border border-gray-200/70 hover:border-amber-300 transition-colors shadow-2xs group cursor-default"
            >
              <div className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${item.dot} animate-pulse`} />
                <span
                  className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full border ${item.color}`}
                >
                  {item.badge}
                </span>
              </div>
              <span className="text-xs font-semibold text-gray-800 group-hover:text-gray-900 flex items-center gap-1.5">
                <Icon className="w-3.5 h-3.5 text-amber-600 group-hover:text-amber-700" />
                {item.text}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

