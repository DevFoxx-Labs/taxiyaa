import type { NextConfig } from "next";
import { serviceRedirects } from "./data/serviceRedirects";
import { servicesData } from "./data/servicesData";

/**
 * 308s for the /services pages merged into /mumbai pages, including every old
 * alias URL (`/services/service2`, `/services/airport-transfer` ...), so links
 * and rankings the old URLs earned carry over (SEO-25).
 */
function mergedServiceRedirects() {
  // Some ids and aliases repeat across services (e.g. "service9"). Walk the
  // catalog in the same order getServiceBySlug() does and let the first owner
  // of a key decide, so an old URL lands where it used to resolve.
  const owner = new Map<string, string>();
  for (const service of servicesData) {
    for (const key of [service.slug, service.id, ...service.aliases].map((s) => s.toLowerCase())) {
      if (!owner.has(key)) owner.set(key, service.slug);
    }
  }
  return [...owner]
    .filter(([, slug]) => serviceRedirects[slug])
    .map(([key, slug]) => ({ source: `/services/${key}`, destination: serviceRedirects[slug], permanent: true }));
}

const nextConfig: NextConfig = {
  // Verification builds go to their own folder (NEXT_DIST_DIR=.next-verify) so
  // they never overwrite the `.next` folder a running `next dev` is serving.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ["lucide-react", "@hugeicons/react", "@hugeicons/core-free-icons"],
  },
  // Keeps the native mysql2 driver out of the bundler and in Node's own
  // require, which is both faster and avoids Turbopack trying to trace it.
  serverExternalPackages: ["mysql2"],
  images: {
    formats: ["image/avif", "image/webp"],
    // Next 16 only serves qualities on this allow-list (default [75]). 70 is for
    // the full-bleed hero slides, where the extra compression is invisible.
    qualities: [70, 75],
    // No source image is wider than 1920 px, so larger srcset widths would only
    // repeat in every image's HTML (web-performance §6b).
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    minimumCacheTTL: 2592000,
  },
  async redirects() {
    return [
      ...mergedServiceRedirects(),
    ];
  },
  async headers() {
    return [
      {
        // Baseline security headers for every response. The Content-Security-
        // Policy for /admin is set per-request in `proxy.ts` because it carries
        // a nonce; the public site gets the weaker policy below, which still
        // removes framing, sniffing and plugin vectors.
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
          },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          {
            // HSTS is only honoured over HTTPS, so it is inert in local dev.
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
      {
        // Public pages render inline JSON-LD and Next's inline bootstrap, so a
        // nonce-less policy has to allow inline scripts here. `object-src`,
        // `base-uri` and `frame-ancestors` are the parts that actually close
        // the common injection and clickjacking paths.
        source: "/((?!admin|api/admin).*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: blob: https:",
              "font-src 'self' data:",
              "connect-src 'self'",
              "object-src 'none'",
              "base-uri 'none'",
              "form-action 'self'",
              "frame-ancestors 'none'",
              "upgrade-insecure-requests",
            ].join("; "),
          },
        ],
      },
      {
        source: "/images/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/(.*).(jpg|jpeg|png|webp|avif|svg|ico)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
