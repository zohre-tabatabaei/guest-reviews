import { expect, test } from "@playwright/test";
import { REVIEWS, filterNav, reviewCards, watchConsole } from "./helpers";

test("the page fits the phone screen without sideways scrolling", async ({ page }) => {
  const noErrors = watchConsole(page);
  await page.goto(REVIEWS);

  await expect(reviewCards(page).first()).toBeAttached();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
  noErrors();
});

test("the menu opens and closes", async ({ page }) => {
  await page.goto(REVIEWS);
  await page.getByRole("button", { name: "باز کردن منو" }).click();

  const menu = page.getByRole("dialog", { name: "منو" });
  await expect(menu).toBeVisible();
  await expect(menu.getByRole("navigation", { name: "منوی اصلی" })).toBeVisible();

  await menu.getByRole("button", { name: "بستن منو" }).click();
  await expect(menu).toBeHidden();
});

test("filters work by touch", async ({ page }) => {
  await page.goto(REVIEWS);
  await filterNav(page).getByRole("link", { name: "اقامت تأییدشده" }).tap();

  await expect(page).toHaveURL(`${REVIEWS}/verified`);
  await expect(filterNav(page).getByRole("link", { name: "اقامت تأییدشده" })).toHaveAttribute("aria-current", "true");
  await expect(reviewCards(page).first()).toBeAttached();
});
