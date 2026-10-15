"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function BookingProcess() {
  const steps = [
    {
      icon: "/icons/location.svg",
      title: "Enter Your Journey Details",
    },
    {
      icon: "/icons/car.svg",
      title: "Choose Your Vehicle",
    },
    {
      icon: "/icons/payment.svg",
      title: "Confirm & Pay Securely",
    },
    {
      icon: "/icons/shield.svg",
      title: "Get Instant Booking Confirmation",
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-1.5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
            BOOKING YOUR TAXIYA CAB IN 4 SIMPLE STEPS
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-medium">
            Quick, easy and hassle-free booking experience.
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
                className="w-full bg-white border border-gray-100 rounded-2xl p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col items-center text-center space-y-3 min-h-[140px] justify-center"
              >
                <div className="w-12 h-12 rounded-full bg-[#FAB304]/15 border border-[#FAB304]/30 flex items-center justify-center p-2.5">
                  <img src={item.icon} alt={item.title} className="w-6 h-6 object-contain" />
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-gray-900 leading-snug">
                  {item.title}
                </h4>
              </motion.div>

              {/* Connecting Arrow for Desktop */}
              {idx < steps.length - 1 && (
                <div className="hidden lg:flex absolute -right-3.5 z-20 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-gray-50 border border-gray-200 items-center justify-center text-gray-400">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
