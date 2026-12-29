# A² Café — presentation website

A two-page, front-end-only experience built for the A² Café (A SQUARE CAFE) demo — a cinematic homepage and a working, verified menu page. No framework, build step or backend required.

## Preview

From this folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`. A local server is recommended so the 360° tour and Google Maps embed load normally.

- `index.html` — hero, interactive signature menu, 360° interior tour, story, gallery/lightbox, Google reviews, visit/map
- `menu.html` — clean, mobile-first menu page grouped by category with cart ordering (rendered from `menu-data.js`)
- `styles.css` — complete responsive design system
- `script.js` — navigation, reveals, signature menu switching, Pannellum tour, lightbox, open/closed status
- `assets/photos/` — optimised café and food photography
- `assets/fonts/` — locally bundled Cormorant Garamond + Manrope
- `assets/vendor/` — Pannellum 2.5.6 for the 360° viewer

## What is real / verified

- Business: **A SQUARE CAFE**, 5.0 ★, 9 Google reviews
- Address: 2nd Floor, SR Towers, Hi-Tension Road, Eshwaripuri Colony, Kapra, Secunderabad, Hyderabad, Telangana 500094
- Hours: Monday–Sunday, 11:00 AM–11:30 PM
- Services: dine-in, drive-through, delivery
- Menu prices are transcribed from the café’s printed menu photos on its Google Business Profile (soups, salads, momos, small plates, sizzlers, pizzas, sandwiches, burritos, quesadillas, South Indian starters, pulaos and rice, shakes, juices, mocktails, mojitos, tea, coffee, hot chocolate and desserts). No dishes or prices were invented.
- Reviews are short authentic excerpts from the Google profile. The 360° panorama is the café’s published equirectangular photo.

## Interactions to show

1. Scroll the homepage — reveals, parallax and section transitions.
2. Browse the eight menu categories on the homepage.
3. Click **STEP INSIDE A²** — drag/scroll in the 360° room.
4. Open any gallery image — arrows, keyboard arrows, Escape, swipe on mobile.
5. Open the full menu, use the sticky category bar, and add items to the cart.
6. Check the live open/closed line and the Google Maps directions.

## Updating the menu (prices / items)

All menu content and online-ordering logic read from **`menu-data.js`** — the single source of truth. You do not need to edit HTML to change the menu.

- **Change a price:** edit `price` on the item (or each variant's `price` for variant items like soups, momos, chopsuey or French fries). The menu page, cart, checkout total and WhatsApp message all use the new price.
- **Add an item:** copy an item block in `rawItems`, give it a new unique key + matching `id`, and set `name`, `section`, `group`, `diet`, `price`, `image`. It appears automatically on `menu.html` (rendered by `menu.js`), in the cart drawer and at checkout.
- **Delete an item:** remove its block, or set `available: false`. Saved carts automatically drop removed items on next load.
- **Add option/variant items:** include `variants: [{ id, label, price, diet }]` (the picker opens automatically when there are 2+ variants).
- **New groups/sections:** add them to `sections` in `menu-data.js`; new groups also appear automatically.

Files involved:

- `menu-data.js` — menu catalogue + normalization/helpers (`window.A2_MENU`)
- `menu.js` — renders the menu page rows/groups from `menu-data.js`
- `cart.js` — cart state (stores only item/variant/qty, prices always read from `menu-data.js`)
- `checkout.js` — order summary, form validation, WhatsApp order hand-off

## Notes

- Pannellum needs a browser with WebGL; an image fallback with a link to the Google 360° tour is shown if WebGL is unavailable.
- The Google Maps embed and Google links need an internet connection. All fonts, photos and the 360° viewer are local.
- No booking, payments, authentication, database or invented statistics are included. A product/menu database can be added once the concept is approved.
