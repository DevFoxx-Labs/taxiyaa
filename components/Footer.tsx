"use client";

import Link from "next/link";
import { Phone, Mail, Headphones, MapPin, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 text-gray-600 pt-14 pb-8 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-gray-200">
          {/* Column 1: Brand & Slogan */}
          <div className="lg:col-span-3 space-y-4">
            <Link href="/" className="inline-block">
              <img
                src="/taxiyaa-logo-dark.webp"
                alt="Taxiyaa Logo"
                width={150}
                height={40}
                className="h-10 w-auto object-contain"
              />
            </Link>

            <p className="text-xs text-gray-500 leading-relaxed font-normal">
              Your trusted 24/7 outstation cab, city taxi &amp; commercial bus rental partner across India. Clean sanitized vehicles, zero surge charges, and verified highway chauffeurs.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded-full bg-[#1877F2]/10 text-[#1877F2] flex items-center justify-center hover:bg-[#1877F2] hover:text-white transition-colors text-xs font-bold"
              >
                f
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full bg-pink-50 text-pink-600 flex items-center justify-center hover:bg-pink-600 hover:text-white transition-colors text-xs font-bold"
              >
                ig
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-8 h-8 rounded-full bg-red-50 text-red-600 flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors text-xs font-bold"
              >
                yt
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-full bg-[#0A66C2]/10 text-[#0A66C2] flex items-center justify-center hover:bg-[#0A66C2] hover:text-white transition-colors text-xs font-bold"
              >
                in
              </a>
            </div>

            {/* App Badges */}
            <div className="pt-2 flex flex-col sm:flex-row items-start gap-2">
              <div className="px-3 py-1.5 bg-black text-white rounded-lg flex items-center gap-2 cursor-pointer shadow-xs hover:bg-gray-800 transition-colors">
                <span className="text-[14px]">▶</span>
                <div className="text-left">
                  <span className="block text-[8px] text-gray-300 uppercase leading-none">GET IT ON</span>
                  <span className="block text-[11px] font-bold leading-tight">Google Play</span>
                </div>
              </div>
              <div className="px-3 py-1.5 bg-black text-white rounded-lg flex items-center gap-2 cursor-pointer shadow-xs hover:bg-gray-800 transition-colors">
                <span className="text-[14px]"></span>
                <div className="text-left">
                  <span className="block text-[8px] text-gray-300 uppercase leading-none">Download on</span>
                  <span className="block text-[11px] font-bold leading-tight">App Store</span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Operating Cities Hub */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
              Operating Cities
            </h4>
            <ul className="space-y-2 text-xs font-medium text-gray-600">
              <li><Link href="/delhi" className="hover:text-[#D97706] transition-colors">Delhi NCR Fleets</Link></li>
              <li><Link href="/mumbai" className="hover:text-[#D97706] transition-colors">Mumbai Fleets</Link></li>
              <li><Link href="/pune" className="hover:text-[#D97706] transition-colors">Pune Fleets</Link></li>
              <li><Link href="/gurugram" className="hover:text-[#D97706] transition-colors">Gurugram Fleets</Link></li>
              <li><Link href="/noida" className="hover:text-[#D97706] transition-colors">Noida Fleets</Link></li>
              <li><Link href="/coming-soon" className="text-[#B45309] font-bold hover:text-amber-900 transition-colors">+ New Cities (Coming Soon)</Link></li>
            </ul>

            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider pt-3">
              Company
            </h4>
            <ul className="space-y-2 text-xs font-medium text-gray-600">
              <li><Link href="/about" className="hover:text-[#D97706] transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-[#D97706] transition-colors">Contact Us</Link></li>
              <li><Link href="/testimonials" className="hover:text-[#D97706] transition-colors">Testimonials &amp; Reviews</Link></li>
              <li><Link href="/careers" className="hover:text-[#D97706] transition-colors">Careers</Link></li>
              <li><Link href="/news-media" className="hover:text-[#D97706] transition-colors">News &amp; Media</Link></li>
            </ul>
          </div>

          {/* Column 3: Popular Outstation Routes */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
              Popular Routes
            </h4>
            <ul className="space-y-2 text-xs font-medium text-gray-600">
              <li><Link href="/routes/delhi-to-agra-cab" className="hover:text-[#D97706] transition-colors">Delhi to Agra Cab</Link></li>
              <li><Link href="/routes/delhi-to-jaipur-cab" className="hover:text-[#D97706] transition-colors">Delhi to Jaipur Cab</Link></li>
              <li><Link href="/routes/delhi-to-shimla-cab" className="hover:text-[#D97706] transition-colors">Delhi to Shimla Cab</Link></li>
              <li><Link href="/routes/delhi-to-haridwar-cab" className="hover:text-[#D97706] transition-colors">Delhi to Haridwar Cab</Link></li>
              <li><Link href="/routes/delhi-to-rishikesh-cab" className="hover:text-[#D97706] transition-colors">Delhi to Rishikesh Cab</Link></li>
              <li><Link href="/routes/mumbai-to-pune-cab" className="hover:text-[#D97706] transition-colors">Mumbai to Pune Cab</Link></li>
              <li><Link href="/routes/mumbai-to-shirdi-taxi" className="hover:text-[#D97706] transition-colors">Mumbai to Shirdi Taxi</Link></li>
              <li><Link href="/routes/mumbai-to-goa-outstation" className="hover:text-[#D97706] transition-colors">Mumbai to Goa Outstation</Link></li>
              <li><Link href="/routes/char-dham-yatra-cab-package" className="hover:text-[#D97706] transition-colors">Char Dham Yatra Package</Link></li>
              <li className="pt-1">
                <Link href="/routes" className="text-[#B45309] font-bold inline-flex items-center gap-1 hover:text-amber-900 transition-colors">
                  <span>Browse All 29 Routes</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Fleet & Bus Rental */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
              Fleet &amp; Bus Rental
            </h4>
            <ul className="space-y-2 text-xs font-medium text-gray-600">
              <li><Link href="/hire-car-on-rent-suv-on-rent" className="hover:text-[#D97706] transition-colors">Car &amp; SUV Rental</Link></li>
              <li><Link href="/hire-tempo-traveller-on-rent" className="hover:text-[#D97706] transition-colors">Tempo Traveller Rental</Link></li>
              <li><Link href="/maharaja-tempo-traveller-on-rent" className="hover:text-[#D97706] transition-colors">Maharaja 1x1 VIP Recliner</Link></li>
              <li><Link href="/hire-minibus-on-rent" className="hover:text-[#D97706] transition-colors">Mini Bus (20-33 Seater)</Link></li>
              <li><Link href="/hire-luxury-bus-on-rent" className="hover:text-[#D97706] transition-colors">Luxury Volvo Bus Rental</Link></li>
              <li><Link href="/hire-luxury-cars-luxury-suvs-luxury-vans-on-rent" className="hover:text-[#D97706] transition-colors">Luxury VIP Executive Cars</Link></li>
              <li><Link href="/wedding-car-rental-wedding-bus-rental" className="hover:text-[#D97706] transition-colors">Wedding Cars &amp; Buses</Link></li>
              <li><Link href="/corporate-travel-staff-transportation-services-in-india" className="hover:text-[#D97706] transition-colors">Corporate Staff Transport</Link></li>
              <li className="pt-1">
                <Link href="/services" className="text-[#B45309] font-bold inline-flex items-center gap-1 hover:text-amber-900 transition-colors">
                  <span>View All Services</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Contact & Legal */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
              Contact &amp; Head Office
            </h4>
            <div className="space-y-2 text-xs text-gray-600">
              <a
                href="tel:+916392767985"
                className="flex items-center gap-2 hover:text-[#D97706] transition-colors font-semibold"
              >
                <Phone className="w-3.5 h-3.5 text-[#FAB304] flex-shrink-0" />
                <span>+91 63927 67985 / +91 88085 27577</span>
              </a>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#FAB304] flex-shrink-0" />
                <span>support@taxiyaa.com</span>
              </div>
              <div className="flex items-center gap-2 text-amber-700 font-semibold pt-1">
                <Headphones className="w-3.5 h-3.5 text-[#FAB304] flex-shrink-0" />
                <span>24/7 Dedicated Trip Dispatch</span>
              </div>
              <div className="flex items-start gap-2 pt-1 text-[11px] text-gray-500">
                <MapPin className="w-3.5 h-3.5 text-[#FAB304] flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">Shop No. 8, E-Wing, Kaveri, Mahima Society Bangur Nagar Goregaon (w).</span>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-100">
              <span className="block text-[11px] font-bold text-gray-800">
                Data Protection Officer (DPDP Act 2023):
              </span>
              <span className="block text-[11px] text-gray-600">
                Mr. Karunendu Mishra (Grievance Officer)
              </span>
              <a
                href="mailto:grievance@taxiyaa.com"
                className="text-[11px] text-[#B45309] font-medium hover:underline block"
              >
                grievance@taxiyaa.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Policy Links */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-3">
          <p>© {new Date().getFullYear()} Taxiyaa Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-gray-500">
            <Link href="/privacy-policy" className="hover:text-gray-900 transition-colors">Privacy Policy (DPDP Act)</Link>
            <span>|</span>
            <Link href="/terms-and-conditions" className="hover:text-gray-900 transition-colors">Terms of Service</Link>
            <span>|</span>
            <Link href="/cancellation-policy" className="hover:text-gray-900 transition-colors">Cancellation &amp; Refund</Link>
            <span>|</span>
            <Link href="/cookies" className="hover:text-gray-900 transition-colors">Cookie Policy</Link>
            <span>|</span>
            <Link href="/sitemap.xml" className="hover:text-gray-900 transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
