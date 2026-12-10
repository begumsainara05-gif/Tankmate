# Delivery Roadmap

## Phase 0 — foundation
- [x] Product requirements, architecture, data model, safety, privacy, and decision records.
- [x] Expo Router / React Native / TypeScript scaffold.
- [x] Premium visual direction and responsive mobile dashboard foundation.
- [x] Centralized Abyssal Slate dark palette, semantic water-status tokens, and consistent component styling.
- [x] Refined navigation, form controls, icon-action touch targets, and key accessibility labels.
- [x] CI workflow definition and CI workflow defined; latest dark-theme and editing batch awaits a fresh TypeScript + Android bundle run.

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
- [ ] Automated domain and persistence tests.
- [ ] Verify Android/iOS builds and resolve all runtime issues.

## Phase 2 — insight and daily usefulness
- [x] Basic per-parameter trend visualisation with dates; [ ] improve chart accessibility and scale controls.
- [ ] Optional test-kit / observation notes and source references.
- [ ] Species- and setup-aware educational reference content, reviewed by qualified experts.
- [ ] Flexible recurring care schedules.
- [ ] Local notifications with permission controls.
- [ ] Export, backup, and restore.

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
