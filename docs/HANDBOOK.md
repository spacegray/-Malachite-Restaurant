# Malachite handbook: running, editing and extending the site

A one-page site for **Malachite**, a fictional wood-fired Mediterranean kitchen and cocktail bar in Little Italy, San Diego. Designed and built by Ayla Basha as a portfolio demo for the hospitality niche.

> **This is a concept demo.** Malachite does not exist. The address, phone, email, hours, chef, menu, prices and events are all sample data. The photos are AI-generated and show no real people or venue. No reservation or inquiry is sent anywhere. The site says this in the top ribbon, the footer and the structured data.

Built with Astro 7 and Tailwind 4. The output is fully static, and there is no backend.

## Run it

```bash
export PATH="$HOME/.local/node/bin:$PATH"   # Node 22+ (this machine keeps it here)
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs dist/
npm run preview    # serves dist/ locally
```

## What's on the page

| # | Section | Edit in |
|---|---|---|
| Hero | Full-bleed "vault" photo, headline, a live "Tonight" card (hours, next free table) and a ticker | `src/components/Hero.astro` |
| 01 | The room | `src/components/Room.astro` |
| 02 | The chef (fictional, labeled) | `src/components/Room.astro` |
| 03 | Menu: Dinner / Cocktails / Wine / Dessert tabs | **`src/data/menu.ts`** |
| 04 | After dark: nights list, a lounge photo carousel and photo grid | **`src/data/events.ts`**; carousel photos in the `lounge` list in `src/components/AfterDark.astro` |
| 05 | Reservations: calendar, times, details, confirmation (demo) | `src/lib/availability.ts`, `src/lib/booking-widget.ts` |
| 06 | Private dining inquiry (validated, demo) | `src/components/PrivateDining.astro` |
| 07 | Visit: hours, live open/closed status, sample address, illustrated map | **`src/data/site.ts`** |
| 08 | Brand kit: colour, type, logo, components, three themes | **`src/data/themes.ts`** |

Two more pages:
- `/brand`: the full brand kit, with contrast checks calculated at build time, voice and photography direction.
- `/host`: the "host stand" tracking demo (see below). It isn't linked in the nav, it's marked `noindex`, and it's left out of the sitemap.

## Edit the menu

Everything in the menu tabs comes from `src/data/menu.ts`: tabs, then sections, then items.

```ts
{
  name: 'Whole branzino',
  description: 'Fennel, citrus, green olive',
  price: 38,             // a number, 'MP' (market price), or [glass, bottle] for wine: [16, 64]
  tags: ['GF'],          // 'V' | 'VG' | 'GF' | '0%'
}
```

- **Change a dish:** edit its line. **Add one:** copy an item into the same `items` array. **Remove one:** delete it.
- **New section in a tab:** add `{ title: 'Raw bar', items: [...] }` to that tab's `sections`. Three sections fit the desktop layout best. Add `late: true` to give a section the ember "late night" style.
- **New tab:** add an object to `menu` with an `id`, `label`, `headline: ['Bold words', 'italic.']`, `photo` (one of the four keys listed in the type) and `sections`.
- Run `npm run dev` and the page updates as you save.

### Menu slideshows and the dish spotlight

The Dinner and Cocktails tabs show a slideshow instead of one photo, with one photo per column. In `menu.ts`, `photos: [...]` lists the slides in column order, and each slide is captioned with its column's title. Wine and Dessert have one photo each.

- The slides crossfade every 5 seconds. They pause while the pointer is on the photo, when the pause button is pressed, or for visitors who prefer reduced motion.
- A dish or drink with a `spot` key is linked to its photo. Hovering, focusing or tapping one switches to that photo, dims it and fades the item back in, with a gold name-and-price label. Tapping again or pressing Esc clears it. Columns with linked items show a short "Hover or tap" hint automatically.
- `src/data/spotlight.ts` lists each linked photo's pixel size and each item's hand-traced SVG shapes in that photo's coordinates (`oval()` is a shortcut for plates). If you swap a photo, retrace its items.
- **Every photo appears in one place only.** When you add a section photo, use a new image rather than one shown elsewhere on the page.
- A photo wider than its frame (marked `wide`) slides sideways to the highlighted drink: `pan: 0` for the left edge, `0.5` for the centre, `1` for the right.
- On phones, the slideshow sits above the list and stays in view while you scroll the drinks.

### After dark lounge carousel

The large lounge photo rotates through three photos (the lounge, bottle service, the DJ), crossfading every 6.5 seconds with a slow push-in. It pauses on hover or keyboard focus and while off screen, and stays on the first photo for visitors who have turned on reduced motion. Visitors can use the gold bars, the arrows, the arrow keys or a swipe. To change the photos or captions, edit the `lounge` list at the top of `src/components/AfterDark.astro`; `pos` sets which part of each photo stays in frame.

## Edit hours, contact details and events

- **Hours** are in `src/data/site.ts` → `hours`. There's one entry per weekday (Sunday first). Times are minutes after midnight, so `h(17)` is 5 pm and `h(25)` is 1 am the next morning. `null` means closed. The same data drives:
  - the hours table
  - the live "Open till 1 am" status (in the restaurant's time zone)
  - the reservation time slots
  - the `openingHoursSpecification` in the JSON-LD
- **Closed dates** (holidays): `closedDates` in the same file.
- **Address, phone, email:** `site` in the same file. They're clearly fake now (a `555` number and `example.com`). For a real client, put the real details here and remove the "sample" wording in `Visit.astro`, `Footer.astro` and `Base.astro`.
- **Events:** `src/data/events.ts`. Give an event a `date` (YYYY-MM-DD) and its "Reserve" button opens the calendar on that night, which is then marked ✦. `soldOut: true` shows the night as full.

## Themes and the brand kit

`src/data/themes.ts` defines three themes as CSS custom properties:

- **Night gold:** the design as shipped.
- **Emerald velvet:** the first mockup direction.
- **Riviera day:** a light brunch look.

The switcher in the footer and the brand kit re-skins the whole site and remembers the choice in `localStorage`. To add a theme, add an entry with the same `vars` keys and check its contrast on `/brand`. The table there is calculated from the real colour values at build time.

## Reservations: what the demo does, and the long-term plan

**In the demo (no backend):**
1. **Availability:** `availability.ts` builds dinner slots from the opening hours, and late bar slots on Friday and Saturday. A seeded random number per date and time marks some slots as "booked", so the same date looks the same on every visit and device. Peak times, the counter and event nights fill up faster.
2. **Booking:** a native `<dialog>` (full-screen on phones) and an inline version in section 05. They share one component, `BookingWidget.astro`, with four steps: date, time, details, confirmed.
   - The calendar works with the keyboard: arrows move by day or week, Page Up/Down change the month, Home/End jump to the start or end of the week.
   - Parties of 7 or more are sent to private dining.
3. **Storage:** confirmed bookings go to `localStorage` under the key `malachite.bookings.v1` (reference, date, time, party, seating, name and occasion). **The email is checked for format but never stored.**
4. **Guest tools:** "Add to calendar" downloads a real `.ics` file, and "My bookings" lists bookings with a cancel button.
5. **Host view, `/host`:** seeded sample bookings plus yours, with covers by time, status changes (booked, seated, no-show, cancelled), CSV export and "Reset demo".

**For a real restaurant:**
- **Path A, a booking platform (recommended for most):** connect OpenTable, Resy, Tock or SevenRooms through their widget or API, and keep this site's design around it. The platform handles tables, reminders, no-shows and Reserve with Google. Tag the outbound links with UTM parameters so bookings by source show up in analytics.
- **Path B, custom and owned by the restaurant:**
  - Astro server routes on Vercel with Postgres (Supabase or Neon), using tables, shifts, reservations and guests
  - confirmation emails (Resend) and SMS reminders (Twilio)
  - a staff login protecting `/host`
  - Stripe deposits for large parties
  - calendar and CSV exports
  - a written data-retention policy

  Choose this path when the client wants to own their guest data or avoid per-cover fees.
- **What to measure either way:** bookings by day and source, covers per shift, no-show and cancellation rates, and private-dining inquiry-to-event conversion.

## Deploy

The site is static, so any static host works.

1. In `astro.config.mjs`, set `site` to the final URL. It's used for canonical links, Open Graph tags, the sitemap and the JSON-LD. Also update the `Sitemap:` line in `public/robots.txt`.
2. **Vercel:** import the folder or repo. The framework preset is Astro, the build command is `npm run build` and the output is `dist`. Or use the CLI:

   ```bash
   npx vercel        # preview
   npx vercel --prod
   ```

3. **Netlify:** the build command is `npm run build` and the publish directory is `dist`. Or use the CLI:

   ```bash
   npx netlify deploy --prod --dir=dist
   ```

4. **Any other host:** upload the contents of `dist/`.

## Screen sizes

- **Phones held upright** get a tall photo of the vault room (`vault-room-tall.jpg`) with the text on its dark lower part, and today's status as one line. The Tonight card is hidden. Phones turned sideways get the same treatment with a smaller headline.
- **Tablets** show the Tonight card above the headline.
- **Laptops (1024 px and up)** put the headline on the left and the Tonight card beside it at the bottom right. The top-bar status and Brand kit link appear from 1280 px, so the bar never wraps.
- **Very wide screens:** `--gutter` in `global.css` grows so text, menus and grids stay in a centred 1440 px column, while photos and backgrounds still run edge to edge.
- Checked at 320, 390, 768, 1024, 1280, 1440, 1920 and 2560 px wide and on a phone in landscape (844 × 390).

## Accessibility and performance

- There's a skip link, and the page uses landmarks with one `h1`. The menu tabs follow the ARIA tablist pattern, and the calendar is a keyboard grid. The dialog uses native `<dialog>` focus handling, closes with Esc, and returns focus to the button that opened it.
- Forms have visible labels, inline errors (`aria-invalid` plus `aria-describedby`) and polite live announcements.
- Tap targets are at least 44px, and phones get a sticky Reserve/Menu bar.
- Colour contrast is AA or better in every theme. See the `/brand` table.
- `prefers-reduced-motion` turns off the hero push-in, sparks, ticker, reveals, neon flicker and hover zooms.
- Photos go through `astro:assets`, which serves responsive AVIF and WebP. The hero loads eagerly with `fetchpriority="high"`, and everything else is lazy-loaded.
- The home page has `Restaurant` JSON-LD with the sample address, hours, cuisine and price range. Its name and description say it's a concept demo.

## Files

```
src/data/        menu.ts · events.ts · site.ts (hours, contact) · themes.ts (brand kit, themes, contrast)
src/lib/         availability.ts (seeded slots) · bookings.ts (localStorage, .ics, sample host data)
                 booking-widget.ts (calendar + flow) · ui.ts (reveal, live status)
src/components/  Hero · Room (room + chef) · Menu · AfterDark · ReserveSection · BookingWidget · ReserveDialog
                 PrivateDining · Visit · BrandKit · ThemeSwitcher · Nav · Footer
src/pages/       index.astro · brand.astro · host.astro
src/assets/photos/   AI-generated photos, each used once (see credits)
design/          approved mockups (v1 emerald, v2, v3) and the build plan; not part of the site
```

## Credits

- **Design and build:** Ayla Basha.
- **Photography:** AI-generated for this concept with FLUX.2 Pro through Cloudinary's image generation. The photos show no real people or venue.
- **Mood references:** the mood was informed by San Diego dining rooms, but no names, logos, layouts, menus or photos were used.
- **Fonts:** Archivo, Fraunces, Space Grotesk and JetBrains Mono, all from Google Fonts.
