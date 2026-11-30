import { MessageSquare, Phone } from "lucide-react";

import { siteConfig } from "@/data/siteConfig";
import { telHref, whatsappHref } from "@/lib/settings/links";
import { getSettings } from "@/lib/settings/service";

/**
 * Server component, so the numbers it links to come straight from
 * `platform_settings`. If the admin removes every WhatsApp number the button
 * disappears rather than linking to a dead chat.
 */
export default async function FloatingWhatsApp() {
  const contact = await getSettings("contact");
  const primary = contact.phones[0];
  const whatsapp = contact.whatsapp[0];

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      {/* Phone Call Trigger */}
      {primary && (
        <a
          href={telHref(primary.e164)}
          className="w-12 h-12 rounded-full bg-[#13151b] border-2 border-[#1e222d] text-[#FAB304] flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
          title={`Call ${siteConfig.name} Hotline`}
          aria-label="Call Taxiyaa Hotline"
        >
          <Phone className="w-5 h-5" />
        </a>
      )}

      {/* WhatsApp Button */}
      {whatsapp && (
        <a
          href={whatsappHref(whatsapp.e164, "Hello Taxiyaa! I want to book a cab.")}
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform relative group"
          title="Chat on WhatsApp"
          aria-label="Chat on WhatsApp"
        >
          <MessageSquare className="w-7 h-7 fill-white" />
          <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-[#0b0c10] text-white text-[11px] font-bold px-3 py-1.5 rounded-lg border border-[#1e222d] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl">
            Instant WhatsApp Booking
          </span>
        </a>
      )}
    </div>
  );
}







