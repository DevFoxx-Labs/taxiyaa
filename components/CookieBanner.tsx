"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie, X, Check, Shield } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // Check if consent has already been recorded
    try {
      const consent = localStorage.getItem("taxiyaa.consent.v1");
      if (!consent) {
        // Show after a brief delay so page loads smoothly
        const timer = setTimeout(() => setShowBanner(true), 1200);
        return () => clearTimeout(timer);
      }
    } catch (e) {
      // LocalStorage access restricted in private mode
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem("taxiyaa.consent.v1", "accepted");
    } catch (e) {}
    setShowBanner(false);
  };

  const handleDecline = () => {
    try {
      localStorage.setItem("taxiyaa.consent.v1", "declined");
    } catch (e) {}
    setShowBanner(false);
  };

  return (
    <AnimatePresence>
      {showBanner && (
        <motion.aside
          initial={{ opacity: 0, y: 50, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.96 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md z-50 select-none"
          aria-label="Cookie Consent Banner"
        >
          <div className="bg-white/95 backdrop-blur-md rounded-2xl border border-gray-200 shadow-2xl p-5 space-y-3.5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-gray-950 font-bold">
                  <Cookie className="w-4 h-4 text-[#FAB304]" />
                </div>
                <h4 className="font-extrabold text-gray-950 text-sm">
                  Cookie &amp; Privacy Choice
                </h4>
              </div>
              <button
                type="button"
                onClick={handleDecline}
                className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                aria-label="Close cookie banner"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-gray-600 leading-relaxed">
              We use strictly necessary cookies to keep your cab booking session active. Analytics cookies are <strong>turned off by default</strong> and only run if you opt in. We use zero third-party advertising cookies.
            </p>

            <div className="pt-1 flex items-center justify-between gap-2">
              <Link
                href="/cookies"
                className="text-xs font-semibold text-gray-500 hover:text-amber-800 underline underline-offset-2"
              >
                Cookie Policy
              </Link>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDecline}
                  className="px-3.5 py-1.5 rounded-full text-xs font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer"
                >
                  Decline
                </button>
                <button
                  type="button"
                  onClick={handleAccept}
                  className="btn-brand-yellow px-4 py-1.5 rounded-full text-xs font-bold text-gray-950 shadow-xs hover:shadow-md transition-all cursor-pointer"
                >
                  Accept
                </button>
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

