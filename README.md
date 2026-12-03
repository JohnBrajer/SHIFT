# SHIFT — by Trillsverse

Your time. Your work. Your records. A free, local-first personal time clock with no account, server, or analytics. MIT licensed.

## Use
Clock in/out, start/end an unpaid break, edit or backfill shifts, filter by day/week/month/all, set an hourly wage for estimated straight-time gross pay, export CSV, download or restore a JSON backup. Weeks start Monday. A shift is assigned to its start date, including overnight shifts. Records are stored in browser localStorage, not synced. Clear browser data and you may lose records: back up frequently. Device clock changes and concurrent tabs can affect timekeeping. No statutory overtime, payroll, or employer approval. No personal data is bundled.

## Run locally
Requires Python 3 (or any static HTTP server). From this directory run `python3 -m http.server 8000`, then open http://localhost:8000. For tests run `node --test core.test.mjs` (Node 20+). No npm dependencies. Do not open index.html directly as a file; modules and service workers require a web origin.

## Publish on GitHub Pages
In this repository, Settings → Pages → Deploy from a branch → John / (root) → Save. Once GitHub reports deployment, open the published HTTPS address. On iPhone, open in Safari, Share → Add to Home Screen; Android: browser install or Add to Home Screen. Offline shell works after first successful online visit and service worker activation. Export backups before switching between browser and installed app because storage may differ. No separate server necessary. GitHub Pages terms and usage limits apply.

## License
MIT. See LICENSE. Name is a working name; no trademark clearance has been performed.
