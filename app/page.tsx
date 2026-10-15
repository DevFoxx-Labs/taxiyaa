"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LiveTrustTicker from "@/components/LiveTrustTicker";
import FeatureHighlights from "@/components/FeatureHighlights";
import AboutSection from "@/components/AboutSection";
import BookingProcess from "@/components/BookingProcess";
import Services from "@/components/Services";
import PopularRoutes from "@/components/PopularRoutes";
import Fleet from "@/components/Fleet";
import WhyChooseUs from "@/components/WhyChooseUs";
import CityCoverage from "@/components/CityCoverage";
import FAQSection from "@/components/FAQSection";
import TravelGuides from "@/components/TravelGuides";
import CtaBanner from "@/components/CtaBanner";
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

      {/* 2. Hero Section with Tabbed Booking Form & Car */}
      <Hero onOpenBookingModal={handleOpenBookingModal} />

      {/* 2b. Modern 21st.dev Style Infinite Trust Ticker */}
      <LiveTrustTicker />

      {/* 3. 5-Feature Highlight Strip & "Why Travel With Taxiya" 4 Stats */}
      <FeatureHighlights />

      {/* 4. Spotlight Card: Explore New Places With Taxiya Cabs */}
      <AboutSection onOpenBookingModal={handleOpenBookingModal} />

      {/* 5. Booking Process in 4 Simple Steps */}
      <BookingProcess />

      {/* 6. Comprehensive Cab & Travel Services (5 Cards) */}
      <Services onOpenBookingModal={handleOpenBookingModal} />

      {/* 7. Popular Outstation Routes (8 Cards in 4x2 Grid) */}
      <PopularRoutes onOpenBookingModal={handleOpenBookingModal} />

      {/* 8. Explore Taxiya Vehicle Options / Fleet (4 Cards) */}
      <Fleet onOpenBookingModal={handleOpenBookingModal} />

      {/* 9. Our Advantage with 3D Driver Mascot & Car */}
      <WhyChooseUs />

      {/* 10. Available Across Major Cities (8 Cities Thumbnails) */}
      <CityCoverage />

      {/* 11. Frequently Asked Questions & What Our Riders Say (Side-by-Side) */}
      <FAQSection />

      {/* 12. Travel Guides & Road Trips (4 Guide Cards) */}
      <TravelGuides />

      {/* 13. Ready For Your Next Journey CTA Banner */}
      <CtaBanner onOpenBookingModal={handleOpenBookingModal} />

      {/* 14. 5-Column Clean Footer */}
      <Footer />

      {/* 15. Floating WhatsApp & Support Hotline */}
      <FloatingWhatsApp onOpenBookingModal={() => handleOpenBookingModal()} />

      {/* 16. Booking Modal */}
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultService={modalService}
      />
    </main>
  );
}
