import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";

import { Toaster } from "@/components/ui/sonner";

import "./admin.css";

/**
 * Admin segment layout.
 *
 * `admin.css` is imported here and nowhere else, so Next only links it on
 * `/admin/*` and the public marketing pages keep their own, much smaller,
 * stylesheet (see the comment at the top of that file).
 *
 * `noindex, nofollow` is set in metadata *and* as an `X-Robots-Tag` response
 * header in `proxy.ts` — a crawler that ignores one still sees the other.
 */
export const metadata: Metadata = {
  title: {
    default: "Admin",
    template: "%s · Taxiyaa Admin",
  },
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      storageKey="taxiyaa-admin-theme"
      disableTransitionOnChange
    >
      {children}
      <Toaster position="top-right" richColors closeButton />
    </ThemeProvider>
  );
}
