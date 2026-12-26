import type { NextConfig } from "next";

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
  redirects() {
    return [{ source: "/", destination: "/stays/bagh-bahar/reviews", permanent: false }];
  },
};

export default nextConfig;
