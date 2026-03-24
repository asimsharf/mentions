# Header & Mentions Dropdown – Design Notes

## Font / icon limitations

- **Font:** The design spec calls for **Ping AR + LT**. This is a commercial font and is not included. The app uses **Inter** (loaded via Google Fonts) as the primary fallback, with `Segoe UI`, Arial, and `sans-serif` in the stack. To match the spec exactly, add the Ping AR font files and set `--font-primary` (or component font-family) to use it.
- **Icons:** Header icons (mentions, calendar, workflow/settings, document) are implemented as inline SVG (stroke-based) to avoid extra assets. If you have design-system SVGs (e.g. from Figma), replace the `<svg>` markup in `header.component.html` with those assets or an icon component.

## Visual match quality checklist

- [x] Header: mentions icon trigger with red unread dot
- [x] Header: calendar, workflow/settings, AR pill, document, avatar buttons; alignment and gaps
- [x] Mentions dropdown: ~488.8px width, ~19.2px radius, white background, shadow, top notch
- [x] Title row: "Mentions" + "Mark all as Read" link
- [x] Five mention items with exact copy (transaction IDs, From @…, date, High/Medium/Normal)
- [x] Colors: dark navy headings, muted blue-gray body, green usernames, pink/peach/light-green badges
- [x] Typography: ~16.688px title/body, 12px date, 12.8px badge; row ~127.4px min-height, footer ~68.4px
- [x] Alternating light green-tinted rows; underlined links; pill badges; border separators
- [x] Click outside and Escape close the dropdown; panel positioned under trigger with notch aligned

## Prerender

- `prerender` is set to `false` in `angular.json` to avoid the route-extraction error (NG0401) in the current setup. Re-enable once routes are configured or if the issue is resolved in your Angular version.
