# Verification (2026-12-03)
- `node --test core.test.mjs`: 8 passed, 0 failed (rerun before repository transfer).
- `node --check app.mjs`, `node --check sw.js`: passed.
- Chromium static 390px-wide interface rendered without horizontal overflow; screenshot inspected.
- Full browser interaction and service-worker offline/reload test blocked before app load by environment browser policy (ERR_BLOCKED_BY_ADMINISTRATOR on localhost). iOS installation and persistence not yet verified. Do not use as the only copy of work records until device testing succeeds.
- GitHub Pages deployment requires the repository owner to enable Pages. Source transfer does not establish that the website is live.
