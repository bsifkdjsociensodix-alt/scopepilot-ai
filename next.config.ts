import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  async redirects() {
    // The global English site is canonical at the root. Language-only
    // prefixes people may guess redirect there; country locales (/{cc}/)
    // are real pages and are never produced by IP-based redirects.
    return [
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path*", destination: "/:path*", permanent: true },
      { source: "/en-us", destination: "/us", permanent: true },
      { source: "/en-gb", destination: "/uk", permanent: true },
      { source: "/en-au", destination: "/au", permanent: true },
      { source: "/en-ca", destination: "/ca", permanent: true },
      { source: "/en-nz", destination: "/nz", permanent: true },
    ];
  },
};

export default nextConfig;
