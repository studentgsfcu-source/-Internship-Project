# Design Notes — My Story Abroad (MSA) Events & Webinars Prototype

Extracted visual tokens, typography, layout geometry, and interaction specifications from the MSA design reference.

## 1. Color Tokens

| Token | Value | Usage | Contrast Check |
| :--- | :--- | :--- | :--- |
| `--msa-navy-950` | `#061A44` | Footer background, deepest hero gradient stop | White text: ~16.5:1 |
| `--msa-navy-900` | `#0A1F4D` | Top utility bar, headings, badge tags, hero overlay | White text: ~15.2:1; Gold `#FFC21A`: ~10.0:1 |
| `--msa-navy-800` | `#122D6B` | Hover surfaces on dark navy, subtle card accents | — |
| `--msa-gold-500` | `#FFC21A` | Hero "Events." accent, hero eyebrow, left border, trust strip, footer accents | On `#0A1F4D`: ~10.0:1 |
| `--msa-gold-400` | `#FFD24D` | Subtle hover highlight on gold accents | On `#061A44`: ~11.8:1 |
| `--msa-red-600` | `#D0021B` | Primary CTA top gradient, active nav/filter, eyebrow labels, date day | On `#FFFFFF`: 5.67:1; White text: 5.67:1 |
| `--msa-red-700` | `#B80016` | Primary CTA bottom gradient, hover states | White text: ~6.9:1 |
| `--msa-cream-50` | `#FFF9F2` | Breadcrumb bar, "Host an Event" institutional section background | `#0A1F4D` text: ~14.4:1; `#D0021B`: 5.45:1 |
| `--msa-white` | `#FFFFFF` | Main header, page background, event cards, filter bar | — |
| `--msa-ink-700` | `#334155` | Primary body copy | On `#FFFFFF`: ~10.5:1 |
| `--msa-ink-500` | `#526075` | Secondary/meta copy, search placeholder | On `#FFFFFF`: ~6.2:1 |
| `--msa-border` | `rgba(10, 31, 77, 0.10)` | Card borders, dividers, filter container border | — |
| `--msa-whatsapp` | `#25D366` | Floating WhatsApp action button | — |

## 2. Typography

- **Display / Headings**: `'Plus Jakarta Sans'`, fallback `'Sora', 'Segoe UI', system-ui, -apple-system, sans-serif`
  - Heavy geometric weights (`700`, `800`), tight tracking (`-0.025em` on H1/H2).
- **Body / UI**: `'DM Sans'`, fallback `'Segoe UI', system-ui, -apple-system, sans-serif`
  - Weights `400`, `500`, `600`, `700`.
- **Eyebrow Labels**: `0.75rem`–`0.8125rem`, uppercase, `letter-spacing: 0.14em`, weight `700`.
- **Fluid Hero H1**: `clamp(2.25rem, 4.6vw, 4rem)`, line-height `1.08`.
- **Section H2**: `clamp(1.75rem, 3vw, 2.5rem)`, line-height `1.18`.

## 3. Spacing, Layout & Radii

- **Spacing Scale**: `8px` base unit (`--msa-space-1: 4px`, `--msa-space-2: 8px`, `--msa-space-3: 12px`, `--msa-space-4: 16px`, `--msa-space-6: 24px`, `--msa-space-8: 32px`, `--msa-space-12: 48px`, `--msa-space-16: 64px`, `--msa-space-20: 80px`).
- **Max Container Width**: `1280px` with responsive horizontal padding (`clamp(16px, 4vw, 32px)`).
- **Grid**: 12-column CSS grid for structural layouts; responsive 1 → 2 → 3 column event grid.
- **Border Radii**:
  - Cards & Host image container: `18px` (`--msa-radius-lg`)
  - Buttons: `10px` (`--msa-radius-md`)
  - Filter bar container: `16px` desktop / `14px` mobile; Pills: `9999px` (`--msa-radius-pill`)
  - Date badge: `12px`

## 4. Elevation & Shadows

- **Header Sticky**: `0 6px 24px rgba(6, 26, 68, 0.08)`
- **Filter Bar**: `0 8px 30px rgba(10, 31, 77, 0.06)`
- **Event Card Rest**: `0 6px 20px rgba(10, 31, 77, 0.06), 0 1px 3px rgba(10, 31, 77, 0.04)`
- **Event Card Hover (3D Lift)**: dynamic `--shadow-x`, `--shadow-y` layered shadow up to `0 24px 48px rgba(6, 26, 68, 0.16)`
- **CTA Button**: `0 8px 20px rgba(208, 2, 27, 0.25)`

## 5. Motion & Scoped Architecture

- All styles scoped under `.msa-events` (with CSS variables on `.msa-events` / `:root` prefixed `--msa-*`) to prevent collisions when integrated into `event.php`.
- Only `transform` and `opacity` (plus `clip-path` for hero reveal) animated for 60fps GPU compositing.
- Full `prefers-reduced-motion: reduce` support across hero timeline, airplanes, video background, 3D card tilt, and scroll reveals.
