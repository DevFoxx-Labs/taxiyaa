"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeatureHighlights from "@/components/FeatureHighlights";
import Services from "@/components/Services";
import Fleet from "@/components/Fleet";
import VendorBanner from "@/components/VendorBanner";
import PopularRoutes from "@/components/PopularRoutes";
import CityHubsSection from "@/components/CityHubsSection";
import AppSection from "@/components/AppSection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import BookingModal from "@/components/BookingModal";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalService, setModalService] = useState("Outstation Cabs");

  const handleOpenBookingModal = (service?: string) => {
    if (service) setModalService(service);
    setIsModalOpen(true);
  };

  return (
    <main className="min-h-screen bg-white text-gray-900 flex flex-col selection:bg-[#FAB304] selection:text-gray-900">
      {/* 1. Header Navigation */}
      <Navbar onOpenBookingModal={handleOpenBookingModal} />

      {/* 2. Hero Section: "Your Journey Our Priority" with 4-tab booking console & mascot car backdrop */}
      <Hero onOpenBookingModal={handleOpenBookingModal} />

      {/* 3. Floating Trust Strip (4 items: Verified Drivers, Transparent Pricing, Wide Range, 24/7 Support) */}
      <FeatureHighlights />

      {/* 4. "Travel Your Way With Taxiyaa" (Services with mascot car graphic + 4 service cards) */}
      <Services onOpenBookingModal={handleOpenBookingModal} />

      {/* 5. "Choose the Right Vehicle for Your Journey" (Fleet with 5 vehicle categories) */}
      <Fleet onOpenBookingModal={handleOpenBookingModal} />

      {/* 6. "Are You a Cab Owner or Travel Operator?" (Vendor Panoramic Banner) */}
      <VendorBanner onOpenBookingModal={handleOpenBookingModal} />

      {/* 7. "Popular Destinations" (Dynamic tabs for Delhi NCR, Maharashtra, Pilgrimages & direct route links) */}
      <PopularRoutes onOpenBookingModal={handleOpenBookingModal} />

      {/* 8. "Operating City Hubs" (Delhi NCR, Mumbai, Pune, Gurugram, Noida direct links) */}
      <CityHubsSection />

      {/* 9. "Book, Track & Travel with the Taxiyaa App" (Mobile app preview & mascot by lake) */}
      <AppSection />

      {/* 10. Clean Brand Footer with All Routes, Fleet Services, and DPDP Act Office Info */}
      <Footer />

      {/* 11. Floating WhatsApp & Support Hotline */}
      <FloatingWhatsApp onOpenBookingModal={() => handleOpenBookingModal()} />

      {/* 12. Interactive Booking Modal */}
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultService={modalService}
      />
    </main>
  );
}
