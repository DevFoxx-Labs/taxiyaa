import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
    minimumCacheTTL: 2592000,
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
