# Delivery Roadmap

## Phase 0 — foundation
- [x] Product requirements, architecture, data model, safety, privacy, and decision records.
- [x] Expo Router / React Native / TypeScript scaffold.
- [x] Premium visual direction and responsive mobile dashboard foundation.
- [x] Centralized Abyssal Slate dark palette, semantic water-status tokens, and consistent component styling.
- [x] Refined navigation, form controls, icon-action touch targets, and key accessibility labels.
- [x] CI workflow for TypeScript checks and Android JavaScript bundle export.

## Phase 1 — reliable local MVP
- [x] Create, edit, select, archive, and restore tank profiles.
- [x] Typed domain models and basic input validation.
- [x] Water-test entry for pH, ammonia, nitrite, nitrate, and temperature.
- [x] Tank-specific chronological water journal.
- [x] Versioned local repositories for tanks, water tests, and care tasks.
- [x] Create and complete personal care tasks.
- [x] Edit and delete water-test records.
- [x] Create, edit/reschedule, complete, and delete care tasks; [ ] flexible recurrence.
- [x] Basic livestock and plant inventory, including edit and delete.
- [x] Automated backup schema and integrity validation tests in CI.
- [x] Strict shared calendar-date validation and domain regression tests in CI.
- [x] Backup restore round-trip and interrupted-write fault-injection tests.
- [x] Strict calendar-date and domain input regression tests.\n- [x] Shared versioned-collection parsing and record-level integrity validation for all four local repositories.
- [x] Local persistence helper tests for corrupt JSON, version mismatch, invalid records, duplicate IDs, and failed writes.
- [ ] Broader repository integration and device persistence tests.
- [ ] Verify Android/iOS builds and resolve all runtime issues.

## Phase 2 — insight and daily usefulness
- [x] Per-parameter trend visualisation with dates, accessible metric selection, 7-day/30-day/all ranges, and clear sparse-data states; [ ] advanced chart scaling and comparison.
- [ ] Optional test-kit / observation notes and source references.
- [ ] Species- and setup-aware educational reference content, reviewed by qualified experts.
- [ ] Flexible recurring care schedules.
- [ ] Local notifications with permission controls.
- [x] Manual JSON backup export through native share sheet.
- [x] Validated paste-based JSON import/restore with explicit replacement confirmation and best-effort rollback.
- [x] Backup round-trip and interrupted-write fault-injection tests.

## Phase 3 — private beta
- [ ] Accessibility and real-device testing.
- [ ] Data integrity, migration, backup, restore, and deletion tests.
- [ ] Privacy policy, terms, support contact, and store listing.
- [ ] Closed beta with freshwater and planted-tank keepers.
- [ ] Fix usability and data integrity issues based on feedback.

## Phase 4 — cloud and business decisions
- [ ] Evaluate optional cloud sync only after local workflows are reliable.
- [ ] Threat model, authorization, database row-level security, storage policies, backups, and incident plan.
- [ ] Validate willingness to pay before implementing subscriptions.
- [ ] App-store compliance and release review.

## Release gates
Do not call the app production-ready until tested builds, robust migrations and recovery, backup/export/deletion, accessibility, privacy/legal review, security review, monitoring, and closed-beta feedback are complete. Do not publish or deploy without the owner's explicit approval.


## Care workflow refinement
- [x] Add care-task filters for all, open, overdue, and completed tasks.
- [x] Derive overdue status only from the keeper-defined due date; avoid implying animal-health or water-safety conclusions.
