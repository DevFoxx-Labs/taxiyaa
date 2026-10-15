"use client";

import { useState } from "react";
import { X, Send, Phone, Calendar, MapPin, User, Mail, Car, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export default function BookingModal({
  isOpen,
  onClose,
  defaultService = "Outstation Cabs",
}: BookingModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(defaultService);
  const [date, setDate] = useState("");
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [vehicle, setVehicle] = useState("Sedan (4 Seater)");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello Taxiya! 🚖\n\nNew Booking Request:\n- *Name*: ${name}\n- *Phone*: ${phone}\n- *Email*: ${
      email || "N/A"
    }\n- *Service*: ${service}\n- *Travel Date*: ${date}\n- *Pickup*: ${pickup}\n- *Destination*: ${destination}\n- *Vehicle*: ${vehicle}\n- *Details*: ${
      message || "None"
    }`;

    window.open(`https://wa.me/916392767985?text=${encodeURIComponent(text)}`, "_blank");
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
            className="bg-white border border-gray-200 rounded-3xl w-full max-w-lg p-6 sm:p-8 shadow-2xl relative max-h-[92vh] overflow-y-auto text-gray-900"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 text-gray-500 hover:text-gray-900 hover:bg-gray-200 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-24 h-24 rounded-full overflow-hidden mx-auto border-2 border-[#FAB304] shadow-md bg-amber-50">
                  <img
                    src="/images/Cheerful Robot Mascot Celebration.png"
                    alt="Taxiyaa Booking Success Celebration"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <h3 className="text-xl font-extrabold text-gray-900">Enquiry Sent Successfully!</h3>
                <p className="text-xs sm:text-sm text-gray-600 font-normal max-w-sm mx-auto">
                  Your ride request has been redirected to our WhatsApp dispatch desk (+91 63927 67985). We will confirm your chauffeur immediately!
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    onClose();
                  }}
                  className="btn-brand-yellow mt-2 px-8 py-2.5 text-xs font-bold shadow-xs cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <div>
                <div className="mb-5 flex items-center gap-3.5 border-b border-gray-100 pb-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-[#FAB304] shadow-2xs bg-amber-50 flex-shrink-0">
                    <img
                      src="/images/Cheerful Mascot Showing Smartphone.png"
                      alt="Taxiyaa Friendly Booking Mascot"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#D97706] block">
                      BOOK YOUR TAXIYA CAB
                    </span>
                    <h3 className="text-lg sm:text-xl font-extrabold text-gray-900 leading-tight">Fast & Easy Cab Booking</h3>
                    <p className="text-[11px] text-gray-500">
                      Fill in your travel details for instant WhatsApp confirmation.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1 flex items-center gap-1 uppercase">
                        <User className="w-3.5 h-3.5 text-[#FAB304]" /> Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#FAB304] focus:ring-1 focus:ring-[#FAB304]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1 flex items-center gap-1 uppercase">
                        <Phone className="w-3.5 h-3.5 text-[#FAB304]" /> Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 Mobile number"
                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#FAB304] focus:ring-1 focus:ring-[#FAB304]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1 flex items-center gap-1 uppercase">
                        <Mail className="w-3.5 h-3.5 text-[#FAB304]" /> Email Address
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@email.com"
                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#FAB304] focus:ring-1 focus:ring-[#FAB304]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1 flex items-center gap-1 uppercase">
                        <Car className="w-3.5 h-3.5 text-[#FAB304]" /> Service
                      </label>
                      <select
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs font-medium text-gray-900 focus:outline-none focus:border-[#FAB304]"
                      >
                        <option value="Outstation Cabs">Outstation Cabs</option>
                        <option value="Local City Cabs">Local City Cabs</option>
                        <option value="Airport Transfers">Airport Transfers</option>
                        <option value="Corporate Travel">Corporate Travel</option>
                        <option value="Tempo Traveller">Tempo Traveller</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1 flex items-center gap-1 uppercase">
                        <Calendar className="w-3.5 h-3.5 text-[#FAB304]" /> Travel Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs font-medium text-gray-900 focus:outline-none focus:border-[#FAB304]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1 flex items-center gap-1 uppercase">
                        <MapPin className="w-3.5 h-3.5 text-[#FAB304]" /> Pickup
                      </label>
                      <input
                        type="text"
                        value={pickup}
                        onChange={(e) => setPickup(e.target.value)}
                        placeholder="Pickup city"
                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#FAB304]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-700 mb-1 flex items-center gap-1 uppercase">
                        <MapPin className="w-3.5 h-3.5 text-[#FAB304]" /> Drop
                      </label>
                      <input
                        type="text"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        placeholder="Drop city"
                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#FAB304]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 mb-1 uppercase">
                      Vehicle Type
                    </label>
                    <select
                      value={vehicle}
                      onChange={(e) => setVehicle(e.target.value)}
                      className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs font-medium text-gray-900 focus:outline-none focus:border-[#FAB304]"
                    >
                      <option value="Hatchback (4 Seater)">Hatchback (4 Seater - Swift/i10)</option>
                      <option value="Sedan (4 Seater)">Sedan (4 Seater - Dzire/Etios)</option>
                      <option value="SUV (6-7 Seater)">SUV (6-7 Seater - Ertiga/Innova)</option>
                      <option value="Tempo Traveller (12-20 Seater)">Tempo Traveller (12-20 Seater)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 mb-1 uppercase">
                      Special Notes (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Pickup time, flight details, return trip..."
                      className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs font-medium text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#FAB304]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-brand-yellow w-full flex items-center justify-center gap-2 py-3 px-6 text-xs font-bold uppercase shadow-sm cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-gray-900" />
                    <span>Send Booking Enquiry (WhatsApp)</span>
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
