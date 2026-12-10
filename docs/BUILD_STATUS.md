# Build Status

**Updated:** 2026-12-11  
**Version:** 0.4.0 · interactive local-first MVP

## Implemented in repository
- Product requirements, architecture, data model, roadmap, decision log, safety guidance, privacy/security baseline, UX/performance principles, and trust/data-integrity requirements.
- Expo Router / React Native / TypeScript scaffold.
- Dark-mode-first Abyssal Slate & Bioluminescence theme with centralized semantic tokens, deep elevated surfaces, cyan interactions, champagne-gold highlights, and water-status colour tokens.
- Overview, Journal, Care, and My tanks sections with accessibility labels for key navigation and form controls.
- Create, edit, select, archive, and restore aquarium profiles.
- Local tank persistence with a version marker; archived tanks remain recoverable.
- Water-test entry and editing for pH, ammonia, nitrite, nitrate, temperature, notes, and test date.
- Basic numeric/date validation and tank-specific chronological journal.
- Per-parameter trend bars based only on recorded readings, with accessible metric selection, 7-day/30-day/all ranges, date labels, and explicit sparse-data states.
- Create, edit, and confirmed delete actions for water tests, care tasks, and livestock/plant entries.
- User-created care tasks with editable categories (water change, filter, fertilizer, testing, other), due dates and notes, completion toggles, delete confirmation, and All/Open/Overdue/Completed filters.
- Overdue status is calculated from the user's own due date and is explicitly not presented as an aquarium-health assessment.
- Basic livestock and plant inventory with edit, quantity, notes, and delete workflows.
- User-initiated JSON backup export for all active and archived tanks, water tests, care tasks, and inventory using the native share sheet.
- Pure backup parser and schema validator with format/version checks, record limits, duplicate-ID checks, required-field validation, numeric/date checks, and tank-reference integrity checks.
- Paste-based backup restore with a replacement confirmation, a pre-write snapshot of all four AsyncStorage collections, and best-effort rollback on write failure.
- Restore orchestration extracted behind a storage adapter and tested with simulated partial-write, rollback-failure, successful round-trip, and invalid-input scenarios.
- Separate local repositories for tanks, water tests, maintenance, and tank inventory, using shared versioned-collection parsing, record-level validation, duplicate-ID rejection, and consistent save-error handling.
- Automated backup schema/integrity and restore fault-injection tests using Node 22's built-in assertions, including successful restore, invalid-input no-write, partial-write rollback, rollback failure, and empty-storage cases.
- GitHub Actions workflow for backup restore fault-injection tests, domain validation regression tests, local persistence integrity tests, TypeScript checks, Expo diagnostics, and an Android JavaScript bundle export.
- Restore-adapter module resolution was corrected with an explicit `.ts` import and TypeScript compiler option; CI run `48650660873` passed backup tests, TypeScript, and Android bundle export.

## Verification
- Shared local-collection validation and persistence helper tests have been added; full CI verification is pending.
- The last CI run for the new strict date-validation batch failed at the initial Node import-resolution step. The extensionless imports have since been changed to explicit `.ts` imports; a fresh run against the corrected commit has not yet been observed.\n- Strict calendar-date and domain input regression tests added; CI verification is pending.\n- GitHub Actions TypeScript check passed on commit `9b1e1ec064ec9ff39f0af372ce40d4ef35fd3d85`, including tank inventory types and repository.
- GitHub Actions passed on commit `cada8cc351b6c0c124b84aa0047d0f7348526c08`: TypeScript check and Android JavaScript bundle export both succeeded. The current theme-token change requires a fresh CI run before it can be marked verified.
- A signed Android APK/AAB, iOS build, and on-device runtime test have not yet been confirmed. The Android export check verifies the JavaScript bundle, not a store-ready install package.
- The current data store is local to the device; no cloud sync or automatic backup exists. User-initiated JSON export and validated paste-based import/restore are implemented. Restore replaces the current local collections after explicit confirmation. Rollback is best-effort because AsyncStorage does not provide a multi-key transaction.

## Visual QA note
- The shared theme now defines the Abyssal Slate & Bioluminescence palette; all existing screen styles consume semantic theme tokens.
- Existing navigation, icon actions, chart selectors, and form fields retain accessible labels/states and touch-target refinements.
- Actual device review is still required for contrast, glow restraint, Android system bars, narrow screens, larger system font settings, and screen-reader navigation.
- AI assistant connectivity is not implemented. No decorative prompt or control should imply a working AI service.

## Remaining MVP work
- Flexible recurring care schedules and local notifications.
- Flexible recurrence for care tasks (single due-date editing is implemented).
- Species reference details and photos for livestock and plants.
- Advanced chart scaling, comparison views, and long-history performance.
- On-device backup/restore QA and broader repository persistence tests; local notifications.
- Automated domain and persistence tests, real-device testing, and accessibility review.

## Production blockers
A committed dependency lockfile is not present yet, so installs are not fully reproducible. CI still uses `npm install`; switch to `npm ci` after generating and reviewing a lockfile.
No cloud backup/sync, no automated migration/recovery test suite, no formal privacy/legal review, no security review, and no production release testing. Backup restore rollback is best-effort; simulated partial-write and rollback-failure tests cover the orchestration logic, but device-level interruption testing remains outstanding.

## Product safety
The app does not score fish health or classify water as universally safe/unsafe. Readings are displayed as recorded, with explicit units and dates. Tankmate is not a veterinary diagnostic tool.
