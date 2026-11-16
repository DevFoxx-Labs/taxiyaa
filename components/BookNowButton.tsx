"use client";

import { ChevronRight } from "lucide-react";
import { useBookingModal } from "@/components/BookingModalProvider";

/**
 * The only interactive element on the route and service detail pages, pulled
 * out so those pages can stay server components (SEO-08). `service` preselects
 * the dropdown in the booking modal.
 */
export default function BookNowButton({
  label,
  service,
  className = "btn-nova-neon px-8 py-4 uppercase text-xs font-extrabold flex items-center gap-2",
}: {
  label: string;
  service?: string;
  className?: string;
}) {
  const { openBookingModal } = useBookingModal();

  return (
    <button onClick={() => openBookingModal(service)} className={className}>
      <span>{label}</span>
      <ChevronRight className="w-4 h-4 stroke-[3]" />
    </button>
  );
}
