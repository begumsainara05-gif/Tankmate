# Delivery Roadmap

## Phase 0 — foundation (current)
- [x] Create repository and initial documentation.
- [x] Add Expo Router / React Native scaffold.
- [x] Build first static dashboard prototype with clearly labelled sample values.
- [ ] Install dependencies and run typecheck/build.
- [ ] Add automated formatting and lint checks.

## Phase 1 — reliable local MVP
- [x] Tank create flow and local list; [ ] edit/archive UI flows.
- [ ] Typed domain models and input validation.
- [ ] Water-test entry and chronological journal.
- [x] Versioned local persistence repositories; [ ] formal migration tests.
- [ ] Livestock and plant inventory.
- [ ] Maintenance task CRUD and completion history.
- [ ] Unit tests for validation and date logic.

## Phase 2 — useful insights
- [ ] Parameter history charts.
- [ ] User-configurable reference notes; no universal “safe” labels.
- [ ] Transparent educational warning rules reviewed against reputable aquarium references.
- [ ] Local reminders and permission UX.
- [ ] Summary export.

## Phase 3 — private beta
- [ ] Accessibility and device testing.
- [ ] Backup/export and deletion tests.
- [ ] Privacy policy, terms, support contact, and store listing.
- [ ] Closed beta with hobbyists; collect consented feedback.
- [ ] Fix usability and data integrity issues.

## Phase 4 — cloud and business decisions
- [ ] Evaluate Supabase only when sync/auth is justified.
- [ ] Threat model, row-level security, storage policies, backups, and incident plan.
- [ ] Validate willingness to pay before implementing subscriptions.
- [ ] App-store compliance and release review.

## Release gates
Do not call the app production-ready until core CRUD, persistence, migrations, data export/deletion, testing, accessibility, privacy/legal review, monitoring, and recovery procedures are complete. Do not publish or deploy without the owner's explicit approval.