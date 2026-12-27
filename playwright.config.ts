import { defineConfig, devices } from "@playwright/test";

// End-to-end tests run against a production build, the way the site is served on Vercel,
// on their own port so they never touch the dev server on 4320.
const PORT = 4340;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    locale: "fa-IR",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", testMatch: "reviews.spec.ts", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", testMatch: "mobile.spec.ts", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `pnpm build && pnpm exec next start --port ${PORT}`,
    url: `http://localhost:${PORT}/stays/bagh-bahar/reviews`,
    reuseExistingServer: !process.env.CI,
    timeout: 240_000,
  },
});
