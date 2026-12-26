import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Partial Prerendering serves a static shell, and Next.js cannot add a per-request nonce to it, so
// inline scripts are allowed by 'unsafe-inline' (the setup the Next.js CSP guide gives for this
// case). Scripts from any other site, plugins, framing and foreign form targets are still blocked.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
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
  cacheComponents: true,
  partialPrefetching: true,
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
