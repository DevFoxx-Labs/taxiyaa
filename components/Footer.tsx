"use client";

import Link from "next/link";
import { Phone, Mail, Headphones } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 text-gray-600 pt-14 pb-8 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pb-12 border-b border-gray-200">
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
              Your trusted 24/7 cab & outstation travel partner. Safe, comfortable and affordable travel across India.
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
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs font-medium text-gray-600">
              <li><Link href="/" className="hover:text-[#D97706] transition-colors">Home</Link></li>
              <li><Link href="/#routes" className="hover:text-[#D97706] transition-colors">Outstation Cabs</Link></li>
              <li><Link href="/#services" className="hover:text-[#D97706] transition-colors">Local Cabs</Link></li>
              <li><Link href="/services/airport-rental-car-transfer" className="hover:text-[#D97706] transition-colors">Airport Transfers</Link></li>
              <li><Link href="/#services" className="hover:text-[#D97706] transition-colors">Tour Packages</Link></li>
              <li><Link href="/#contact" className="hover:text-[#D97706] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Popular Routes */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
              Popular Routes
            </h4>
            <ul className="space-y-2 text-xs font-medium text-gray-600">
              <li><Link href="/#routes" className="hover:text-[#D97706] transition-colors">Delhi to Agra</Link></li>
              <li><Link href="/routes/mumbai-to-pune-cab" className="hover:text-[#D97706] transition-colors">Mumbai to Pune</Link></li>
              <li><Link href="/#routes" className="hover:text-[#D97706] transition-colors">Bangalore to Mysore</Link></li>
              <li><Link href="/#routes" className="hover:text-[#D97706] transition-colors">Delhi to Jaipur</Link></li>
              <li><Link href="/#routes" className="hover:text-[#D97706] transition-colors">Chennai to Pondicherry</Link></li>
              <li><Link href="/#routes" className="hover:text-[#D97706] font-semibold text-[#D97706] transition-colors">View All Routes</Link></li>
            </ul>
          </div>

          {/* Column 4: Support */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
              Support
            </h4>
            <ul className="space-y-2 text-xs font-medium text-gray-600">
              <li><Link href="/#faqs" className="hover:text-[#D97706] transition-colors">Help Center</Link></li>
              <li><Link href="/#faqs" className="hover:text-[#D97706] transition-colors">FAQs</Link></li>
              <li><Link href="/#contact" className="hover:text-[#D97706] transition-colors">Cancellation Policy</Link></li>
              <li><Link href="/#contact" className="hover:text-[#D97706] transition-colors">Terms & Conditions</Link></li>
              <li><Link href="/#contact" className="hover:text-[#D97706] transition-colors">Privacy Policy</Link></li>
              <li><Link href="/#partner" className="hover:text-[#D97706] transition-colors">Partner with Us</Link></li>
            </ul>
          </div>

          {/* Column 5: Contact Us */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
              Contact Us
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
                <span>24/7 Customer Support</span>
              </div>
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
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-3">
          <p>© {new Date().getFullYear()} Taxiya. All rights reserved.</p>
          <div className="flex items-center gap-4 text-gray-500">
            <Link href="/sitemap.xml" className="hover:text-gray-900 transition-colors">Sitemap</Link>
            <span>|</span>
            <Link href="/#contact" className="hover:text-gray-900 transition-colors">Privacy</Link>
            <span>|</span>
            <Link href="/#contact" className="hover:text-gray-900 transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
