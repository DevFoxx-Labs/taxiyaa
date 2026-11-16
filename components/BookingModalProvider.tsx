"use client";

import dynamic from "next/dynamic";
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

/**
 * Holds the booking-modal state at a client boundary so that the pages above it
 * can stay server components (SEO-08). Children passed in from a server
 * component are still rendered on the server — only this wrapper hydrates.
 *
 * The modal itself is loaded on demand: it is ~250 lines of form plus
 * framer-motion, and nobody needs it until they click a CTA.
 */
const BookingModal = dynamic(() => import("@/components/BookingModal"));

const DEFAULT_SERVICE = "Car rental / local & outstation";

type BookingModalContextValue = {
  /** Opens the modal, optionally preselecting a service. */
  openBookingModal: (service?: string) => void;
};

const BookingModalContext = createContext<BookingModalContextValue | null>(null);

/** Throws rather than silently no-op'ing, so a missing provider fails loudly in dev. */
export function useBookingModal(): BookingModalContextValue {
  const value = useContext(BookingModalContext);
  if (!value) {
    throw new Error("useBookingModal must be used inside <BookingModalProvider>");
  }
  return value;
}

export default function BookingModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [service, setService] = useState(DEFAULT_SERVICE);

  const openBookingModal = useCallback((nextService?: string) => {
    if (nextService) setService(nextService);
    setIsOpen(true);
  }, []);

  const value = useMemo(() => ({ openBookingModal }), [openBookingModal]);

  return (
    <BookingModalContext.Provider value={value}>
      {children}
      {/* Mounted only once opened, so the chunk is never fetched for visitors who do not book. */}
      {isOpen && (
        <BookingModal isOpen={isOpen} onClose={() => setIsOpen(false)} defaultService={service} />
      )}
    </BookingModalContext.Provider>
  );
}
