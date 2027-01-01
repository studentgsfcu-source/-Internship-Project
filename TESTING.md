# Testing & Verification Report

Browser verification was performed against the running prototype served over HTTP (`python -m http.server 8099 --directory d:\MSA_EVENTS`) using headless Chromium.

## 1. Functional Checklist

| Check | Result | Observed Details |
| :--- | :--- | :--- |
| **Five category filters (single active pill)** | Pass | Strictly `1` `.msa-filter-pill.is-active` across every selection. Counts verified: `All Events 7`, `Upcoming 7`, `Online Webinars 3`, `In-Person Fairs 4`, `Past Highlights 0`. |
| **Past Highlights empty state** | Pass | Selecting `Past Highlights` renders `"Past highlights are coming soon"` with `"View Upcoming Events"`, `"Get Notified"` (`mailto:`), and the labelled prototype demo form. |
| **Developer `?demo=past` toggle** | Pass | `/?demo=past&category=past` injects 1 card clearly bannered `"SAMPLE – NOT A REAL EVENT"` (`18 OCT`, `Showing 1 event`). |
| **Date-driven classification (`?now=2027-01-12`)** | Pass | Automatically re-classifies earlier sessions out of Upcoming, updating counts to `All Events 2`, `Upcoming 2`, `Online Webinars 0`, `In-Person Fairs 2`, `Past Highlights 0` (leaving `17 JAN` and `24 JAN`). |
| **Live search, highlighting & XSS safety** | Pass | Query `"IELTS"` updated `#msa-results-meta` to `Showing 1 event matching "IELTS"` with `<mark class="msa-highlight">IELTS</mark>` and URL `?q=IELTS`. Payload `<script>alert(1)</script>` executed no script (`dialogFired: false`) and rendered safely HTML-escaped (`No events match "<script>alert(1)</script>"`). `#msa-search-clear` restored all 7 events. |
| **URL state sync & restoration** | Pass | `?category=...&q=...` updates via `history.pushState` and restores on load. |

## 2. Visual, Hero Animation & Video Background

- **Hero Intro & Replay (`1440x900`)**: After ~5.5s, `.msa-hero` reached `is-intro-complete` with eyebrow, 3D headline (`Upcoming Global Education Events.`), yellow-bordered description, CTAs, and airplane graphics revealed. Clicking `#msa-replay-intro` reset `is-intro-complete`, replayed the flight path, and restored `is-intro-complete`.
- **Video Background & Fallback**: Initial remote Mixkit clips were unreachable inside the browser sandbox, confirming automatic fallback to the local Ken-Burns destination slideshow without black/broken frames. After bundling 7 lightweight `360p` local MP4 clips (`6.94 MB` total in `assets/video/`), re-verification confirmed `assets/video/london.mp4` (`HTTP 200/206`) and `assets/video/new-york.mp4` (`HTTP 200`) played inside `#msa-hero-video-b` / `#msa-hero-video-a` with class `is-visible`.
- **Pause Background Toggle (`#msa-bg-toggle`)**: `aria-pressed` toggled `"false"` → `"true"` and label changed `"Pause background"` → `"Play background"`.
- **Card Hover Effects (Lift + Shadow, Image Zoom, Gradient Border)**: Tested at `1366x768` and `1920x1080` across center and bottom-edge sweeps (`0` flicker). Outer `.msa-card-slot` remained stationary (`0px` movement), `.msa-card` lifted `-6.0px` (`384 × 684.85px` dimensions unchanged), `.msa-card__img` zoomed `1.05x` (`382.67×239.17` → `401.80×251.13`), date/badge overlays remained `1.00x`, and `:focus-within` matched `-6px` lift and `1.05x` zoom. Confirmed `0` `.msa-card__glare` elements and `tilt.js` not requested.
- **Network & Console**: `0` failed requests (`50` requests at `1920x1080`, `40` at `1366x768`) and `0` console errors/warnings.

## 3. Responsive, Accessibility & Issues Found/Fixed

- **Viewports Tested**: `360x780`, `390x844`, `768x1024`, `1024x768`, `1366x768`, `1920x1080`. Zero containers (`header`, `main`, `footer`, `.msa-hero`, `.msa-filter-bar`, `.msa-events-grid`, `[data-tilt-card]`) overflowed viewport bounds at any tested width.
- **Issues Caught & Fixed During QA**:
  1. *Mobile Drawer Logo Stretch & FAB Overlap (`390x844`)*: In the initial mobile check, the drawer header logo stretched horizontally due to mismatched `width="128" height="44"` attributes on the `180x180` PNG, and `--msa-z-floating: 300` overlapped the bottom-right of `"Book an Appointment"` inside `--msa-z-drawer: 200`. Fixed by matching `width`/`height` attributes to `1:1` proportions (`44x44` / `54x54` / `46x46`), adding `width: auto; object-fit: contain;` on `.msa-drawer__head img`, and raising `--msa-z-drawer: 400`. Re-verified at `390x844`: drawer logo renders `44x44` px and `"Book an Appointment"` has zero overlap with the WhatsApp FAB.
- **Bundle Footprint Check**:
  - Total CSS: `54,357` bytes (~`53.1 KB` uncompressed, within `≤ 60 KB` target)
  - Total JS: `59,592` bytes (~`58.2 KB` uncompressed, within `≤ 60 KB` target)
- **Not Run in This Environment**: Node.js (`npx lighthouse`) is not installed on this machine, so automated Lighthouse numeric scores were not collected; manual performance/a11y budgets (preload poster, lazy below-the-fold images, GPU-only `transform`/`opacity` animations, `prefers-reduced-motion` bypass, semantic landmarks, `aria-live="polite"`) were verified in code and browser DOM inspection.
