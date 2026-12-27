import { expect, test } from "@playwright/test";
import { REVIEWS, filterNav, readNumber, reviewCards, watchConsole } from "./helpers";

test("the page loads with the summary and reviews, without errors", async ({ page }) => {
  const noErrors = watchConsole(page);
  await page.goto(REVIEWS);

  await expect(page.getByRole("heading", { name: "تجربه و دیدگاه مهمانان" })).toBeVisible();
  await expect(reviewCards(page).first()).toBeVisible();
  expect(await reviewCards(page).count()).toBeGreaterThanOrEqual(3);
  noErrors();
});

test("a filter changes the address and the list", async ({ page }) => {
  await page.goto(REVIEWS);
  await filterNav(page).getByRole("link", { name: "دارای عکس" }).click();

  await expect(page).toHaveURL(`${REVIEWS}/photos`);
  await expect(filterNav(page).getByRole("link", { name: "دارای عکس" })).toHaveAttribute("aria-current", "true");
  for (const card of await reviewCards(page).all()) {
    await expect(card.getByRole("button", { name: /^نمایش بزرگ/ }).first()).toBeVisible();
  }

  await page.goBack();
  await expect(page).toHaveURL(REVIEWS);
});

test("sorting by newest puts the newest review first", async ({ page }) => {
  await page.goto(REVIEWS);
  await page.getByLabel("مرتب‌سازی").selectOption("newest");

  await expect(page).toHaveURL(`${REVIEWS}/newest`);
  // The new order streams in after the address changes, so the check repeats until it holds.
  await expect(async () => {
    const dates = await reviewCards(page).evaluateAll((cards) =>
      cards.map((card) => card.querySelector("time")?.getAttribute("datetime") ?? ""),
    );
    expect(dates.length).toBeGreaterThan(1);
    expect(dates).toEqual([...dates].sort().reverse());
  }).toPass();
});

test("a wrong address shows the not-found page with a 404 status", async ({ page }) => {
  for (const address of [`${REVIEWS}/nope`, `${REVIEWS}/helpful`, "/stays/unknown/reviews"]) {
    const response = await page.goto(address);
    expect(response?.status(), address).toBe(404);
    await expect(page.getByText("پیدا نشد").first()).toBeVisible();
  }
});

test("old ?filter= and ?sort= links are redirected to the clean address", async ({ page }) => {
  await page.goto(`${REVIEWS}?filter=verified&sort=lowest`);
  await expect(page).toHaveURL(`${REVIEWS}/verified/lowest`);
});

test("show more loads further reviews", async ({ page }) => {
  await page.goto(REVIEWS);
  const before = await reviewCards(page).count();

  await page.getByRole("button", { name: "نمایش دیدگاه‌های بیشتر" }).click();
  await expect(async () => expect(await reviewCards(page).count()).toBeGreaterThan(before)).toPass();
});

test("a helpful vote counts once and can be taken back", async ({ page }) => {
  await page.goto(REVIEWS);
  const button = reviewCards(page).first().getByRole("button", { name: /^مفید بود/ });
  const start = readNumber(await button.innerText());

  await button.click();
  await expect(button).toHaveAttribute("aria-pressed", "true");
  await expect(async () => expect(readNumber(await button.innerText())).toBe(start + 1)).toPass();

  await button.click();
  await expect(button).toHaveAttribute("aria-pressed", "false");
  expect(readNumber(await button.innerText())).toBe(start);
});

test("a review photo opens in the viewer and closes with Escape", async ({ page }) => {
  await page.goto(REVIEWS);
  await page.getByRole("button", { name: /^نمایش بزرگ/ }).first().click();

  const viewer = page.locator("dialog[open]");
  await expect(viewer).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(viewer).toBeHidden();
});
