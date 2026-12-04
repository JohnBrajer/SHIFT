# SHIFT v0.4 — Fieldwork & Invoicing (release candidate)
A local-first, mobile-first demonstration for freelance landscape design assistants and other contractors.
- Start, finish or switch assignments; record client/property, activity, minutes, notes and historical hourly rate.
- Record mileage directly or calculate distance from odometer readings. Each trip snapshots its reimbursement rate. Add expense reimbursements.
- Generate a single daily invoice, a packet of daily invoices, or a consolidated date-range invoice. Use browser Print / Save as PDF; separate daily files require selecting each day individually. No direct PDF generator or send/paid ledger.
- Invoice defaults ($25/hr and $0.76/mile) are editable examples, not verified agreements or statutory rates. Time is rounded to the nearest minute and assigned to the start date; split overnight work manually. Amounts are rounded per line to cents.
- Uses isolated localStorage key shift-v04-preview; no migrations, account, cloud sync, GPS, AI transcription or offline service worker. Earlier versions are unchanged. Export and restore v0.4 JSON backups.
- No automatic invoice delivery. Review before sending and avoid duplicate billing. Actual account and shared database integration is a later release.
- Verification: 15 model assertions executed in the build environment; browser/device interaction and print output have not been verified. Test with fictional data before use for billing.
