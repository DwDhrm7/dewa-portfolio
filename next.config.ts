import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The tech realm is one scrolling page now; the old pages land on their scene in it.
  async redirects() {
    return [
      { source: "/about", destination: "/tech#who", permanent: true },
      { source: "/portfolio", destination: "/tech#work", permanent: true },
      { source: "/resume", destination: "/tech#journey", permanent: true },
      { source: "/contact", destination: "/tech#contact", permanent: true },
      { source: "/tech/flight", destination: "/tech", permanent: false },
      { source: "/tech/center", destination: "/tech", permanent: false },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // The studio and its auth endpoint must never be cached or indexed.
      { source: "/writer/studio", headers: [{ key: "Cache-Control", value: "no-store" }, { key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/api/writer/auth", headers: [{ key: "Cache-Control", value: "no-store" }] },
    ];
  },
};

export default nextConfig;
