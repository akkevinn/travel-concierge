# Travel Concierge 🛕

Interactive visual planners for our trips: **Bangkok & Chiang Rai** (14–21 November 2026)
and **Taiwan Escape** (19–28 February 2027).
Static site, zero build step, works offline except for the map tiles, fonts & images.

## Run it

```bash
./run.sh          # serves on http://localhost:8099 and opens your browser
./run.sh 3000     # custom port
```

Or just open `index.html` directly in a browser.

## What's inside

- **Dashboard ("My Journeys")**: a trip selector landing page with cover-image
  cards, one per trip in `js/trips.js`. A card opens its trip at `?trip=<slug>#trip`
  (no `?trip` means Bangkok, so old links still work). Back button returns to the
  dashboard (hash-routed).
- **Hero**: cover image behind the title, live countdown to departure, trip stats.
- **Day-by-day itinerary** (8 tabs): each day has its own hero image and a stop
  timeline. Every stop shows an **estimated time**, a description, a concierge tip,
  a *Show on map* button and an **Explore → Instagram** hashtag link. Blocks mark
  themselves done or happening now from the device clock.
- **Interactive Leaflet map** with a **Map / Satellite toggle** (free, keyless:
  Esri streets + Esri imagery), color-coded pins by category, per-day route lines,
  category filters, "view whole trip", and Google Maps deep-links in each popup.
- **Don't-miss eats** guide and a **Concierge Notes** panel (weather, temple dress
  code, transport, the Chiang Rai flight hop, money, connectivity, timing).
- **Packing checklist** with progress bar, persisted in `localStorage` (hidden for a
  trip with an empty `PACKING`, like Taiwan for now).

## Structure

```
index.html        markup + CDN links (Leaflet, Google Fonts)
css/styles.css    dark "concierge" theme (gold + jade)
js/data.js        categories + the Bangkok trip
js/data-taiwan.js the Taiwan trip, mirrored from workspace/itinerary-taiwan
js/trips.js       the trip registry (dashboard order, default trip)
js/app.js         rendering, dashboard/routing, map, interactivity, persistence
img/              Bangkok day1–day8, Taiwan tw-day1–tw-day10, trip covers
vercel.json       static deploy config (no build step)
run.sh            local dev server
```

## Editing the trip

Everything lives in `js/data.js`:
- `TRIP`: trip meta + cover image.
- `OTHER_TRIPS`: extra dashboard cards (e.g. the Taiwan placeholder).
- `DAYS[]`: ordered days, each with an ordered `plan`
  (`name, cat, time, lat, lng, desc, tip`) and a per-day hero at `img/dayN.png`.
- `CATS`: category colors + emoji markers.
- `FOOD_HIGHLIGHTS`, `TIPS`, `PACKING`: the supporting sections.

Stops flagged `approx: true` render with a dashed pin and a "confirm before you go"
note, used for a few spots whose exact coordinates weren't certain.
