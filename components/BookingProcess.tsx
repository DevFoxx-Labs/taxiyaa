"use client";

import { ArrowRight, Check } from "lucide-react";
import { motion } from "framer-motion";

export default function BookingProcess() {
  const steps = [
    {
      step: "01",
      icon: "/icons/location.svg",
      title: "Enter Journey Details",
      desc: "Specify pickup city, destination & date.",
    },
    {
      step: "02",
      icon: "/icons/car.svg",
      title: "Select Ideal Vehicle",
      desc: "Pick from Hatchback, Sedan, SUV or TT.",
    },
    {
      step: "03",
      icon: "/icons/payment.svg",
      title: "Confirm Transparent Fare",
      desc: "Instant pricing with zero surge markup.",
    },
    {
      step: "04",
      icon: "/icons/shield.svg",
      title: "Instant Confirmation",
      desc: "Chauffeur details dispatched to WhatsApp.",
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-white border-t border-gray-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-300 text-amber-800 text-xs font-bold uppercase tracking-wider">
            <Check className="w-3.5 h-3.5 text-[#FAB304]" />
            <span>Hassle-Free Booking</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight">
            BOOK YOUR TAXIYA CAB IN 4 SIMPLE STEPS
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-medium">
            From enquiry to dispatch in under 60 seconds with 24/7 concierge assistance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-center relative">
          {steps.map((item, idx) => (
            <div key={idx} className="relative flex items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="w-full bg-white border border-gray-200/90 hover:border-amber-400 hover:shadow-xl rounded-2xl p-6 shadow-xs transition-all flex flex-col items-center text-center space-y-3 min-h-[190px] justify-between relative group"
              >
                {/* Step Number Badge */}
                <span className="absolute top-3.5 right-3.5 text-[11px] font-black text-amber-900 bg-amber-50 group-hover:bg-[#FAB304] border border-amber-200 px-2 py-0.5 rounded-full transition-colors">
                  {item.step}
                </span>

                <div className="w-13 h-13 rounded-2xl bg-amber-50 group-hover:bg-[#FAB304]/20 border border-amber-200 flex items-center justify-center p-3 transition-colors shadow-2xs group-hover:scale-108">
                  <img src={item.icon} alt={item.title} className="w-6 h-6 object-contain" />
                </div>

                <div className="space-y-1">
                  <h4 className="text-sm font-extrabold text-gray-900 group-hover:text-amber-700 transition-colors leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs text-gray-500 font-medium">
                    {item.desc}
                  </p>
                </div>
              </motion.div>

              {/* Connecting Arrow for Desktop */}
              {idx < steps.length - 1 && (
                <div className="hidden lg:flex absolute -right-3.5 z-20 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white border border-gray-200/90 shadow-2xs items-center justify-center text-amber-600">
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
