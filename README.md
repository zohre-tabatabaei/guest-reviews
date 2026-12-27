# Guest Reviews

The "guest experiences and reviews" section of a stay page, built from a design file with Next.js 16 and a Clean Architecture layout.

The page shows a rating summary (average, star distribution, four criteria), a filterable and sortable list of reviews with photos and host replies, "helpful" votes, and paged loading. It is right-to-left, uses Persian digits and the Persian calendar, works from 360px phones up, and has a dark theme.

## Two versions

The design is one desktop screen, so the work is in two branches:

- **`main`** (this branch): the version I recommend. It is the design plus the UX changes I propose: a different layout on phones, reviews as cards, collapsed host replies, and a few more. Each change is a separate commit, and [docs/ux-decisions.md](docs/ux-decisions.md) explains why ([فارسی](docs/ux-decisions.fa.md)).
- **[`design-exact`](../../tree/design-exact)**: the design built as given. On phones, which the design does not show, its columns simply stack.

Both branches share the same architecture, tests and CI. To see every change in one place, [compare the two branches](../../compare/design-exact...main).

Both versions are live:

| Version | Link |
| --- | --- |
| `main`, recommended | https://guest-reviews-nu.vercel.app/stays/bagh-bahar/reviews |
| `design-exact` | https://guest-reviews-git-design-exact-guest-reviews.vercel.app/stays/bagh-bahar/reviews |

The difference shows most on a phone.

<table>
  <tr>
    <td width="76%"><img src="docs/screenshots/desktop-light.png" alt="Desktop, light theme"></td>
    <td width="24%"><img src="docs/screenshots/mobile-light.png" alt="Phone, light theme"></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/desktop-dark.png" alt="Desktop, dark theme"></td>
    <td><img src="docs/screenshots/mobile-dark.png" alt="Phone, dark theme"></td>
  </tr>
</table>

Desktop at 1280px and a phone at 390px, in the light and dark themes. The reasons behind the layout and interaction choices are in [docs/ux-decisions.md](docs/ux-decisions.md).

## Running it

Requires Node.js 22.12+ (CI uses 24) and pnpm.

```bash
pnpm install
pnpm dev          # http://localhost:4320
```

| Command | What it does |
| --- | --- |
| `pnpm test` | Unit and integration tests for the domain, use cases and request checks (Vitest) |
| `pnpm test:e2e` | End-to-end tests in a real browser, desktop and phone (Playwright). Builds the site and serves it on port 4340 |
| `pnpm typecheck` | Generates route types and runs `tsc` |
| `pnpm lint` | ESLint with the Next.js rules |
| `pnpm build` | Production build |

All of these run on GitHub Actions for every push to `main` and every pull request ([.github/workflows/ci.yml](.github/workflows/ci.yml)); the end-to-end tests run as a separate job. Before the first local run of `pnpm test:e2e`, install the browser once with `pnpm exec playwright install chromium`.

### Testing on a phone

Next.js blocks its development scripts for any address other than `localhost`, so the page loads on a phone but nothing on it responds. Put this computer's network address in `.env.local` and restart `pnpm dev`:

```bash
echo "DEV_ORIGINS=$(ipconfig getifaddr en0)" > .env.local   # macOS
```

Then open `http://<that address>:4320` on the phone (same Wi-Fi). Several addresses can be separated with commas.

## Architecture

```
src/
  domain/          Entities, business rules and the repository port. No framework imports.
  application/     Use cases: ListReviews, GetRatingSummary, ToggleHelpful, GetStay. Return plain DTOs.
  infrastructure/  In-memory repositories, sample data, and the composition root (container.ts).
  app/             Next.js routes: the page and two route handlers. Thin; they only call use cases.
  ui/              React components (header, reviews, shared pieces).
  lib/             Persian number and date formatting.
```

Dependencies point inwards: `ui` and `app` call `application`, which uses `domain`. `infrastructure` implements the domain's `ReviewRepository` port and is wired up in one place, `src/infrastructure/container.ts`. Replacing the sample data with a real API means writing one class that implements the port and changing that file; no component changes.

### Data flow

- The first page of reviews and the summary are rendered on the server, so the page is complete before any JavaScript runs.
- Filter and sort live in the URL path (`/stays/bagh-bahar/reviews/photos/newest`). Defaults stay out of the address, unknown names show the "not found" page, and old `?filter=` / `?sort=` links are redirected by `src/proxy.ts`. Links can be shared and the back button works.
- "Show more" fetches `GET /api/stays/{stayId}/reviews?filter=&sort=&offset=&limit=` and appends the results.
- "Helpful" is optimistic: the count changes at once and is corrected by `POST /api/reviews/{id}/helpful`.

## Decisions

What `main` changes compared with the design, and why, is in [docs/ux-decisions.md](docs/ux-decisions.md) ([فارسی](docs/ux-decisions.fa.md)). The technical decisions:

- **Overall rating is derived, not stored.** It is the mean of the four criteria, so it cannot disagree with them.
- **Every sort falls back to "newest".** Ties never swap places between requests, so paging does not repeat or skip reviews.
- **The reviews API falls back to defaults for unknown query values** instead of returning an error. The page address is strict: an unknown filter or sort there shows the "not found" page with a 404 status.
- **Sample data keeps the design's averages** with 15 reviews (4.6 overall; criteria 4.8/4.7/4.5/4.4), and a test keeps it that way.
- **No UI library.** The few interactive pieces (menus, drawer, lightbox, toast) are small, and native `<dialog>` handles focus and Escape.

## Not included

- English and Arabic versions. The language menu lists them and explains they are not ready yet.
- Writing a review, replying, reporting, and signing in. The design does not cover them; the buttons explain that sign-in is needed.
- "Helpful" votes are limited to one per visitor with an `HttpOnly` cookie and a rate limit, both kept in memory. Tying votes to people needs user accounts and a database.
- Data is kept in memory and resets when the server restarts.
