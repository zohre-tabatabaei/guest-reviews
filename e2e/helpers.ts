import { expect, type Page } from "@playwright/test";

export const REVIEWS = "/stays/bagh-bahar/reviews";

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

// The page shows numbers in Persian digits ("مفید بود ۱۸"); this reads them back as a number.
export function readNumber(text: string): number {
  const latin = text.replace(/[۰-۹]/g, (digit) => String(PERSIAN_DIGITS.indexOf(digit)));
  return Number(latin.match(/\d+/)?.[0] ?? NaN);
}

// Fails the test if the page logs an error, including a script or style blocked by the CSP.
export function watchConsole(page: Page) {
  const errors: string[] = [];
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  page.on("pageerror", (error) => errors.push(error.message));
  return () => expect(errors, "console errors").toEqual([]);
}

export const reviewCards = (page: Page) => page.locator("main article");
export const filterNav = (page: Page) => page.getByRole("navigation", { name: "فیلتر دیدگاه‌ها" });
