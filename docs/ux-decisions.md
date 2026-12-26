# UX decisions

[فارسی](ux-decisions.fa.md)

This page lists only what `main` changes compared with the design. The [`design-exact`](../../../tree/design-exact) branch keeps the design as given. Each change below is a separate commit.

## 1. Each review sits in its own card

**Problem:** reviews are separated only by thin lines. In a longer list the space inside a review is close to the space between two reviews, so text, photos, reply and actions run together.

**Change:** each review is a white card with a thin border and its own spacing.

**Decision:** a card gives each review a clear boundary, so the list reads as separate, ordered units instead of scattered text.

## 2. Host replies are collapsed

**Problem:** every reply is open, which roughly doubles the length of the list, while most readers scan the reviews, not the replies.

**Change:** a reply sits behind a "نمایش پاسخ میزبان" button and opens in place. Under the "host reply" filter, replies are always open, with a darker border, and the review above each one is cut to two lines.

**Decision:** the reviews stay easy to scan and the button still shows that a reply exists; a reader who picks the "host reply" filter sees several replies on one screen, each next to what it answers.

## 3. Ten reviews on first load

**Problem:** three reviews are too few to judge a stay, so almost every visitor has to click "show more" straight away.

**Change:** ten reviews first, then six per "show more".

**Decision:** the first view gives a real picture of the stay.

## 4. A language menu instead of a flag

**Problem:** a flag stands for a country, not a language. Persian, Arabic and English are each spoken in several countries, so a single flag leaves readers out on an international platform.

**Change:** a globe with "FA" opens a language menu (فارسی, English, العربية). The points coin moves next to the sign-in links.

**Decision:** the globe is the widely understood sign for "language", and the header splits into account items and display settings.

## 5. One accent colour in the side column

**Problem:** the red button reads as a warning rather than an invitation and competes with the gold stars; the empty grey ad box looks unfinished.

**Change:** buttons use the star gold, the side cards share a light warm tint, and the ad space has a faint landscape.

**Decision:** one accent colour makes the side column read as one group, separate from the reviews.

## 6. A compact rating card on phones

**Problem:** the design is desktop only. Stacked on a phone, the rating card and banners take about one and a half screens before the first review.

**Change:** the average sits beside the star bars, the criteria use two columns, and the banner and the ad become two small buttons that open in place.

**Decision:** the rating card still comes first, and the filters are on the first screen.

## 7. Always-available filters on phones

**Problem:** on a phone, the filters are left far behind once the reader scrolls into the reviews.

**Change:** the filter chips stick under the header, picking a filter scrolls to the results, and a row under them shows the number of matching reviews and the sort menu.

**Decision:** filters are always one tap away, and the count confirms the result of each filter.

## Also added

- **States:** a message when a filter has no results, an inline message if "show more" fails, and a "not found" page.
- **Photo viewer:** a review photo opens large, with next/previous buttons and arrow keys.
- **Readable addresses:** the filter is part of the address and the order is added only when changed (`/reviews/verified?sort=newest`), so a filtered list can be shared, survives a refresh, and works with the back button.
- **Header:** stays at the top while scrolling; on phones the menu slides in from the right.
- **Accessibility:** full keyboard use, open/closed state announced, and no motion when the system asks for reduced motion.
