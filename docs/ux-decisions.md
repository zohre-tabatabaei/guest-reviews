# Decisions

[فارسی](ux-decisions.fa.md)

This page lists what `main` changes compared with the design, and the main technical decisions behind it. The [`design-exact`](../../../tree/design-exact) branch keeps the design as given. Each change below is a separate commit.

---

### Design changes

#### 1. Each review sits in its own card

**Problem:** reviews are separated only by thin lines. In a longer list the space inside a review is close to the space between two reviews, so text, photos, reply and actions run together.

**Change:** each review is a white card with a thin border and its own spacing.

**Decision:** a card gives each review a clear boundary, so the list reads as separate, ordered units instead of scattered text that clutters the reader's mind.

---

#### 2. Host replies are collapsed

**Problem:** every reply is open, which roughly doubles the length of the list, while most readers scan the reviews.

**Change:** a reply sits behind a "نمایش پاسخ میزبان" button and opens in place. Under the "host reply" filter, replies are always open, with a darker border, and the review above each one is cut to two lines.

**Decision:** the reviews stay easy to scan and the button still shows that a reply exists; a reader who picks the "host reply" filter sees several replies on one screen, each next to what it answers.

---

#### 3. Ten reviews on first load

**Problem:** three reviews are too few to judge a stay, so almost every visitor has to click "show more" straight away.

**Change:** ten reviews first, then the next ones with each "show more".

**Decision:** the first view gives a real picture of the stay.

---

#### 4. A language menu instead of a flag

**Problem:** a flag stands for a country, not a language. Persian, Arabic and English are each spoken in several countries, so a single flag leaves readers out on an international platform.

**Change:** a globe with "FA" opens a language menu (فارسی, English, العربية).

**Decision:** the globe is the widely understood sign for "choose a language", and it covers the languages of many countries.

---

#### 5. One accent colour in the side column

**Problem:** the red button reads as a warning rather than an invitation and competes with the gold stars; the empty grey ad box looks unfinished.

**Change:** buttons use the star gold, the side cards share a light warm tint, and the ad space has a faint landscape.

**Decision:** one accent colour makes the side column read as one group, separate from the reviews.

---

#### 6. A compact rating card on phones

**Problem:** the design is desktop only. Stacked on a phone, the rating card and banners take about one and a half screens before the first review.

**Change:** the average sits beside the star bars, the criteria use two columns, and the banner and the ad become two small buttons that open in place.

**Decision:** the rating card still comes first, and the filters are on the first screen.

---

#### 7. Always-available filters on phones

**Problem:** on a phone, the filters are left far behind once the reader scrolls into the reviews.

**Change:** the filter chips stick under the header, picking a filter scrolls to the results, and a row under them shows the number of matching reviews and the sort menu.

**Decision:** filters are always one tap away, and the count confirms the result of each filter.

---

#### Also added

- **Helpful messages:** a filter with no reviews shows a message instead of an empty page; if "show more" fails to load, an error message with a retry appears; and a wrong address shows a "not found" page.
- **Photo viewer:** a review photo opens large, with next/previous buttons and arrow keys.
- **Readable addresses:** the filter and the order are part of the address, with no query string (`/reviews/verified/newest`), so a filtered list can be shared, survives a refresh, and works with the back button.
- **Header:** stays at the top while scrolling; on phones the menu slides in from the right.
- **Accessibility:** every part of the page works with the keyboard alone, without a mouse; screen readers (for blind users) announce whether menus and host replies are open or closed; and animations are turned off when the user has switched on "reduce motion" in the device settings.

---

### Technical decisions

#### Clean Architecture

**Structure:** the code is split into four layers:

- **`domain`:** the entities and rules (score, filters, sorting), with no framework imports.
- **`application`:** the use cases (list reviews, rating summary, "helpful" vote).
- **`infrastructure`:** the data source.
- **`app` and `ui`:** the Next.js routes and components.

**Rule:** dependencies point inwards only. The pages call use cases, and the use cases work through a repository interface defined in `domain`. The sample data sits behind that interface and is wired up in a single file, `src/infrastructure/container.ts`.

**Decision:** moving to a real API means writing one class and changing that one file; no component or rule changes. The rules and use cases are tested on their own, without a browser.

---

#### Clean URLs

**Structure:** the filter and the sort are part of the address: `/reviews`, `/reviews/photos`, `/reviews/newest`, `/reviews/photos/newest`. Defaults are left out, and an unknown name, a written-out default or the wrong order shows the "not found" page.

**Compatibility:** older addresses with `?filter=` or `?sort=` are redirected (308) to the new form in `src/proxy.ts`, so links shared earlier still work.

**Decision:** each view has exactly one readable address that can be shared, survives a refresh and works with the back button. The page reads its state only from the path, so the server renders it completely.

---

#### Security

**Votes:** a visitor gets a random id in an `HttpOnly` cookie, and the server counts one "helpful" vote per visitor per review. Each network address may vote 30 times a minute.

**Requests from other sites:** the voting API accepts only JSON sent from this same site, which blocks forms on other sites (CSRF).

**Content-Security-Policy:** every page request gets a new random nonce, and only scripts carrying it may run; there is no `'unsafe-inline'` for scripts. This needs the page to be rendered per request, so Partial Prerendering is turned off; for a page this light the difference is not noticeable. Mozilla HTTP Observatory rates the CSP as safe.

**Other headers:** framing is blocked; `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` and `Permissions-Policy` are set, and `X-Powered-By` is turned off.

**Limits of this demo:** without accounts, clearing the cookie allows another vote, and the vote records and limits are kept in memory per server instance. A real deployment would tie votes to signed-in users and keep them in a database. Styles keep `'unsafe-inline'`, because a few components set widths and colours in style attributes; styles cannot run code.

---

#### Testing

| Level | Tool | Tests | What they cover |
| --- | --- | --- | --- |
| Unit | Vitest | most of 59 | Score rules, filters and sorting, the rating summary, address parsing, the rate limiter, the CSP, Persian number and date formatting |
| Integration | Vitest | part of 59 | Use cases running against the real in-memory repository (not mocks), request checks on a real `NextRequest`, and the sample data against the domain rules |
| End-to-end | Playwright | 11 | The production build in Chromium, desktop and phone: filters and addresses, sorting, old links, "show more", voting, the photo viewer, the menu, no sideways scrolling, no console errors, and a 404 status for a wrong address |

**Approach:** most tests sit on the rules and use cases, where the logic lives; they run in about a second without a browser. A few end-to-end tests then check that the whole page works for a user. They find elements by role and accessible name (`getByRole("button", { name: "باز کردن منو" })`), not by CSS classes, so they also check accessibility and do not break when the styling changes.

**CI:** every push to `main` and every pull request runs lint, type checks, the Vitest tests and a production build in one job, and the Playwright tests in a second job. A failing end-to-end run keeps its HTML report.

**Decision:** the end-to-end tests run against a production build, the way the site is served, not against the dev server. They already found one real issue: the header prefetched pages this sample does not have, which logged 404 errors in the console; those links no longer prefetch.

---

#### Also

- **Page built on the server:** the rating card and the first ten reviews are prepared on the server and reach the browser complete, so the page shows quickly and search engines can read the text. JavaScript is only needed for the parts that work on a click: "show more", the "helpful" button, the menus and the photo viewer.
- **Instant response on "helpful":** on a click the count goes up by one at once, without waiting for the server. If saving the vote on the server fails, the count goes back to its previous value.
