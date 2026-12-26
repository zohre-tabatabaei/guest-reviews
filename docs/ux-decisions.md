# UI/UX decisions

The design file shows one desktop screen. This document lists what was decided beyond it, mostly for phones, for interaction, and for states the design does not show. Each item says what the page does and why.

## Header

**The logo is the site's own mark,** a red "S" with a plane over a world map, in place of the simple drawn "S". Its white background was removed so it sits cleanly on the header in both themes. It is shown 44px tall from a file more than three times that size, so it stays sharp on high-density screens; the link around it carries the name "صفحه اصلی", and the picture itself is marked decorative.

**Header controls order:** the points coin comes first, next to the account links, then the theme switch, then the language menu, so the account-related items sit together and the display settings sit together.

**The header stays at the top while scrolling,** on desktop and on phones. With ten reviews and more below, the page gets long, and the menu, account links and theme switch should stay one tap away. A thin bottom border separates it from the content passing underneath. In the phone menu, "sign in" and "sign up" come after the site links, centred and in a larger size so they are easy to tap: the menu is opened mostly to go somewhere, and signing in comes second. The close button is alone at the top, where people look for it. The menu slides in from the right edge (the side its button is on) and slides back out when closed, while the dimmed backdrop fades; the motion takes 280ms and is skipped for people who ask their system for reduced motion. Scrolling to an element (the filter bar after picking a filter, or a review opened from a copied link) stops just below the header instead of hiding the element under it.

**Language is chosen from a small globe + "FA" menu, not a flag.** The platform is meant to be international, which makes flags a worse fit, not a better one. A flag stands for a country, not a language: Arabic is the language of more than twenty countries, Persian is spoken in Iran, Afghanistan and Tajikistan, and English in many places. Any single flag leaves out, and can put off, readers from the other countries. The globe is the common sign for "change language" and is understood without reading the label. The menu lists فارسی, English and العربية, each written in its own language so a reader who does not know Persian still finds theirs, with a short code beside it. The current language has a check mark. English and Arabic versions are not part of this task, so picking them shows a short notice instead of a broken page. Flags would fit a separate country or currency picker, where they do refer to a country; that is outside this task.

## Desktop layout

**The two columns line up.** The page title sits level with the filter bar, and the rating card starts level with the first review, so the eye reads two clean rows instead of two columns that start at different heights.

**The side column has its own tint.** The rating card, the "rate us" banner and the ad space share a very light warm background (cream in the light theme; in the dark theme they share the page background and are set apart by their border, since a tinted dark box looked muddy) with the same thin border as the review cards. The reviews stay white. This marks the side column as summary and extras, separate from the reviews, without adding weight; the warm tone also suits the gold stars.

**Buttons use the star colour.** The "write a review" button and the small button in the "rate us" banner are gold, the same colour as the stars and rating bars, instead of brand red. Red was the only other strong colour on the page; on the cream card it read as a warning more than an invitation, and it competed with the stars. With one accent colour for stars, bars and buttons, the side column reads as one set. Black stars and buttons were also tried: the page looked tidy but flat, and black stars read less quickly as a rating than gold ones, which people know from every booking and map site. The button text is dark, not white, in both themes, because white on gold is too faint to read. Brand red stays in the logo and in error messages.

**The ad space has a faint landscape.** An empty box with only "محل تبلیغات" looked unfinished. A pale orange landscape (sun, hills, a small house) now sits behind the label, in the same orange as the banner's accent, so the space reads as "an image goes here" without looking like real content. It is a drawing in the code, not an image file, and it is hidden from screen readers.

## Layout on phones

**The summary stays above the reviews, but shorter.** Readers want the overall picture first (average, number of reviews), as on most booking and map apps. The full summary card plus the promo banner took about one and a half screens before the first review, so on screens narrower than 1024px:

- the average and the star bars sit side by side, and the bars are labelled with the digit only ("۵" instead of "۵ ستاره"; screen readers still hear "۵ ستاره");
- the four criteria sit in two columns, which roughly halves that part's height;
- spacing inside the card and between the blocks is tighter. The card went from 419px to 335px on a 390px phone and the filter bar moved up from 718px to 606px, so it is on the first screen. A tighter version (299px) was tried and felt cramped;
- the promo banner and the ad become two small buttons side by side right under the summary ("امتیاز بگیر" with a gift picture, "محل تبلیغات" with a megaphone). Tapping one opens its full box below the row, tapping it again closes it, and opening one closes the other. When a box opens, the page scrolls smoothly so the row and the open box sit just under the header; closing does not move the page. Both stay in sight while taking a single 48px row. An earlier version moved the banner to the end of the page, and another showed both boxes open under the summary, which pushed the reviews about 170px down. The buttons carry `aria-expanded` and `aria-controls`, like the host-reply toggle.

The "write a review" button stays inside the summary card, as on desktop. An earlier version moved it to a separate card after the list, since people usually write after reading; it was put back so the button is in the same place on every screen size and is easy to find. **On phones the sort has its own row, with the review count.** Under the filter chips, a row shows the number of matching reviews on one side ("۱۵ دیدگاه", which changes with the filter, for example "۶ دیدگاه" for photos) and the sort menu on the other. The sort menu used to sit alone on that line and looked stranded; putting it in the chip row was also tried, but either the chips had to scroll and the last one was hidden, or the sort went off screen. With its own row, the four chips span the full width of the cards again (the photo icon is hidden below 400px to make room), and the count gives quick feedback after picking a filter. Only the chip row sticks under the header (56px); the count-and-sort row scrolls away, since readers change the filter far more often than the order mid-list. Desktop keeps the design's single row.

On a common phone the filters are visible without scrolling, and the first review starts just below them. Desktop matches the design.

**Picking a filter or a sort scrolls to the reviews.** On a single column the summary sits above the list, and after choosing a filter the reader wants the results. The page scrolls smoothly until the filter bar is at the top. On desktop the summary is beside the list, so nothing moves.

## Filters and sorting

**On phones the filter chips stick under the header** while the reviews scroll, so the filters are always one tap away, even ten reviews down. It lets go when the list ends. It sits next to the list it controls; moving it above the rating card was considered and rejected, because the result of a tap would then appear far below it, and it would still leave the screen once the reader scrolled into the reviews. After a filter or sort change the page scrolls to the start of the list, not to the bar: once the bar is stuck it is already on screen, and the reader would otherwise stay in the middle of a list that just changed. On wide screens the bar stays in place, level with the title.

**Filters are links, not buttons.** Each filter and sort is a real address (`?filter=photos&sort=newest`): it can be shared, it survives a reload, and the back button undoes it. The default view has a clean address with no query string.

**The sort menu shows the new choice at once,** while the list for it is loading, so the control never appears to ignore the click.

**No loading indicator inside the filter chips.** An earlier version showed a small dot while the next list loaded. It changed the chip's width for a moment and made the row jump. The data loads almost instantly, so the dot was removed.

**No extra highlight after picking a filter.** A version that briefly lit up the matching part of each review (photos, label, reply box) was tried and removed: the selected chip already shows which filter is on, and the extra motion added noise without new information.

## Host replies

**Outside the "host reply" filter, replies are collapsed** behind a "نمایش پاسخ میزبان" button with the host icon and an arrow. The reviews themselves are what most readers scan, and open replies roughly doubled the length of the list. The button shows that a reply exists and opens it in place; its label changes to "پنهان کردن پاسخ میزبان" while it is open.

**Under the "host reply" filter, replies are the point,** so the list changes shape:

- replies are always open, with a thin dark border and darker text so they stand out;
- the review above each reply shows its author, date, rating and the first two lines of text;
- tags and photos are hidden;
- "ادامه" opens the full review, with its tags and photos. It appears only when two lines actually cut the text, which depends on the screen width.

A reply without its review can be hard to follow ("we have announced quiet hours" only makes sense next to the complaint about noise), so the review is shortened rather than hidden. On a phone about two replies now fit on one screen, where before not even one did.

## Reviews

**Each review is a card.** The design separates reviews with thin lines, which worked for the three reviews it shows. With ten in a row, the list looked scattered: the lines were too weak a boundary, and the space inside a review was about the same as the space between two reviews, so it was not clear which text, photos, reply and actions belonged to which review. Each review now sits in a white card with a thin border, the same style as the rating summary card, with a gap between cards. The card stays white rather than tinted, so the light grey tags, reply box and rating details still stand out inside it. A thin rule above "helpful / reply / rating details" closes the card and ties those actions to the whole review.

**Avatars are a person icon on a coloured circle.** Sample reviewers have no photos. The circle's colour is chosen from the name, so neighbouring cards look different and each author always gets the same colour. When a profile photo exists, it is shown instead.

**Ten reviews first, then six per "show more", in every tab.** Three were too few to get a sense of the stay, and most visitors would have had to click right away. The first ten come with the page, so it is complete before any script runs. The button disappears when there is nothing left, and a screen reader hears how many reviews were added.

**"Helpful" responds immediately.** The count changes on click and is corrected if the server disagrees. The browser remembers the vote, so it is still shown after a reload.

**Rating details are one click away.** Each review's overall score is the mean of four criteria; "جزئیات امتیاز" shows them, so the card stays short by default.

**Photos open in a viewer** with next/previous buttons and arrow keys. In this right-to-left page, the left arrow moves forward.

## States the design does not show

- **No results for a filter:** a short message and a "show all reviews" link that keeps the chosen sort.
- **"Show more" fails:** an inline message under the list; the reviews already shown stay.
- **Unknown stay:** a "not found" page.
- **Invalid values in the address** (for example `?filter=abc`): the defaults are used instead of an error.
- **Actions that need an account** (write a review, reply, report, sign in): a short notice says that signing in is required. These flows are outside this task.

## Language, numbers and dates

The page is right-to-left with the Vazirmatn font. All numbers use Persian digits, and ratings keep one decimal ("۴.۶"). Dates use the Persian calendar in Tehran time, so a review's date does not change with the visitor's time zone.

## Theme

Light and dark themes use the same colour tokens. The chosen theme is applied before the first paint, so a dark-theme visitor never sees a white flash.

In the dark theme the text is a warm off-white (#e6e2da) instead of near-white, which glared against the dark page. The side cards use the page background in the dark theme. Borders are a little lighter in the dark theme (#36363d instead of #2a2a30), since they are now what sets those cards apart from the page.

## Accessibility

- Every control can be reached and used with the keyboard, with a visible focus ring.
- The focus ring shows only for keyboard users, in the ink colour. Browsers also draw it when a finger or mouse opens the sort menu, or when a dialog moves focus to its first button (the mobile menu's "sign in", the photo viewer's close button). In brand red, on touch screens, that looked like an error frame. The page notes whether the last input was a key or a pointer and shows the ring only after a key press, so keyboard users lose nothing.
- Buttons that open something (rating details, host reply, menus) announce whether they are open.
- The mobile menu and the photo viewer are native dialogs: focus stays inside, and Escape closes them.
- When the device asks for reduced motion, the scrolling is instant.
- Icons that only decorate are hidden from screen readers.
