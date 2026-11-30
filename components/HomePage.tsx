import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MarqueeBar from "@/components/MarqueeBar";
import FeatureHighlights from "@/components/FeatureHighlights";
import CorporateTrust from "@/components/CorporateTrust";
import AboutSection from "@/components/AboutSection";
import BookingProcess from "@/components/BookingProcess";
import Services from "@/components/Services";
import PilgrimageSection from "@/components/PilgrimageSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import Fleet from "@/components/Fleet";
import PopularRoutes from "@/components/PopularRoutes";
import CityCoverage from "@/components/CityCoverage";
import FAQSection from "@/components/FAQSection";
import TravelGuides from "@/components/TravelGuides";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import ContactLocations from "@/components/ContactLocations";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import BookingModalProvider from "@/components/BookingModalProvider";
import SiteSettings from "@/components/SiteSettings";

/**
 * Server component (SEO-08). The only client boundaries below this point are
 * the sections that genuinely need interactivity; the rest render to HTML and
 * ship no JavaScript. Booking-modal state lives in BookingModalProvider, which
 * the interactive sections reach through `useBookingModal()` instead of props.
 */
export default function HomePage() {
  return (
    // SiteSettings loads the admin-managed contact details and branding once
    // and shares them with the interactive sections below the client boundary.
    <SiteSettings>
    <BookingModalProvider>
      <main className="min-h-screen bg-[#0b0c10] text-slate-100 flex flex-col selection:bg-[#FAB304] selection:text-[#0b0c10]">
        <Navbar />
        <Hero />
        <MarqueeBar />
        <FeatureHighlights />
        <CorporateTrust />
        <AboutSection />
        <BookingProcess />
        <Services />
        <PilgrimageSection />
        <WhyChooseUs />
        <Fleet />
        <PopularRoutes />
        <CityCoverage />
        <FAQSection />
        <TravelGuides />
        <Gallery />
        <Reviews />
        <ContactLocations />
        <Footer />
        <FloatingWhatsApp />
      </main>
    </BookingModalProvider>
    </SiteSettings>
  );
}
