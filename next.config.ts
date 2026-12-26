import type { NextConfig } from "next";

// The Content-Security-Policy is set per request in src/proxy.ts, because it carries a new nonce
// each time. The headers below are the same for every response.
const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
];

const nextConfig: NextConfig = {
  // Opening the dev server from a phone uses this computer's network address, which Next blocks
  // unless it is listed. The address differs per network, so it comes from .env.local (not committed).
  allowedDevOrigins: (process.env.DEV_ORIGINS ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
  // The "N" badge in the corner is only a development tool; hiding it keeps local screenshots clean.
  // Errors still show their own badge when they happen.
  devIndicators: false,
  // Do not announce the framework in every response.
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // There is only one page so far, so the home page sends visitors to it. Doing this here,
  // before rendering, keeps "/" out of prerendering entirely.
  headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  redirects() {
    return [{ source: "/", destination: "/stays/bagh-bahar/reviews", permanent: false }];
  },
};

export default nextConfig;
