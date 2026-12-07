<div align="center">

# Malachite

**Restaurant and cocktail lounge website · design, brand and front end**

[Live site](https://malachite-demo-sigma.vercel.app) · [Brand kit](https://malachite-demo-sigma.vercel.app/brand/) · [Host stand](https://malachite-demo-sigma.vercel.app/host/) · [Developer handbook](docs/HANDBOOK.md)

![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)
![WCAG AA](https://img.shields.io/badge/Contrast-WCAG_AA-1E7A5E)

</div>

![Malachite home page: a gold-tiled vaulted dining room with a fireplace, the headline "Dinner by firelight. Drinks till late." and a Tonight card with kitchen hours, bar hours and the next free table](docs/screenshots/hero-desktop.jpg)

## Overview

Malachite is a responsive, intuitive website for a wood-fired kitchen and late-night cocktail lounge, designed with real guests' needs in mind. Within a few seconds, a visitor can see whether the restaurant is open, find the next free table, look at the food before ordering, and book. Behind the scenes, the owner gets a host stand, a brand system and content they can update in plain data files.

I designed and built it end to end: concept, brand identity, art direction, copy, UI design and front-end engineering. It's a portfolio project that shows the kind of site I build for restaurants, bars and local businesses.

**Highlights**

- An interactive menu where each dish lights up in its photo when you hover or tap it
- A four-step reservation flow with live availability, calendar export and booking management
- Live open and closed status calculated from the opening hours in the restaurant's time zone
- A host stand view with covers by time, guest status and CSV export
- Three switchable themes driven by design tokens, documented in a built-in brand kit
- Layout tested from 320 px phones to 2560 px displays, with full keyboard and screen reader support

## Contents

- [Features](#features)
- [Design direction](#design-direction)
- [Built with](#built-with)
- [Technical highlights](#technical-highlights)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Accessibility and performance](#accessibility-and-performance)
- [Taking it to production](#taking-it-to-production)

## Features

### For guests

**Answers "are you open?" first.** The hero pairs the headline with a live Tonight card: kitchen hours, bar hours and the next available table. On phones held upright, the hero switches to a dedicated portrait photo and the card becomes a single status line, so the headline keeps the screen.

<p>
  <img src="docs/screenshots/hero-phone.jpg" alt="The home page on a phone: a tall photo of the gold vault and chandelier, the headline, and an Opens 5 pm today status line" width="280">
  &nbsp;
  <img src="docs/screenshots/menu-phone.jpg" alt="The menu on a phone, with the Pizza bianca highlighted in the photo above the dish list" width="280">
</p>

**A menu that shows the food.** Four tabs (Dinner, Cocktails, Wine, Dessert). Dinner and Cocktails each have a photo carousel with one photo per menu column. Hover, focus or tap any of the 20 linked dishes and drinks, and the carousel jumps to the right photo, dims the scene and brings that plate or glass forward with a name and price tag. Each highlight is traced to the shape of the dish, not drawn as a box.

![Dinner tab with Charred octopus highlighted: the octopus plate glows in the photo under a gold label reading Charred octopus, 24](docs/screenshots/menu-dinner-spotlight.jpg)

![Cocktails tab with Dirty olive martini highlighted: only the martini stays lit in a photo of four cocktails in front of glowing quartz](docs/screenshots/menu-cocktails-spotlight.jpg)

**Booking in four steps.** Date, time, details, confirmed. The flow opens as a full-screen sheet on phones and sits inline on desktop. Availability follows the opening hours, busy times fill first, and parties of seven or more are guided to private dining. Guests can add the booking to their calendar (an `.ics` file in the restaurant's time zone), view it later and cancel it.

![Reservation section: a month calendar, a grid of dining and counter times, and a guest details form](docs/screenshots/reserve-desktop.jpg)

**Copy that sells the evening.** Each section is written around what a guest does and feels at the table, from "Settle in. The night is yours." to an After dark section with weekly nights, a lounge carousel and a Reserve button on each event that opens the calendar on that date.

![The Room section: a woman twirling spaghetti at a banquette under a gold mosaic arch, next to the heading Settle in, The night is yours](docs/screenshots/room-desktop.jpg)

![After dark: a carousel showing a server bringing a sparkler-topped bottle to an emerald velvet booth, beside photos of champagne flutes, crystal tumblers and the bar](docs/screenshots/after-dark-desktop.jpg)

**Everything else a guest looks for.** A private dining inquiry form with inline validation, hours with a live open or closed status, the address and an illustrated map, plus a sticky Reserve and Menu bar on phones.

### For the owner

**Content in one place.** The menu, hours, events, contact details and themes each live in a typed data file. Change a price or add a holiday closure and every part of the site that uses it updates: the menu, the status line, the booking slots and the search engine data.

**A host stand.** `/host` shows the night's bookings with covers by time, lets staff mark guests seated or no-show, and exports the list as CSV.

![Host stand: covers, reservations and no-show counts, a covers-by-time bar chart and the reservation list with status controls](docs/screenshots/host-desktop.jpg)

**A brand kit, not just a website.** `/brand` documents the palette, type, logo, components, voice and photography rules, with contrast ratios calculated from the live colour values. A theme switcher re-skins the entire site in one click.

![Brand kit: colour swatches, type specimens and button components](docs/screenshots/brand-desktop.jpg)

## Design direction

**Dinner by firelight, then a lounge that runs late.** The interface should feel like the room at 9 pm: warm, low-lit and a little glamorous, with the clarity of a good host.

| Swatch | Hex | Role |
|---|---|---|
| Night | `#0A0907` | Background |
| Charcoal | `#14110D` | Panels |
| Gold | `#C9A55B` | Accents and buttons, rendered as a metallic gradient |
| Cream | `#F4EEE3` | Text |
| Ember | `#E2622B` | Late-night details |
| Flame | `#F39A3D` | Live status |
| Malachite | `#1E7A5E` | Logo gem and foliage |

| Typeface | Use |
|---|---|
| Archivo Expanded, ExtraBold caps | Headlines that state the fact |
| Fraunces Light Italic, gold | The softer phrase that follows ("Dinner by firelight. *Drinks till late.*") |
| Space Grotesk | Body copy and the booking interface |
| JetBrains Mono, tracked caps | Labels, captions and section numbers |

- **Photography:** candle and fire as the key light, gold reflections, deep blacks. Close, candid framing on hands, glasses and food. Palms and olive leaves cool the warmth. Each photo is used in exactly one place.
- **Voice:** show the evening, not the decor. Plain about the practical: hours, prices and policies are stated as facts.
- **Motion:** slow and purposeful. A gentle push-in on photos, crossfades instead of slides, sections that rise into view. All of it turns off when a visitor's device asks for reduced motion.
- **Themes:** *Night gold* (shipped), *Emerald velvet* (serif-led, velvet green and oxblood) and *Riviera day* (light, for brunch), all built on the same tokens.

Every major feature started as a static mockup that was reviewed before any code was written. The approved mockups are in [`design/`](design).

## Built with

| Area | Technology |
|---|---|
| Framework | Astro 7, static output |
| Styling | Tailwind CSS 4, CSS custom properties for theming |
| Language | TypeScript |
| Images | `astro:assets` with responsive AVIF and WebP |
| Imagery | Generated with FLUX.2 Pro through Cloudinary and art-directed to a written brief |
| Graphics | Inline SVG for the menu masks, map and logo |
| Browser storage | `localStorage` for bookings, guest status and theme |
| SEO | Canonical and Open Graph tags, sitemap, `Restaurant` JSON-LD |
| Hosting | Vercel |

No UI framework or client-side runtime: every interaction is a small TypeScript module that Astro bundles per component.

## Technical highlights

- **Single source of truth for hours.** `src/data/site.ts` drives the hours table, the live status, the reservation slots and the JSON-LD, all calculated in the restaurant's time zone with `Intl.DateTimeFormat`.
- **Shape-accurate dish highlights.** Each dish is a set of SVG paths traced in its photo's pixel coordinates (`src/data/spotlight.ts`) and used as a `clipPath` over a dimmed copy of the photo. `preserveAspectRatio="xMidYMid slice"` keeps the mask aligned with `object-fit: cover` at any frame size, and photos wider than their frame pan to the selected drink using container query units.
- **Art-directed hero.** A hand-built `<picture>` uses `getImage` to serve a separate portrait photo to upright phones, at several widths and formats, with `fetchpriority="high"`.
- **Deterministic availability.** A seeded random number per date and time (`src/lib/availability.ts`) gives every visitor the same booked slots with no server.
- **A carousel timed by CSS.** In the After dark carousel, the active progress bar's animation is the timer, so pausing on hover, focus, off-screen or reduced motion is a single `animation-play-state` change.
- **Contrast checked at build time.** The brand kit computes WCAG contrast ratios from the theme tokens, so the documentation can't drift from the real colours.

## Getting started

Requires Node 24.

```bash
npm install
npm run dev
```

The site runs at http://localhost:4321.

| Script | What it does |
|---|---|
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Serve the production build locally |

The [developer handbook](docs/HANDBOOK.md) covers editing the menu, hours and events, adding a theme and deploying to any static host.

## Project structure

```text
malachite/
  src/
    data/          menu, dish highlight shapes, events, hours and contact, themes
    lib/           availability, bookings and calendar export, booking flow, UI helpers
    components/    Hero, Room, Menu, AfterDark, Reserve, PrivateDining, Visit, BrandKit, Nav, Footer
    layouts/       base layout with meta tags and structured data
    pages/         index (the site), brand (brand kit), host (host stand)
    assets/photos/ source photos, optimised at build time
  design/          approved mockups
  docs/            developer handbook and README screenshots
  public/          favicon, Open Graph image, robots.txt
```

## Accessibility and performance

- Skip link, landmarks and a single `h1`. Menu tabs follow the ARIA tablist pattern, and the booking calendar is a keyboard grid (arrows, Page Up and Down, Home and End).
- The booking dialog uses the native `<dialog>` element, closes with Esc and returns focus to the button that opened it.
- Forms have visible labels, inline errors linked with `aria-describedby`, and polite live announcements.
- Tap targets are at least 44 px. Text and controls meet WCAG AA contrast in all three themes.
- All motion respects `prefers-reduced-motion`.
- Only the hero image loads eagerly. Everything else is lazy-loaded and served as responsive AVIF or WebP.
- Tested at 320, 390, 768, 1024, 1280, 1440, 1920 and 2560 px wide, and on a phone in landscape.

## Taking it to production

The reservation flow and host stand are fully interactive and store data in the browser, so the guest and staff experience can be reviewed without a backend. For a live restaurant there are two paths:

1. **Booking platform:** connect OpenTable, Resy, Tock or SevenRooms through their widget or API and keep this design around it. The platform handles tables, reminders, no-shows and Reserve with Google.
2. **Owned system:** Astro server routes with Postgres, email confirmations, SMS reminders, a staff login for the host stand and deposits for large parties. A good fit when the restaurant wants to own its guest data or avoid per-cover fees.

Either way, the numbers worth tracking are bookings by day and source, covers per shift, no-show and cancellation rates, and private dining inquiries.

<div align="center">

Designed and built by **Ayla Basha**. Available for restaurant, hospitality and local business websites.

<sub>© 2026 Ayla Basha. All rights reserved. The code and design are shared for portfolio review and are not licensed for reuse.</sub>

</div>
