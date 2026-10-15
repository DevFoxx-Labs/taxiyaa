"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Cookie, ShieldCheck, Check, RotateCcw, AlertCircle, ExternalLink, Settings2, Sliders } from "lucide-react";

export default function CookiePolicyPage() {
  const [consentStatus, setConsentStatus] = useState<string>("default_declined");
  const [showPreferencesModal, setShowPreferencesModal] = useState(false);
  const [analyticsOptIn, setAnalyticsOptIn] = useState(false);
  const [savedFeedback, setSavedFeedback] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("taxiyaa.consent.v1");
      if (stored === "accepted") {
        setConsentStatus("accepted");
        setAnalyticsOptIn(true);
      } else if (stored === "declined") {
        setConsentStatus("declined");
        setAnalyticsOptIn(false);
      }
    } catch (e) {}
  }, []);

  const handleSavePreferences = () => {
    try {
      if (analyticsOptIn) {
        localStorage.setItem("taxiyaa.consent.v1", "accepted");
        setConsentStatus("accepted");
      } else {
        localStorage.setItem("taxiyaa.consent.v1", "declined");
        setConsentStatus("declined");
      }
      setSavedFeedback(true);
      setTimeout(() => {
        setSavedFeedback(false);
        setShowPreferencesModal(false);
      }, 1200);
    } catch (e) {}
  };

  const cookieList = [
    {
      name: "taxiyaa_session / auth",
      purpose: "Keeps you securely signed in to the cab booking portal and maintains active booking state across pages.",
      category: "Strictly necessary",
      retention: "Session & up to 30 days",
    },
    {
      name: "Security & abuse prevention (CSRF)",
      purpose: "Protects booking forms and booking dispatch against automated bot spam, fraud, and brute-force rate limits.",
      category: "Strictly necessary",
      retention: "Short-lived (up to 24 hours)",
    },
    {
      name: "Hosting & load balancing (Edge routing)",
      purpose: "Set by our cloud infrastructure to route your HTTP requests to the nearest Indian edge server for minimum latency.",
      category: "Strictly necessary",
      retention: "Session",
    },
    {
      name: "taxiyaa.consent.v1",
      purpose: "Remembers whether you accepted or declined optional analytics cookies. Stored purely in browser localStorage, never transmitted to external servers.",
      category: "Strictly necessary",
      retention: "Persistent until you clear site data",
    },
    {
      name: "Booking Preferences (taxiyaa_pref_city)",
      purpose: "Remembers your recently chosen departure city or vehicle filter so you don't have to re-enter them on return visits.",
      category: "Functional",
      retention: "Up to 6 months",
    },
    {
      name: "Payment Gateway Tokens (Razorpay / UPI)",
      purpose: "Enables secure PCI-DSS tokenized payment authorization when paying advance booking deposits.",
      category: "Strictly necessary for checkout",
      retention: "Session",
    },
    {
      name: "_ga, _ga_<id> (Google Analytics 4)",
      purpose: "Counts anonymous visits, route searches, and booking completion rates to help us improve the platform. Only activated if you explicitly opt in. Operates with IP anonymization and advertising personalization disabled.",
      category: "Analytics — Opt-in only",
      retention: "Up to 14 months (deleted by Google)",
    },
  ];

  return (
    <main className="min-h-screen bg-[#FDFBF7] text-gray-900 flex flex-col selection:bg-[#FAB304] selection:text-gray-950">
      <Navbar />

      {/* Hero Header */}
      <section className="relative overflow-hidden pt-16 sm:pt-24 pb-12 bg-white border-b border-gray-200">
        <div className="absolute inset-x-0 top-0 -z-10 h-48 bg-gradient-to-b from-amber-50/60 to-white" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs text-gray-500 font-medium">
            <Link href="/" className="hover:text-gray-900 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-900 font-semibold">Cookie Policy</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl font-black text-gray-950 tracking-tight leading-tight">
            Cookie Policy
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 font-medium">
            Last updated: October 2026
          </p>

          <p className="text-base sm:text-lg leading-relaxed text-gray-700 font-normal pt-2">
            This policy lists every cookie and similar storage technology Taxiyaa uses, what each one is for, and how long it lasts. Read it alongside our{" "}
            <Link href="/privacy-policy" className="text-amber-800 underline font-semibold underline-offset-2 hover:text-amber-900">
              Privacy Policy
            </Link>
            , which explains the wider picture of what data we hold and what you can ask us to do about it under India&apos;s <strong>Digital Personal Data Protection Act, 2023</strong>.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-sm sm:text-base text-gray-700 leading-relaxed">
          {/* 1. What cookies are */}
          <div className="space-y-3">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              1. What cookies are
            </h2>
            <p>
              Cookies are small text files a website stores on your device. Similar technologies include <code className="px-1.5 py-0.5 rounded bg-gray-100 font-mono text-xs text-gray-800">localStorage</code> and <code className="px-1.5 py-0.5 rounded bg-gray-100 font-mono text-xs text-gray-800">sessionStorage</code>, which work much the same way.
            </p>
            <p>
              They let a site remember something between page loads — that you have an ongoing booking inquiry, your chosen pickup city, or that you are signed in — so you do not have to set it up again on every page.
            </p>
          </div>

          {/* 2. Our approach */}
          <div className="space-y-3">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              2. Our approach
            </h2>
            <p>We split storage into two groups, and we treat them very differently:</p>
            <ul className="list-disc pl-6 space-y-2 text-xs sm:text-sm text-gray-600">
              <li>
                <strong className="text-gray-900">Strictly necessary:</strong> The cab booking service genuinely cannot work without these. They keep you signed in, preserve your pickup/drop routing state, protect our forms from spam and fraud, and let our cloud servers route traffic reliably. These are always active and do not require prior consent under applicable Indian data protection laws.
              </li>
              <li>
                <strong className="text-gray-900">Analytics:</strong> Helpful to us, but not strictly necessary to you. This means Google Analytics 4, and <strong>it is off unless you explicitly opt in</strong>. Until you accept, no analytics request is sent and no tracking cookie is created.
              </li>
            </ul>

            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-950 text-xs sm:text-sm space-y-1 mt-4">
              <p className="font-bold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#FAB304]" />
                Zero Advertising Cookies &amp; No Cross-Site Tracking
              </p>
              <p className="text-gray-700">
                We use <strong>no third-party advertising cookies</strong> and <strong>no cross-site tracking networks</strong>. We do not sell or share data with ad brokers, and we do not profile your web browsing across external websites.
              </p>
            </div>
          </div>

          {/* 3. The full list */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              3. The full list
            </h2>
            <p className="text-xs sm:text-sm text-gray-600">
              Here is every storage key and cookie that may be set when using Taxiyaa:
            </p>

            <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-2xs bg-white">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200 text-gray-900 font-extrabold">
                    <th className="px-4 py-3.5">Cookie / Storage Key</th>
                    <th className="px-4 py-3.5">Purpose</th>
                    <th className="px-4 py-3.5">Category</th>
                    <th className="px-4 py-3.5">Retention</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {cookieList.map((c, idx) => (
                    <tr key={idx} className="hover:bg-amber-50/20 transition-colors">
                      <td className="px-4 py-3 font-mono text-[11px] font-bold text-gray-900 align-top">
                        {c.name}
                      </td>
                      <td className="px-4 py-3 text-gray-600 align-top leading-relaxed">
                        {c.purpose}
                      </td>
                      <td className="px-4 py-3 align-top whitespace-nowrap">
                        <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          c.category.includes("Opt-in")
                            ? "bg-amber-100 text-amber-900 border border-amber-200"
                            : "bg-gray-100 text-gray-700"
                        }`}>
                          {c.category}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-500 text-xs align-top whitespace-nowrap">
                        {c.retention}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 4. Your choice, and changing it */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              4. Your choice, and changing it
            </h2>
            <p>
              The first time you visit Taxiyaa, our consent notice asks whether you are happy with anonymous analytics. Declining takes a single click and is exactly as easy as accepting — and it is what happens by default if you dismiss or ignore the banner. We do not treat scrolling or continuing to browse as implied consent.
            </p>
            <p>
              You can change your consent preferences at any time, in either direction:
            </p>

            <div className="p-6 bg-white rounded-2xl border border-gray-200 space-y-4 shadow-2xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
                    Current Analytics Status
                  </div>
                  <div className="text-base font-extrabold text-gray-950 flex items-center gap-2 mt-0.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${consentStatus === "accepted" ? "bg-emerald-500" : "bg-gray-400"}`} />
                    <span>{consentStatus === "accepted" ? "Analytics Enabled (Opted In)" : "Analytics Disabled (Opted Out / Default)"}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowPreferencesModal(true)}
                  className="btn-brand-yellow px-5 py-2.5 rounded-full text-xs font-bold text-gray-950 inline-flex items-center gap-2 shadow-xs hover:shadow-md transition-all cursor-pointer w-fit"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Update Cookie Preferences</span>
                </button>
              </div>

              <p className="text-xs text-gray-500">
                If you withdraw consent after having given it, analytics cookies are immediately deactivated and deleted from your browser.
              </p>
            </div>
          </div>

          {/* 5. Third parties */}
          <div className="space-y-3">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              5. Third parties
            </h2>
            <p>
              Some strictly necessary cookies come from essential technology partners powering Taxiyaa:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-xs sm:text-sm text-gray-600">
              <li>
                <strong>Cloud &amp; Edge Infrastructure:</strong> Vercel and secure edge networks route web requests and guard against DDoS attacks.
              </li>
              <li>
                <strong>Payment Processing:</strong> When paying advance taxi deposits online, authorized gateways (such as Razorpay or UPI aggregators) set session tokens on their PCI-DSS Level 1 compliant checkout to authorize the transaction safely.
              </li>
              <li>
                <strong>Routing &amp; Mapping:</strong> Map display and geocoding services calculate exact highway distances and compute transparent per-km fares.
              </li>
              <li>
                <strong>Google Analytics 4:</strong> If you explicitly opt in, Google receives anonymous visit statistics under our data processing agreement, with IP masking enabled.
              </li>
            </ul>
          </div>

          {/* 6. Controlling cookies in your browser */}
          <div className="space-y-3">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              6. Controlling cookies in your browser
            </h2>
            <p>
              Independently of our on-site preference switcher, you are always in control directly through your web browser:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-xs sm:text-sm text-gray-600">
              <li>You can delete existing cookies and clear site storage from your browser settings at any time.</li>
              <li>You can block or restrict cookies through your browser&apos;s privacy settings:
                <div className="flex flex-wrap gap-2 pt-1 font-medium text-xs">
                  <a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-amber-800 underline hover:text-amber-900 inline-flex items-center gap-0.5">Google Chrome <ExternalLink className="w-3 h-3" /></a> •
                  <a href="https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer" target="_blank" rel="noopener noreferrer" className="text-amber-800 underline hover:text-amber-900 inline-flex items-center gap-0.5">Mozilla Firefox <ExternalLink className="w-3 h-3" /></a> •
                  <a href="https://support.apple.com/en-in/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-amber-800 underline hover:text-amber-900 inline-flex items-center gap-0.5">Apple Safari <ExternalLink className="w-3 h-3" /></a> •
                  <a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" className="text-amber-800 underline hover:text-amber-900 inline-flex items-center gap-0.5">Microsoft Edge <ExternalLink className="w-3 h-3" /></a>
                </div>
              </li>
            </ul>
            <p className="text-xs text-gray-500 italic">
              Note: Blocking strictly necessary cookies in your browser may break core functionality such as active ride booking, login persistence, and checkout.
            </p>
          </div>

          {/* 7. Changes to this policy */}
          <div className="space-y-3">
            <h2 className="text-2xl font-black text-gray-950 tracking-tight">
              7. Changes to this policy
            </h2>
            <p>
              If we introduce any new feature or tool that stores data on your device, we update this table in the same release and revise the &quot;Last updated&quot; date above. Any new cookie that is not strictly necessary will be placed behind our consent banner before it ever runs.
            </p>
          </div>

          {/* 8. Contact */}
          <div className="p-6 bg-white rounded-2xl border border-gray-200 space-y-3">
            <h2 className="text-xl font-black text-gray-950 tracking-tight">
              8. Contact Us
            </h2>
            <p className="text-xs sm:text-sm text-gray-600">
              Have questions or suggestions regarding our cookie and storage practices? Reach our Data Protection Cell:
            </p>
            <div className="text-xs sm:text-sm text-gray-700 space-y-1">
              <p>Email: <a href="mailto:privacy@taxiyaa.com" className="text-amber-800 underline font-semibold">privacy@taxiyaa.com</a> / <a href="mailto:dpo@taxiyaa.com" className="text-amber-800 underline font-semibold">dpo@taxiyaa.com</a></p>
              <p>Privacy Notice: <Link href="/privacy-policy" className="text-amber-800 underline font-semibold">Read DPDP Act Compliance Notice</Link></p>
              <p>Support: <Link href="/help-center" className="text-amber-800 underline font-semibold">Help Center &amp; Grievance Portal</Link></p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Cookie Preferences Modal */}
      {showPreferencesModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs select-none">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-gray-200">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-black text-gray-950">
                  Cookie Preferences
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Manage which cookies and storage keys you permit on your device.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowPreferencesModal(false)}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              {/* Strictly Necessary */}
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="font-extrabold text-sm text-gray-900 block">Strictly Necessary</span>
                  <span className="text-xs text-gray-500 block leading-tight">
                    Required for cab search, bookings, and platform security.
                  </span>
                </div>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider bg-gray-200/80 px-2.5 py-1 rounded-md">
                  Always On
                </span>
              </div>

              {/* Analytics */}
              <div className="p-4 rounded-2xl bg-white border border-gray-200 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="font-extrabold text-sm text-gray-900 block">Anonymous Analytics</span>
                  <span className="text-xs text-gray-500 block leading-tight">
                    Helps us understand popular routes and page performance.
                  </span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={analyticsOptIn}
                    onChange={(e) => setAnalyticsOptIn(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#FAB304]"></div>
                </label>
              </div>
            </div>

            {savedFeedback ? (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-center text-xs font-bold text-emerald-800 flex items-center justify-center gap-2">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Preferences saved successfully!</span>
              </div>
            ) : (
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPreferencesModal(false)}
                  className="px-4 py-2 rounded-full text-xs font-bold text-gray-600 hover:bg-gray-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSavePreferences}
                  className="btn-brand-yellow px-6 py-2 rounded-full text-xs font-bold text-gray-950 shadow-xs hover:shadow-md transition-all cursor-pointer"
                >
                  Save Choices
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}

