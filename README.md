# رَوق (Rawq) — Arabic café website prototype

A portfolio prototype for a fictional specialty café. Static HTML/CSS/JS with no build step and no dependencies.

## Preview

From the project folder:

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Then open <http://127.0.0.1:4173>. All testing was done through this local server; opening `index.html` straight from disk (`file://`) was not tested.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | Page structure: header, hero, menu section, story, visit, footer, and the two dialogs (product details, demo cart). |
| `styles.css` | Design tokens at the top (`:root`), then sections in page order. Mobile-first; breakpoints at 640px, 900px and 1024px. |
| `app.js` | The menu data (`PRODUCTS`) and all behaviour: gallery rendering, filters, product dialog, demo cart. |
| `images/` | The ten product photos, each in two widths (`-560.jpg`, `-1122.jpg`). |

## Editing the menu

Everything about a product lives in one object in `PRODUCTS` at the top of `app.js`: name, category (`hot`, `cold`, `dessert` or `bakery`), description, sizes (label, ml, price), image, alt text and `focal` (CSS `object-position`, used where a photo is cropped, such as the product dialog on mobile). The gallery, the details dialog and the cart all read from it.

To swap a product photo: export it at 4:5 (the current set is 1122×1402), save it as `images/<name>-1122.jpg` and `images/<name>-560.jpg`, and point the product's `image` at `images/<name>`.

### The menu card

Every item uses one card template. From 720px it is a horizontal card the width of the menu: the photo stands complete on the left and its right edge fades into a panel; the name (large, with a thin rule under it), description and one line per size sit on the right. Below 720px the photo sits above the details in the same card. The panel's colours are sampled from each photo's edges in the browser (`matchPanelToPhoto` in `app.js`), so a new photo blends without hand-tuning. The edge fade is 10% by default; if a product runs close to the photo's right edge, set `edgeFade` on it (the cheesecake uses `'3%'`). The circular + at the card's top-left is its button (opens the item's dialog); clicking elsewhere on the card does the same. Only an item with a `tag` shows one («اختيارنا» on لاتيه رَوق).

### Adding an item before its price is known

A size `label`, `ml` or `price` set to `null` shows «قيد المراجعة» on the card and in the dialog. An item with no price cannot be added to the order (its button is disabled), so the cart never shows an invented number. Fill in the value and the item becomes orderable; no other change is needed. No item currently uses this.

### Values supplied by the owner (2 Dec 2026)

| Item | Filter | Size or serving | Price |
| --- | --- | --- | --- |
| آيس أمريكانو | بارد | صغير ٣٥٠ مل / كبير ٤٥٠ مل | ١٧ / ٢٠ ر.س |
| ماتشا سادة | ساخن | كوب ١٢٠ مل | ١٩ ر.س |
| كيكة شوكولاتة | حلى | شريحة واحدة | ٢٥ ر.س |
| كرواسون بالزبدة | مخبوزات | حبة واحدة | ١٤ ر.س |

**V60 بارد** is the item previously called «قهوة مقطرة» (filter coffee over ice, same photo). It was renamed, not duplicated, and keeps the brief's 250 ml and 22 ر.س.

## What works

- **Filters** الكل / ساخن / بارد / حلى / مخبوزات, with `aria-pressed` state, a screen-reader count ("يُعرض ٣ أصناف"), and a view transition where the browser supports it. The last row re-balances for every filter: it is centred on desktop and widened on tablet.
- **Product details dialog**: photo, category, description, size choice (radio group) that updates the price, and «أضف لطلبك». It closes on the close button, Escape, or a click on the backdrop. Focus moves into the dialog and returns to the product that opened it.
- **Demo cart**: each product + size is its own line. It supports +, − (disabled at 1), remove and clear, and the total recalculates on every change. Keyboard focus stays on the line being edited. The cart states clearly that it is a demonstration. No payment fields and no order submission.
- **Numbers**: all prices, sizes and counts go through one formatter (`ar-SA` with Arabic-Indic digits), with `ر.س` after the amount and `<bdi>` isolation, so mixed-direction text never reorders.
- **Accessibility and motion**: skip link, visible focus rings, 44px touch targets, alt text on every photo, and live-region announcements for cart changes. One load animation in the hero and one entrance for the gallery; all motion is disabled under `prefers-reduced-motion`.

## Photography

| Where | Source |
| --- | --- |
| All ten products | Supplied by the project owner (`images/`). |
| Hero (steaming cup at a window) | Unsplash — Charmil Gandhi, `MK60jE_6zXU`, saved as `images/hero-steam-*.jpg` |
| Story (window seat overlooking a walkway) | Supplied by the project owner (`images/rawq-window-view*.jpg`). |

The hero is the only Unsplash photo. It is stored in the project (the Unsplash licence allows downloading and reuse) because the live page cannot load images from other sites. It was picked from search results filtered to the free licence, with a "Free Photo" page and a non-Plus file name. Check the photo page before commercial use.

## Public website (GitHub Pages)

**https://talal705.github.io/rawq-cafe/** is served by GitHub Pages from the `main` branch of the public repository `talal705/rawq-cafe`. Anyone can open it; only the account owner can change it. To update the site, commit and push to `main`; GitHub republishes within a minute or two.

For search engines the page has a description, a canonical address, link-preview tags with `images/og-rawq.jpg` (1200×630), and a `WebSite` description in JSON-LD. `sitemap.xml` lists the page. (`robots.txt` is included for completeness, but crawlers only read it at a domain's root, so for this sub-folder site the sitemap is submitted directly instead.) There is deliberately no business or map listing: رَوق is a fictional brand.

**Google Search Console (2 Dec 2026):** the property `https://talal705.github.io/rawq-cafe/` was added and verified with the HTML file `googlea762e76d06f10629.html` (keep that file, or verification is lost). `sitemap.xml` was submitted, and indexing of the home page was requested through URL inspection. When the site appears in Google results is up to Google; it usually takes from a few days to a few weeks.

`.nojekyll` tells GitHub to serve the files as they are. `.gitignore` keeps local-only files (preview config, review screenshots) out of the repository.

## Live page on claude.ai

The site is also published as a claude.ai page: https://claude.ai/artifact/6pNkpUvSD3cZENWakRo7Cj

- It starts private. To let anyone open it, use the page's **Share** menu on claude.ai and turn on a public link. Visitors can view and use the menu and demo cart but cannot edit the page; only the owner can publish changes.
- The demo cart runs only in each visitor's own browser. Nothing a visitor does reaches other visitors or changes the site.
- The platform wraps the page itself and blocks styles, scripts and images from other sites (Google Fonts is allowed). `build-artifact.mjs` bundles `index.html`, `styles.css` and `app.js` into one page for it:

  ```bash
  node build-artifact.mjs . <outDir>
  ```

  It writes `<outDir>/index.html` to publish (with the `images/` folder beside it) and `_artifact-test.html` here for a local check in a wrapper like the platform's; delete that file after checking. Publish the new build to the same link to update the live page.

The featured drink is **لاتيه رَوق** (the house latte). It was originally «لاتيه التمر» in the brief; it was renamed because the supplied photo shows a plain latte with no dates.

## What a production version would need

- A real ordering backend: cart persistence, checkout, a payment provider, and order routing to the café. None exists here, by design.
- Real branch data, hours and a map; everything in «زورنا» is labelled illustrative.
- Self-hosted fonts, so the page does not depend on Google Fonts at runtime.
- Menu content from a CMS or POS instead of the `PRODUCTS` array.
- Analytics, a privacy notice, and an accessibility audit with real assistive-technology users.

## Checks run on this version

Run in the built-in browser at 390×844, 768×1024 and 1440×900:

- No horizontal overflow at any of the three widths, checked per element (no element extends past the viewport) and with the mobile page at scale 1. The menu heading peeks below the hero at 390 and 1440.
- Filters return the expected sets: ساخن = 3, بارد = 4, حلى = 2, مخبوزات = 1, الكل = 10, with correct Arabic counts (rechecked after قهوة أمريكية was removed on 2 Dec 2026). Seven rapid filter clicks settle on the last one with no console errors.
- Mobile cart (390): V60 بارد ×2 + ماتشا لاتيه كبير + تشيزكيك = 99 ر.س; after −1 on V60 it is 77; after removing the matcha it is 49.
- Cart after removing قهوة أمريكية (1440): فلات وايت + ماتشا سادة ×2 = 56 ر.س. A real tap on «كبير» in the آيس أمريكانو dialog at 390 changes the price from 17 to 20 ر.س.
- No «قيد المراجعة» left anywhere on the page after the owner's values were added. (Before that, the pending state was checked at 390 and 1440: the label showed on cards and in the dialog, and «أضف لطلبك» was disabled.)
- Cart: لاتيه رَوق small ×2 + large ×1 + تشيزكيك ×1 shows three lines, total 91 ر.س. After −1 it is 71, after +1 on the cheesecake 98, and after removing the large latte 74. Clearing shows the empty state and sets the count to ٠.
- Dialog: Escape (real key press) closes it and focus returns to the opening tile. Opening the cart from the dialog closes the dialog first.
- Real mouse click on the featured photo opens its details. The logo link returns to the very top (`scrollY` 0).
- Keyboard only: Tab order runs skip link → logo → nav → cart → CTA → filters → tiles. Enter opens a tile, arrow keys change size and update the price, Enter adds to the cart, and Escape closes and returns focus.
- New cards checked visually at 390, 768 and 1440: each photo shows in its full 4:5 frame.
- Card template (2 Dec 2026): real mouse clicks on + opened the right item; choosing «كبير» and adding twice, then a cake, gave آيس لاتيه كبير ×2 + كيكة = 75 ر.س; −1 → 50; removing the cake → 25. Escape returned focus to the card's +. One keyboard stop per card. All ten panels sampled; no console errors.
- Story photo (2 Dec 2026): window view replaces the dates photo. Measured in headless Chrome: at 390 a 4:5 frame (350×438) shows 38–80% of the photo's width with the cup at 54% across (~50px wide); at 1440 a 4:3 frame (664×498) shows 18–89% with the cup at 61% (~56px) and 83% of the window. Screenshots: `screenshots/story-mobile-390.png`, `screenshots/story-desktop-1440.png`.
- Menu screenshots in `screenshots/` (headless Chrome, reduced motion so nothing is caught mid-animation): `menu-desktop-1440.png` at 1440 CSS px, `menu-mobile-390.png` at 390 CSS px rendered at 2× pixel density. Before capture, every card was measured: photo frame 4:5 exactly, no text over any photo, names aligned across each row, and every size line inside its own text column on one line.
- Filtered layouts (ساخن, حلى) checked visually at 1440. Product dialog checked at 390 and 1440. Featured spread checked at 660, 768 and 1440 for clipping.
- Fonts confirmed loaded (`document.fonts.check`). No broken images, and no console errors in a fresh tab.

Not tested: real screen readers (VoiceOver/NVDA), Safari and Firefox (only the built-in Chromium-based browser was used), opening from `file://`, and slow-network behaviour.
