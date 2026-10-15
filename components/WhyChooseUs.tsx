"use client";

import { motion } from "framer-motion";
import { Check, ShieldCheck, Award, Wallet, Car, MapPin, Headphones } from "lucide-react";

export default function WhyChooseUs() {
  const advantages = [
    {
      icon: Award,
      title: "Specialized in Outstation Travel",
    },
    {
      icon: Wallet,
      title: "Transparent & Competitive Pricing",
    },
    {
      icon: ShieldCheck,
      title: "Verified & Professional Drivers",
    },
    {
      icon: Car,
      title: "Wide Range of Vehicle Options",
    },
    {
      icon: MapPin,
      title: "Pan India Coverage",
    },
    {
      icon: Headphones,
      title: "24/7 Customer Support",
    },
  ];

  return (
    <section className="py-14 sm:py-20 bg-white border-t border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: 3D Mascot Character with Car & Monuments */}
          <div className="lg:col-span-6 flex justify-center lg:justify-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative w-full max-w-md sm:max-w-lg rounded-2xl overflow-hidden"
            >
              <img
                src="/images/Golden Roadside Adventure.png"
                alt="Taxiya Friendly Chauffeur Mascot and Fleet"
                className="w-full h-auto object-cover rounded-2xl shadow-sm border border-gray-100"
              />
            </motion.div>
          </div>

          {/* Right Column: Title and 6 Advantages */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#D97706] block">
                OUR ADVANTAGE
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight leading-tight">
                WHY CHOOSE TAXIYA OVER STANDARD CAB APPS?
              </h2>
            </div>

            {/* 6 Advantages with Yellow Circular Checkmark Badges */}
            <div className="space-y-3.5">
              {advantages.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="flex items-center gap-3.5"
                >
                  <div className="w-8 h-8 rounded-full bg-[#FAB304] text-gray-900 flex items-center justify-center flex-shrink-0 shadow-2xs font-bold">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                  <span className="text-sm sm:text-base font-semibold text-gray-800">
                    {item.title}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
