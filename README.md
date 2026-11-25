# Malachite

**A restaurant website that does the work of a host stand, a menu board and a brand book.**
Concept, art direction, copy, design and front end by **Ayla Basha**.

**[View the live site →](https://malachite-demo-sigma.vercel.app)** · [Brand kit](https://malachite-demo-sigma.vercel.app/brand/) · [Handbook for developers](docs/HANDBOOK.md)

![Malachite home page: a gold-tiled vaulted dining room with a fireplace, the headline "Dinner by firelight. Drinks till late." and a Tonight card showing kitchen hours, bar hours and the next free table](docs/screenshots/hero-desktop.jpg)

> **Malachite is a fictional restaurant.** I created it to show what I design and build for hospitality and local businesses. The address, phone number, menu, prices, chef and events are sample content, the photos are AI-generated placeholders, and no booking or inquiry is sent anywhere. The site says so on every page.

## Contents

- [The brief](#the-brief)
- [What this could do for your business](#what-this-could-do-for-your-business)
- [Feature tour](#feature-tour)
- [Style direction](#style-direction)
- [How it was made](#how-it-was-made)
- [What this project shows](#what-this-project-shows)
- [For developers](#for-developers)
- [Accessibility and performance](#accessibility-and-performance)
- [Credits and honesty notes](#credits-and-honesty-notes)

## The brief

Malachite is a wood-fired kitchen and late-night cocktail lounge in Little Italy, San Diego. Dinner comes off one oak fire, and after ten the room turns into a lounge with vinyl, bottle service and a crystal bar.

Most restaurant sites are a PDF menu, a hero photo and a booking button that sends guests somewhere else. I wanted to show the opposite: a site that sells the evening, answers the questions guests actually have (are you open, is there a table, what does that dish look like), and gives the owner something they can update without calling a developer.

## What this could do for your business

If you run a restaurant, bar, café, salon, studio or shop, these are the parts of Malachite I can build for you, in your style and with your content.

| Your guests want to know | What the site does |
|---|---|
| Are you open right now? | Shows a live "Open till 1 am" status from your real hours, in your time zone, and handles holidays and late nights. |
| Can I get a table tonight? | Shows the next free slot on the home page and opens a booking flow in one tap. It can connect to OpenTable, Resy, Tock or SevenRooms, or to a booking system you own. |
| What does that dish look like? | Hover or tap a dish and it lights up in the photo with its name and price. Your menu photos start selling the food. |
| What's on this week? | An events list where each night has its own Reserve button that opens the calendar on that date. |
| Can I book the room for a party? | A private dining inquiry form that checks itself before it's sent and sends large parties there automatically. |
| How do I find you? | Hours, map, address and contact details, plus structured data so Google can show your hours and location in search. |

**What you get as the owner**

- **Content you can edit in one place.** The menu, hours, events and contact details each live in one plain file, so a price change is a one-line edit and the whole site updates.
- **A site that works on every phone.** Most guests will find you on a phone, often standing outside. The layout was checked on screens from a small phone (320 px) to a large desktop monitor (2560 px), with a sticky Reserve and Menu bar on phones.
- **A brand kit, not just a website.** Colours, type, logo, voice and photography rules on one page, ready for your menus, signage and social posts.
- **Fast and cheap to host.** The site is built ahead of time as plain files, with no server to run or patch, so it loads quickly and costs very little to keep online.
- **A plan for real bookings.** The demo stores bookings in the browser, and the handbook lays out two production paths: plug into the booking platform you already use, or own your guest data with a custom system.

The same building blocks fit other local businesses: the menu becomes a service and price list, reservations become appointments, and the events list becomes classes, tastings or trunk shows.

## Feature tour

### 1. A hero that answers "are you open?"

The first screen pairs the headline with a live **Tonight** card: kitchen hours, bar hours and the next free table, all calculated from the opening hours. On phones held upright the hero switches to a separate tall photo and the card becomes a single status line, so the headline and photo keep the whole screen.

<p>
  <img src="docs/screenshots/hero-phone.jpg" alt="The Malachite home page on a phone: a tall photo of the gold vault and chandelier, the headline Dinner by firelight, Drinks till late, and an Opens 5 pm today status line" width="300">
</p>

### 2. Copy that sells the evening, not the decor

Each section is written around what a guest does and feels, not a list of materials. The Room section reads "Settle in. The night is yours." and talks about a second round that arrives just as you were about to ask.

![The Room section: a photo of a woman twirling spaghetti at a banquette under a gold mosaic arch, beside the heading Settle in, The night is yours, and three short details](docs/screenshots/room-desktop.jpg)

### 3. A menu where the dishes light up in the photo

The menu has four tabs: Dinner, Cocktails, Wine and Dessert. Dinner and Cocktails each have a slideshow with one photo per column. Hover, focus or tap a dish and the photo switches to the right shot, dims everything else, and brings that plate back into the light with a gold name-and-price tag. All 20 dishes and drinks are traced by hand, so the highlight follows the shape of the plate or glass, not a rectangle.

![The Dinner tab with Charred octopus highlighted: the octopus plate glows in the photo with a gold label reading Charred octopus, 24](docs/screenshots/menu-dinner-spotlight.jpg)

![The Cocktails tab with Dirty olive martini highlighted: only the martini stays lit in a photo of four cocktails in front of glowing quartz](docs/screenshots/menu-cocktails-spotlight.jpg)

On phones the photo sits above the list and stays in view while you scroll, and a tap does what a hover does.

<p>
  <img src="docs/screenshots/menu-phone.jpg" alt="The menu on a phone, with the Pizza bianca highlighted in the photo above the dish list" width="300">
</p>

### 4. After dark: a lounge with a pulse

A bold "After dark" section switches the tone for the late crowd. It has an events list with sample dates, a photo grid, and a lounge carousel that moves between friends in a booth, bottle service with a sparkler, and a DJ cueing a record. The carousel pauses when you hover or tab to it, stops while it's off screen, and stays still for visitors who prefer less motion.

![The After dark section: a carousel showing a server bringing a sparkler-topped bottle to an emerald velvet booth, next to photos of champagne flutes, crystal tumblers and the backlit bar](docs/screenshots/after-dark-desktop.jpg)

### 5. A booking flow that feels like a real one

The reservation flow has four steps: date, time, details, confirmed. It opens as a full-screen sheet on phones and sits inline on desktop. Availability follows the opening hours, busy times fill up first, and every visitor sees the same slots for the same night. After confirming, guests can add the booking to their calendar with a real `.ics` file, or cancel it from "My bookings". The calendar works fully from the keyboard.

![The reservation section: a November calendar, a grid of dinner and counter times, and a guest details form with a Confirm button](docs/screenshots/reserve-desktop.jpg)

A hidden **host stand** page (`/host`) shows the restaurant's side: covers by time, status changes (seated, no-show, cancelled) and a CSV export.

### 6. Private dining, Visit, and a brand kit you can switch

- **Private dining:** an inquiry form for the vault room that checks each field as you go.
- **Visit:** hours, a live open or closed status, the sample address and an illustrated map.
- **Brand kit:** colours, type, logo, components, voice and photography direction, with contrast ratios worked out from the real colour values. Three themes re-skin the whole site with one click.

![The brand kit page: colour swatches for Night, Charcoal, Gold, Cream, Ember, Flame and Malachite, type specimens and button components](docs/screenshots/brand-desktop.jpg)

## Style direction

**The idea:** dinner by firelight, then a lounge that runs late. The site should feel like the room at 9 pm: warm, low-lit and a little glamorous, with the clarity of a good host.

### Palette: Night gold

| Swatch | Hex | Used for |
|---|---|---|
| Night | `#0A0907` | Background |
| Charcoal | `#14110D` | Panels |
| Gold | `#C9A55B` | Accents and buttons, drawn as a metallic gradient |
| Cream | `#F4EEE3` | Text |
| Ember | `#E2622B` | Late-night details |
| Flame | `#F39A3D` | Live status |
| Malachite | `#1E7A5E` | The gem in the logo, leaves |

Two other directions use the same structure, to show how one brand can flex. **Emerald velvet** is candlelit and classic, with serif headlines, velvet green and oxblood. **Riviera day** is a light, airy look for brunch.

### Type

- **Archivo Expanded, ExtraBold, all caps:** headlines that say plainly what something is.
- **Fraunces Light Italic in gold:** a short, softer phrase after the headline ("Dinner by firelight. *Drinks till late.*").
- **Space Grotesk:** body copy and the booking interface.
- **JetBrains Mono, tracked caps:** small labels, captions and section numbers (N° 01, N° 02).

### Photography

- Low, warm light, with candle and fire as the main light source, gold reflections and deep blacks.
- Close and candid: hands, glasses and food in focus, with faces often soft or turned away.
- Green against gold: palms and olive leaves cool the warmth.
- Every photo appears in exactly one place on the site. For a real client, a half-day shoot replaces the AI-generated placeholders.

### Voice

- **Show the evening, not the decor.** "Pull up a stool after dinner. The light softens and the pours get more interesting."
- **Plain first, then one soft phrase.** Bold caps for the fact, italic gold for the feeling.
- **Plain about the practical.** Hours, prices and policies are stated as facts, without flourish.

### Motion

Motion is slow and purposeful: a gentle push-in on photos, crossfades instead of slides, sections that rise into view, and a flicker on the neon "lounge" sign. Everything is switched off for visitors who ask their device for reduced motion.

## How it was made

1. **Research.** I read the sites of well-reviewed restaurants and lounges for structure, tone and what guests look for first, then gathered mood references. No names, logos, layouts or photos from real venues were used.
2. **Mockups first.** Three full-page directions (emerald velvet, then two rounds of night gold) were designed and approved as static mockups before any code. Each later feature, such as the dish spotlight, the cocktail columns, the phone hero and the lounge carousel, also started as a mockup.
3. **Build.** The site was built as a static Astro site with content in plain data files, so the design and the content can change independently.
4. **Copy review.** A brand review pass rewrote vague, decor-led headlines into lines a restaurant would actually want on its site.
5. **Art direction.** Photos were generated and edited against a written brief: matching light, palette and props across every shot, and no real people, venues or brand labels. Shots that missed the brief, such as one with a recognisable champagne label, were thrown out and redone.
6. **Testing.** Layout checks at eight screen widths plus a phone turned sideways, keyboard-only use of the menu and booking flow, and colour-contrast checks in every theme.

## What this project shows

For hiring managers and recruiters, here is what went into it:

- **Product thinking:** starting from what a guest needs at each moment (open now, a table tonight, what the food looks like) and what an owner needs to keep it current.
- **Visual and brand design:** a full identity with palette, type system, logo, voice and photography direction, plus two alternate themes built on the same tokens.
- **Front-end engineering:** a component-based static site, an interactive menu with SVG masks, a multi-step booking flow, a responsive art-directed hero and a carousel built for accessibility.
- **Accessibility:** keyboard support throughout, ARIA patterns for tabs, dialogs and carousels, visible focus, live announcements and reduced-motion support.
- **Copywriting:** every headline, menu description and microcopy line was written for this brand.
- **Responsible AI use:** generated imagery directed to a brief, labelled as AI on the site, and kept clear of real people and brands.

## For developers

**Stack:** Astro 7, Tailwind CSS 4, TypeScript and `astro:assets` for images. Static output, no backend, deployed on Vercel.

**Highlights worth a look**

- **Content as data.** `src/data/` holds the menu, events, hours, contact details and themes. Components only render it. The opening hours drive the hours table, the live status, the booking slots and the JSON-LD from one source.
- **The dish spotlight** (`src/components/Menu.astro`, `src/data/spotlight.ts`). Each dish is a set of SVG paths traced in its photo's own pixel coordinates and used as a `clipPath` over a dimmed copy of the photo. `preserveAspectRatio="xMidYMid slice"` keeps the mask aligned with `object-fit: cover` at any frame size. Photos wider than their frame pan to the highlighted drink using container query units.
- **Art-directed hero** (`src/components/Hero.astro`). A hand-built `<picture>` uses `getImage` to serve a separate tall photo to upright phones, in AVIF and WebP at several widths, loaded eagerly with `fetchpriority="high"`.
- **Seeded availability** (`src/lib/availability.ts`). A seeded random number per date and time means every visitor sees the same booked slots without a server.
- **A carousel timed by CSS** (`src/components/AfterDark.astro`). The active progress bar's CSS animation is the timer, so pausing on hover, focus, off-screen or reduced motion is a single `animation-play-state` change.
- **Build-time contrast checks.** The brand kit works out WCAG contrast ratios from the theme tokens when the site is built, so the table can't drift from the real colours.
- **Theming with custom properties.** Each theme is a set of CSS variables on `<html data-theme>`, and the choice is saved in `localStorage`.

**Run it locally** (Node 24)

```bash
npm install
npm run dev
```

Then open http://localhost:4321. `npm run build` writes the static site to `dist/`.

**Project structure**

```
src/data/          menu, spotlight shapes, events, hours and contact, themes
src/lib/           availability, bookings (.ics, local storage), booking widget, UI helpers
src/components/    Hero, Room, Menu, AfterDark, reservations, PrivateDining, Visit, BrandKit, Nav, Footer
src/pages/         index (the site), brand (full brand kit), host (host stand demo)
src/assets/photos/ AI-generated photos, each used once
design/            approved mockups and the original build plan
docs/              this project's handbook and the README screenshots
```

The [handbook](docs/HANDBOOK.md) covers editing the menu, hours and events, adding a theme, deploying to any static host, and the two production paths for real reservations.

## Accessibility and performance

- Skip link, landmarks and a single `h1`. The menu tabs follow the ARIA tablist pattern and the booking calendar is a keyboard grid.
- The booking dialog uses the native `<dialog>` element, closes with Esc, and returns focus to the button that opened it.
- Forms have visible labels, inline errors and polite screen reader announcements.
- Tap targets are at least 44 px. Text and controls meet WCAG AA contrast in all three themes.
- All motion respects `prefers-reduced-motion`.
- Images are served as responsive AVIF and WebP. Only the hero loads eagerly, and everything else is lazy-loaded.
- `Restaurant` structured data covers the sample address, hours, cuisine and price range, and states that it's a concept demo.

## Credits and honesty notes

- **Concept, design, copy and build:** Ayla Basha.
- **Photography:** AI-generated for this concept with FLUX.2 Pro through Cloudinary, and art-directed to the brief above. No real people, venues or brand labels are shown.
- **Fonts:** Archivo, Fraunces, Space Grotesk and JetBrains Mono, from Google Fonts.
- **Everything about Malachite is fictional,** including the chef, the menu, the prices and the events. Nothing on the site takes real bookings or payments.

Want something like this for your business, or to talk about a role? Ayla Basha designs and builds websites for restaurants, bars and local businesses.
