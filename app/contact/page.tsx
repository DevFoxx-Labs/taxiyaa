"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin, Phone, Mail, Headphones, MessageSquare, CheckCircle2, Clock, Send, ShieldCheck } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const waText = `Hello Taxiyaa! 🚖\n\nNew Inquiry:\n- Name: ${name}\n- Phone: ${phone}\n- Message: ${message}`;
    window.open(`https://wa.me/916392767985?text=${encodeURIComponent(waText)}`, "_blank");
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#FFF8F2] text-gray-900 font-sans selection:bg-[#FAB304] selection:text-gray-950">
      <Navbar />

      {/* Hero Header */}
      <section className="relative overflow-hidden pt-28 sm:pt-36 pb-16 bg-gradient-to-b from-amber-50/70 via-white to-[#FFF8F2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <nav className="flex items-center justify-center gap-2 text-xs text-gray-500 font-medium mb-2">
            <Link href="/" className="hover:text-gray-900 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-900 font-semibold">Contact Us</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-950 text-xs font-bold">
            <Headphones className="w-3.5 h-3.5 text-[#FAB304]" />
            <span>24/7 Customer Care &amp; Booking Hotline</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black text-gray-950 tracking-tight leading-tight">
            Contact Taxiyaa
          </h1>

          <p className="text-base sm:text-lg text-gray-600 font-medium max-w-xl mx-auto leading-relaxed">
            Have questions about an active booking, custom group charter, or corporate partnership? We are here 24 hours a day.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-14 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 space-y-6 shadow-2xs">
              <h2 className="text-xl font-black text-gray-950">Get in Touch Directly</h2>

              <div className="space-y-4 text-xs sm:text-sm text-gray-700">
                <a
                  href="tel:+916392767985"
                  className="flex items-start gap-3 p-3 rounded-2xl bg-amber-50/50 border border-amber-100 hover:border-amber-300 transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#FAB304] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-gray-950 block">Phone Helplines</span>
                    <span className="text-gray-600">+91 63927 67985 / +91 88085 27577</span>
                    <span className="text-[11px] text-amber-900 font-semibold block mt-0.5">Available 24/7 (All India)</span>
                  </div>
                </a>

                <a
                  href="mailto:support@taxiyaa.com"
                  className="flex items-start gap-3 p-3 rounded-2xl bg-white border border-gray-200 hover:border-amber-300 transition-colors"
                >
                  <Mail className="w-5 h-5 text-[#FAB304] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-gray-950 block">Support Email</span>
                    <span className="text-gray-600">support@taxiyaa.com</span>
                    <span className="text-[11px] text-gray-400 block mt-0.5">Average response: &lt; 20 minutes</span>
                  </div>
                </a>

                <div className="flex items-start gap-3 p-3 rounded-2xl bg-white border border-gray-200">
                  <MapPin className="w-5 h-5 text-[#FAB304] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-gray-950 block">Registered Office</span>
                    <span className="text-gray-600 leading-relaxed block">
                      Shop No. 8, E-Wing, Kaveri, Mahima Society Bangur Nagar Goregaon (w).
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-2xl bg-white border border-gray-200">
                  <ShieldCheck className="w-5 h-5 text-[#FAB304] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-gray-950 block">Grievance Officer (DPDP Act)</span>
                    <span className="text-gray-600 block">Mr. Karunendu Mishra</span>
                    <a href="mailto:grievance@taxiyaa.com" className="text-amber-800 underline font-semibold text-xs">
                      grievance@taxiyaa.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="https://wa.me/916392767985?text=Hello%20Taxiyaa!%20I%20have%20an%20inquiry."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brand-yellow w-full py-3 rounded-full text-xs sm:text-sm font-bold text-gray-950 shadow-2xs inline-flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat with Us on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Message Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 space-y-6 shadow-2xs">
              <h2 className="text-xl font-black text-gray-950">Send Us an Inquiry</h2>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h3 className="font-bold text-lg text-emerald-950">Inquiry Sent via WhatsApp!</h3>
                  <p className="text-xs sm:text-sm text-emerald-800 max-w-md mx-auto">
                    Our dispatch controller has received your details and will assist you immediately.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-2 text-xs font-bold text-emerald-900 underline"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-800">Your Full Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-800">Mobile Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-800">Your Message or Booking Details</label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us pickup/drop dates, vehicle preferences, or custom requirements..."
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-amber-400 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-brand-yellow w-full py-3.5 rounded-full text-xs sm:text-sm font-bold text-gray-950 shadow-2xs inline-flex items-center justify-center gap-2 cursor-pointer hover:shadow-md transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Inquiry ➔</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

