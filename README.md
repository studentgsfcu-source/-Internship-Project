# My Story Abroad (MSA) — Events & Webinars Prototype

A standalone, dependency-free, responsive frontend prototype for the **Events & Webinars** page of **My Story Abroad (MSA)** (Vadodara, Gujarat, India), built with semantic HTML5, scoped modular CSS, and vanilla ES modules so it can be ported cleanly into `event.php`.

## Quick Start

Because the prototype fetches `./data/events.json` and `./data/hero-media.json` via `fetch()`, serve the folder over a local HTTP server (opening via `file://` is blocked by browser CORS policies for ES modules and `fetch`):

```bash
# Option 1: Node.js
npx serve .

# Option 2: Python 3
python -m http.server 8080
```

Then open `http://localhost:8080` (or the port printed by `npx serve`).

## Key Features Implemented

- **Brand-Faithful Scoped Design**: Preserves MSA's deep navy (`#0A1F4D` / `#061A44`), gold (`#FFC21A`), crimson CTA gradient (`#D0021B → #B80016`), cream accents (`#FFF9F2`), header/navigation, breadcrumb, institutional partnership section, CTA band, footer, trust strip, and pulsing WhatsApp button. All styles are scoped under `.msa-events`.
- **Cinematic Hero Intro (~5.2s Timeline)**:
  - Two original inline SVG airplanes enter from opposite sides along curved trajectories with subtle banking, blinking eyes, fluttering wings, spinning propellers, and dashed flight trails.
  - Synchronized `clip-path` wipe reveals the 3D-extruded headline (`Upcoming Global Education Events.`), followed by the eyebrow, yellow-bordered description, and action buttons.
  - Includes a **Replay intro** control, desktop 3D headline parallax, and full `prefers-reduced-motion` bypass.
- **Multi-Destination Video Background with Resilient Fallbacks**:
  - Crossfades across 8 global study destinations (London, New York, Canada, Australia, France, Switzerland, Germany, Japan) using dual A/B `<video>` layers (`720p` on desktop, `360p` on mobile).
  - Automatically falls back to a local **Ken-Burns destination image slideshow** and static `hero-poster.jpg` on network errors, `Save-Data`, or `prefers-reduced-motion`.
  - Pauses off-screen via `IntersectionObserver` and includes a **Pause background** toggle.
- **Data-Driven Event Grid, Filtering & Live Search**:
  - Single-active-pill filter bar (`All Events`, `Upcoming`, `Online Webinars`, `In-Person Fairs`, `Past Highlights`) with animated sliding indicator and live counts.
  - Automatic `Asia/Kolkata` date classification (`endDateTime < now`), re-evaluated every minute.
  - Debounced, diacritic-insensitive multi-word AND search with safe `<mark>` highlighting, `Esc`/clear button, and URL query state sync (`?category=...&q=...`).
  - Branded empty state for **Past Highlights** (ships with zero fabricated past events).
- **3D Interactive Event Cards**:
  - Desktop `requestAnimationFrame`-throttled 3D tilt, opposing layered shadow, cursor-following specular glare, zoomed media, and depth-elevated badges (`tilt.js`), cleanly re-initialized after filtering.
  - Touch devices use tap scale feedback with zero scroll interference.

## Developer QA Parameters

- `?demo=past`: Injects one clearly labelled `"SAMPLE – NOT A REAL EVENT"` past card to preview the Past Highlights layout (requires `MSA_CONFIG.ENABLE_PAST_DEMO = true` in `js/config.js`).
- `?now=YYYY-MM-DD`: Overrides the current date/time during QA to test date-driven Upcoming → Past transitions.

## Known Limitations

- **Placeholder Media & Demo Data**: `assets/img/msa-logo.png` is a generated brand-matched placeholder; replace it with the official MSA logo file before production deployment. All 7 upcoming events in `data/events.json` are marked `"isDemo": true`.
- **Static CTA Endpoints**: Appointment booking, webinar registration, institutional inquiry, and the Past Highlights "Notify Me" form display a prototype preview notice instead of submitting to a PHP backend.
- **Remote Video Dependency**: Hero destination clips stream from verified Mixkit CDN URLs; if offline or blocked by a corporate firewall, the prototype automatically switches to the bundled local destination slideshow.
