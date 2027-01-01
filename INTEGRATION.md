# Integration Guide — Porting into `event.php`

This guide explains how to integrate this standalone prototype into the existing PHP site (`mystoryabroad.com/event.php`).

## 1. Scoping & CSS Isolation

All CSS rules in `css/*.css` are scoped under `.msa-events` and `@layer msa-*` with `--msa-*` custom properties. They will **not** reset global `body`, `h1`, or `a` styles outside the `.msa-events` wrapper.

1. Copy the `/css`, `/js`, `/data`, and `/assets` folders into your web root (or a subfolder such as `/events-module/`).
2. Load the stylesheets in `<head>` of `event.php`:
   ```html
   <link rel="stylesheet" href="/css/tokens.css" />
   <link rel="stylesheet" href="/css/base.css" />
   <link rel="stylesheet" href="/css/layout.css" />
   <link rel="stylesheet" href="/css/components.css" />
   <link rel="stylesheet" href="/css/hero.css" />
   <link rel="stylesheet" href="/css/cards.css" />
   <link rel="stylesheet" href="/css/animations.css" />
   ```
3. Ensure Google Fonts (`Plus Jakarta Sans` & `DM Sans`) and `<link rel="preload" as="image" href="/assets/img/hero-poster.jpg">` are present in `<head>`.

## 2. Keeping the Existing Header & Footer

The header, breadcrumb, and footer in `index.html` are visual recreations for standalone testing. When integrating into `event.php`:

1. **Keep** your existing PHP header/navbar (`include 'header.php'`) and footer (`include 'footer.php'`).
2. **Copy only** the sections inside `<main id="main-content">` (specifically `#hero`, `#events`, `#host`, `#cta`, and the `#msa-proto-dialog` if needed) into `event.php`.
3. Wrap the copied `<main>` content in `<div class="msa-events"> ... </div>` so every scoped stylesheet applies cleanly without affecting your existing header/footer.
4. Load the module script at the bottom of `event.php`:
   ```html
   <script type="module" src="/js/main.js"></script>
   ```
   *(If your production header does not include `#msa-sticky-header` or `#msa-mobile-drawer`, `nav.js` safely no-ops when those IDs are absent.)*

## 3. Connecting `events.json` to a PHP / MySQL Endpoint

Open `js/config.js` and change `DATA_URL` to your PHP API endpoint:

```js
export const MSA_CONFIG = Object.freeze({
  DATA_URL: '/api/events.php',
  HERO_MEDIA_URL: '/data/hero-media.json',
  SHOW_DEMO_BADGE: false,       // Disable "Demo data" badge in production
  ENABLE_PAST_DEMO: false,      // Disable ?demo=past QA toggle in production
  TIMEZONE: 'Asia/Kolkata',
  DATE_RECHECK_INTERVAL_MS: 60_000,
  SEARCH_DEBOUNCE_MS: 200,
  HERO_CLIP_DURATION_MS: 5800,
});
```

### Expected JSON Response Contract (`/api/events.php`)

Return `Content-Type: application/json; charset=utf-8` with a top-level JSON array matching `data/events.schema.md`:

```php
<?php
header('Content-Type: application/json; charset=utf-8');
// Query your MySQL `events` table ordered by start_datetime ASC
$rows = $pdo->query("SELECT * FROM events WHERE is_published = 1")->fetchAll(PDO::FETCH_ASSOC);

$payload = array_map(function ($row) {
    return [
        'id'            => (string) $row['id'],
        'slug'          => $row['slug'],
        'title'         => $row['title'],
        'type'          => $row['badge_label'],          // e.g. "In-Person Seminar", "Live Webinar"
        'format'        => $row['format'],               // "online" | "in-person"
        'category'      => $row['category'],             // "seminar" | "fair" | "workshop" | "webinar"
        'startDateTime' => date('c', strtotime($row['start_at'])), // ISO 8601 +05:30
        'endDateTime'   => date('c', strtotime($row['end_at'])),
        'timezone'      => 'Asia/Kolkata',
        'description'   => $row['summary'],
        'location'      => [
            'name'       => $row['location_name'],
            'mapUrl'     => $row['map_url'] ?: null,
            'onlineLink' => $row['online_link'] ?: null,
        ],
        'capacityNote'  => $row['capacity_note'],
        'countries'     => json_decode($row['countries_json'] ?? '[]', true),
        'speakers'      => json_decode($row['speakers_json'] ?? '[]', true),
        'tags'          => json_decode($row['tags_json'] ?? '[]', true),
        'image'         => [
            'src' => $row['image_url'],
            'alt' => $row['image_alt'],
        ],
        'cta'           => [
            'label'    => $row['cta_label'],
            'url'      => $row['cta_url'],
            'external' => (bool) $row['cta_external'],
        ],
        'isDemo'        => false,
    ];
}, $rows);

echo json_encode($payload, JSON_UNESCAPED_SLASHES);
```

## 4. Enabling Real Past Highlights

No manual status column is required. Any record returned with `endDateTime < now` and `isDemo: false` is automatically classified into **Past Highlights** (sorted newest-first) and excluded from **Upcoming**, **Online Webinars**, and **In-Person Fairs**.
