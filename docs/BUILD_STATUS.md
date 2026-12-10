# Build Status

**Updated:** 2026-12-11  
**Version:** 0.4.0 · interactive local-first MVP

## Implemented in repository
- Product requirements, architecture, data model, roadmap, decision log, safety guidance, privacy/security baseline, UX/performance principles, and trust/data-integrity requirements.
- Expo Router / React Native / TypeScript scaffold.
- Natural, calm visual foundation with Overview, Journal, Care, and My tanks sections.
- Create, edit, select, archive, and restore aquarium profiles.
- Local tank persistence with a version marker; archived tanks remain recoverable.
- Water-test entry for pH, ammonia, nitrite, nitrate, temperature, notes, and an editable test date.
- Basic numeric/date validation and tank-specific chronological journal.
- Per-parameter trend bars based on the user's recorded readings, with date labels and no invented sample data.
- Confirmed delete actions for water tests, care tasks, and livestock/plant entries, with confirmation prompts.
- User-created care tasks and completion toggles.
- Basic livestock and plant inventory.
- Separate local repositories for tanks, water tests, maintenance, and tank inventory.
- GitHub Actions workflow for TypeScript checks and an Android JavaScript bundle export.

## Verification
- GitHub Actions TypeScript check passed on commit `9b1e1ec064ec9ff39f0af372ce40d4ef35fd3d85`, including tank inventory types and repository.
- Subsequent trend-chart changes were committed after that passing run and still need a fresh CI check.
- A signed Android APK/AAB, iOS build, and on-device runtime test have not yet been confirmed. The Android export check verifies the JavaScript bundle, not a store-ready install package.
- The current data store is local to the device; no cloud sync or backup exists.

## Remaining MVP work
- Edit/delete water-test records.
- Edit/reschedule/delete care tasks and flexible recurrence.
- Edit/delete livestock and plant entries, plus species details and photos.
- Better chart accessibility, date-range controls, and sparse-data handling.
- Local notifications and export/backup/restore.
- Automated domain and persistence tests, real-device testing, and accessibility review.

## Production blockers
No cloud backup/sync, no tested migration/recovery plan, no export/restore workflow, no formal privacy/legal review, no security review, and no production release testing.

## Product safety
The app does not score fish health or classify water as universally safe/unsafe. Readings are displayed as recorded, with explicit units and dates. Tankmate is not a veterinary diagnostic tool.
