# Delivery Roadmap

## Phase 0 — foundation
- [x] Product requirements, architecture, data model, safety, privacy, and decision records.
- [x] Expo Router / React Native / TypeScript scaffold.
- [x] Premium visual direction and responsive mobile dashboard foundation.
- [x] Centralized Abyssal Slate dark palette, semantic water-status tokens, and consistent component styling.
- [x] Refined navigation, form controls, icon-action touch targets, and key accessibility labels.
- [x] CI workflow for tests, TypeScript checks, Expo diagnostics, and Android JavaScript bundle export.

## Phase 1 — reliable local MVP
- [x] Create, edit, select, archive, and restore tank profiles.
- [x] Typed domain models and basic input validation.
- [x] Water-test entry for pH, ammonia, nitrite, nitrate, and temperature.
- [x] Tank-specific chronological water journal.
- [x] Versioned local repositories for tanks, water tests, care tasks, and inventory.
- [x] Record-level validation and duplicate-ID rejection at all local repository read boundaries.
- [x] Create, edit, complete, and delete personal care tasks.
- [x] Basic livestock and plant inventory, including edit and delete.
- [x] Strict shared calendar-date validation, timezone-safe local date handling, and domain regression tests.
- [x] Automated backup schema and integrity validation tests.
- [x] Backup restore round-trip and interrupted-write fault-injection tests.
- [x] Local persistence helper tests for corrupt JSON, version mismatch, invalid records, duplicate IDs, and failed writes.
- [x] Serialized local reads, saves, and backup restore operations with concurrent-write regression tests.
- [x] Manual JSON backup export and validated paste-based restore with explicit replacement confirmation.
- [x] Consistent locked backup snapshots with validation and export regression tests.
- [x] User-confirmed permanent local-data deletion with verification and serialized-operation regression tests.
- [ ] Broader repository integration and device persistence tests.
- [ ] Verify signed Android/iOS builds and resolve all runtime issues.

## Phase 2 — insight and daily usefulness
- [x] Per-parameter trend visualisation with dates, accessible metric selection, 7-day/30-day/all ranges, and sparse-data states.
- [ ] Advanced chart scaling and comparison.
- [ ] Optional test-kit / observation notes and source references.
- [ ] Species- and setup-aware educational reference content, reviewed by qualified experts.
- [ ] Flexible recurring care schedules.
- [ ] Local notifications with permission controls.

## Phase 3 — private beta
- [ ] Accessibility and real-device testing.
- [ ] Physical-device data integrity, migration, backup, restore, and deletion tests.
- [ ] Privacy policy, terms, support contact, and store listing.
- [ ] Closed beta with freshwater and planted-tank keepers.
- [ ] Fix usability and data integrity issues based on feedback.

## Phase 4 — cloud and business decisions
- [ ] Evaluate optional cloud sync only after local workflows are reliable.
- [ ] Threat model, authorization, database row-level security, storage policies, backups, and incident plan.
- [ ] Validate willingness to pay before implementing subscriptions.
- [ ] App-store compliance and release review.

## Release gates
Do not call the app production-ready until tested installable builds, robust migrations and recovery, backup/export/deletion, accessibility, privacy/legal review, security review, and closed-beta feedback are complete. Do not publish or deploy without the owner's explicit approval.
