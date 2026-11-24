# Malachite: build plan v3 (for approval)

Concept restaurant demo for Ayla Basha's portfolio. A fictional, wood-fired Mediterranean kitchen and cocktail bar in Little Italy, San Diego. Tagline: "Coastal fire, slow table."

Mockup: `design/mockup-malachite-v3.png`. Earlier rounds are kept as `mockup-malachite-v2.png` and `mockup-malachite-v1-emerald.png`.

## Direction: black, gold and fire, after dark
- **Type:** headlines are Archivo Expanded ExtraBold, uppercase and tightly tracked, for a bold Awwwards-style feel. Each headline has one accent word in Fraunces light italic. Body text and the booking interface use Space Grotesk.
- **Palette:**
  - Night #0A0907 and charcoal #14110D
  - Gold #C9A55B→#F1D597, used for gradient text, buttons, hairlines and corner brackets on photos
  - Ember #E2622B and flame #F39A3D for late-night and live status
  - Cream #F4EEE3
  - Malachite #1E7A5E, used only for the logo gem and the zero-proof tag
- **Contrast (WCAG):** cream on night is 17.2:1, gold on night 8.6:1, flame on night 9.0:1. Gold text on cream uses #765A22, at 5.6:1.
- **Photography:** nine AI-generated photos in `design/photos/`:
  - the gold-mosaic vault room
  - the crystal bar with a statement chandelier and palms
  - a backlit quartz crystal with leaves
  - a whole branzino at the oak fire
  - cocktails on the bar
  - two hands toasting
  - a couple with champagne flutes
  - two group shots of four friends, one with shallow focus

  The ribbon and footer say the photos are AI-generated and show no real people or venue.
- **References, for mood only:** Starlite (the gold-mosaic vault, chandelier, warm low light), Amalfi Llama (black frontage, spaced wordmark, wood fire) and Little Italy (late bars, neon). No names, logos, layouts, menus or photos are copied.

## Page (one scroll, numbered sections)
0. A ribbon ("concept demo, fictional, AI photos, no real bookings"), then the nav: links, the wordmark with gems, a live "Open till 1 am" status and Reserve.
1. **Hero:** a full-bleed vault photo with a slow push-in, the giant headline, a glass "Tonight" card with a gold hairline, and a ticker.
2. **N° 01 The room:** the crystal photo, the headline and story, and the branzino photo.
3. **N° 02 Menu:** four tabs (Dinner, Cocktails, Wine, Dessert), each with three columns, plus a photo, all from `src/data/menu.ts`.
4. **N° 03 After dark:** a huge headline with outlined "dark" and a neon "late", the Nights list from `src/data/events.ts`, and a four-photo grid.
5. **N° 04 Reservations (demo):** a calendar, time slots and a confirmation ticket (see below).
6. **N° 05 Private dining:** "The vault room", a photo band with a validated inquiry form (demo).
7. **N° 06 Brand kit:** colour swatches with roles, logo lockups, three type specimens, components, and three theme cards (Night gold, Emerald velvet, Riviera day). Plus a `/brand` page and a theme switcher that re-skins the demo, to show the personalization service live.
8. **Footer:** sample address and phone marked as fake, and the credits.

## Reservations
**Guest flow:** a native `<dialog>`, which becomes a full-screen sheet on mobile, with four steps: date, time, details, confirmed.
- **Calendar:**
  - a month grid you can use with arrow keys and Page Up/Down
  - closed Mon–Tue and Dec 25
  - each day marked open, few left or full, simulated from a seed per date so it's the same on every visit
  - event nights marked
- **Times:** a radio group. Slots from 10:30 pm are bar seats only. Parties of 7 or more go to private dining.
- **Confirmation:** a reference number, "Add to calendar" (a real .ics file) and "My bookings" (view or cancel).

**Tracking in the demo, with no backend:**
- Bookings are saved in `localStorage` (reference, date, time, party, seating). Nothing leaves the device.
- An unlinked `/host` "Host stand" page mixes seeded sample bookings with your own. It shows covers by time and status changes (booked, seated, no-show, cancelled), with CSV export and a reset button. Everything is labeled as sample data.
- Optional: cookie-free analytics events for "booking started" and "booking finished", with no personal data.

**Long term, for a real restaurant:**
- **Path A, a platform (recommended for most):** OpenTable, Resy, Tock or SevenRooms, through their widget or API. They handle tables, reminders, no-shows and Reserve with Google. The site keeps its design and tags traffic for analytics.
- **Path B, custom and owned by the restaurant:**
  - Astro server routes on Vercel with Postgres (Supabase or Neon)
  - email confirmations (Resend) and SMS reminders (Twilio)
  - a staff login for `/host`
  - deposits for large parties (Stripe)
  - calendar and CSV exports
  - a data-retention policy
- **What to measure:** bookings by day and source, covers per shift, no-show and cancellation rates, and private-dining inquiry conversion.

## Stack and structure
Astro 7 and Tailwind 4, matching `portfolio/`. Static output. Photos go through `astro:assets`, which serves responsive AVIF/WebP. Motion is small vanilla JS and CSS: push-in, reveals, ticker and tab transitions. Everything stops under `prefers-reduced-motion`.

```
malachite/
  src/data/menu.ts, events.ts, site.ts (hours, sample address), themes.ts (brand kit and switcher)
  src/lib/availability.ts (seeded slots), bookings.ts (localStorage, .ics)
  src/components/ Hero, Ticker, Room, Menu, AfterDark, Reserve (dialog + calendar), PrivateDining, BrandKit, Footer
  src/pages/ index.astro, brand.astro, host.astro (noindex)
  src/assets/photos/ (the nine photos)
  README.md (edit the menu, events, hours and themes; deploy to Vercel or Netlify)
```

## Accessibility
- Skip link and landmarks.
- Tablist and calendar grid follow the ARIA patterns.
- The dialog manages focus and closes with Esc.
- Forms have labels and inline errors.
- Tap targets are at least 44px.
- All text meets AA.
- Photos have descriptive alt text.

## Done means
- `npm run build` passes.
- The site is checked in the browser at 1440 and 390 wide: tabs, calendar, booking, host page, inquiry form, theme switcher and reduced motion.
- The README is written.
- Optional last step: link the demo from `portfolio/src/data/industries.ts`.
