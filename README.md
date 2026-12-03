# SHIFT — by Trillsverse | v0.2 release candidate
Worker-owned timekeeping, expanded into five modules: Clock, Calendar, Earnings, Work and Identity. MIT, local-first, no accounts, paid server or tracking.

- Clock in/out, unpaid breaks, active straight-time earnings, job selection.
- Calendar month navigation, timesheet editing, CSV and printing.
- Jobs with per-shift wage snapshots; optional weekly per-job overtime estimate; custom date ranges and gross-pay comparison.
- Personal profile, light/dark appearance, full JSON backup and restore.

Existing v0.1 records migrate on first use from `shift-v1` to `shift-v2`; the old key is retained. Back up v0.1 before upgrade, close all old tabs, and do not continue recording in old versions after migration. Browser data can be lost if cleared; keep independent backups. The app estimates gross compensation, not statutory payroll, taxes, benefits or legal entitlement. Weeks start Monday; overnight shifts count by start date. Overtime disabled by default and configured by user, per job. No cloud sync or employer accounts yet.

## Run
`python3 -m http.server 8000` and open http://localhost:8000. Run `node --test *.test.mjs` (Node 20+). Serve over HTTPS for PWA functionality. Not designed to run by opening index.html directly.

## Release gate
The v0.2 candidate has 14 passing model tests; end-to-end browser and iPhone migration, persistence, offline and install testing remain required before replacing the live v0.1 site. See TESTING.md.
