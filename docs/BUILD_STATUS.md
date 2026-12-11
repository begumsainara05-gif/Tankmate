# Build Status

**Updated:** 2026-12-11  
**Version:** 0.4.0 · interactive local-first MVP

## Implemented
- Expo Router / React Native / TypeScript application with Overview, Journal, Care, and My tanks sections.
- Abyssal Slate & Bioluminescence dark theme; native app appearance now matches the dark UI.
- Create, edit, select, archive, and restore aquarium profiles.
- Water-test entry and editing for pH, ammonia, nitrite, nitrate, temperature, notes, and test date.
- Per-parameter trends based only on saved readings, with 7-day/30-day/all ranges and sparse-data messaging.
- Care tasks with categories, due dates, notes, completion, edit/delete, and All/Open/Overdue/Completed filters.
- Basic livestock and plant inventory with create/edit/delete.
- User-initiated JSON backup export and validated paste-based restore.
- Backup export reads all four collections as one serialized snapshot, validates cross-record tank references, and refuses to export corrupt or inconsistent local data.
- Backup schema validation with record limits, duplicate-ID checks, date/numeric validation, and tank-reference integrity.
- Backup restore snapshots all four original collections before replacement. If a write fails, it attempts rollback and reads all four keys back to verify that they match the original snapshot.
- Shared versioned-collection parsing and record-level validation for all four local repositories.
- A single in-runtime storage operation queue serializes collection reads, read-modify-write saves, and multi-collection backup restores to prevent lost updates and partial-restore reads.
- Concurrent-write and queued-read regression tests verify saves are not lost and failed operations do not block later writes.
- Shared strict date validation; impossible dates such as February 30 are rejected.
- Local calendar date utilities prevent UTC timezone shifts in date inputs, due-date overdue checks, and date-only display.
- Automated tests for backup validation, restore fault injection including failed rollback verification, domain validation, local collection integrity, and local-data deletion.
- CI includes automated tests, TypeScript, Expo diagnostics, and Android JavaScript bundle export.
- Expo SDK 54 peer dependencies for expo-constants, expo-linking, and expo-font are explicitly installed.
- Dependabot proposes weekly npm and GitHub Actions dependency updates; CodeQL scans JavaScript/TypeScript.

## Latest automated verification
GitHub Actions CI run **48700178823** and CodeQL run **48700178741** completed successfully on commit **26bcc0a06488ca33adad57c09b3438e740711b1d**.

CI passed:
- `npm test` — backup/restore, domain/date, storage-integrity, and local-data deletion suites.
- `npm run typecheck`.
- `npx expo-doctor`.
- `npx expo export --platform android`.

CodeQL analysis — passed.

This verifies automated tests, static checks, and JavaScript bundle export. It does not verify a signed installable Android package or real-device behavior.

## Current architecture and limitations
- Data is stored locally with AsyncStorage. There is no account system, cloud sync, or automatic off-device backup.
- Backup export is user-initiated; restore replaces all four local collections after confirmation.
- AsyncStorage has no multi-key transaction. Failed restores trigger best-effort rollback; the implementation verifies the rollback by reading the stored values back, but a process termination or storage failure can still prevent recovery.
- Local AsyncStorage data is not encrypted by this app. Exported JSON may contain private tank notes; users should share it only with a trusted destination.
- Recurring schedules, local notifications, species reference content, and advanced charting are not implemented.
- No committed dependency lockfile exists yet; the main CI workflow still uses `npm install`. A manual workflow now generates a lockfile on GitHub Actions, verifies it with a clean `npm ci` plus the full app checks, and opens a review-only pull request. It does not merge automatically.

## Production blockers
- Run the manual lockfile-preparation workflow, review the generated dependency tree in its pull request, merge only after review, then switch main CI to `npm ci`.
- Confirm stable Android application ID and iOS bundle identifier with the owner; add final app icon, splash artwork, and store metadata.
- Produce signed Android and iOS builds and test installation/upgrades on physical devices.
- Complete accessibility review (screen readers, text scaling, contrast, touch targets) on devices.
- Test backup export/restore and interruption recovery on real devices; explain non-atomic rollback limitations clearly in the UI.
- Complete privacy policy, terms, support contact, data retention/deletion statement, and applicable store disclosures.
- Complete dependency/security review and a private beta with real aquarium keepers.
- Verify performance and data behavior with larger histories and multiple tanks.

## Product safety
Tankmate records keeper-entered information. It does not diagnose fish illness or classify water as universally safe/unsafe. It is not a veterinary diagnostic tool.

## Local-data deletion
- Added an explicit destructive action under My tanks to permanently remove Tankmate's four documented local collections.
- The action requires a native confirmation, warns the keeper to export a backup first, runs through the shared storage-operation queue, and checks that the four keys are absent after removal.
- Regression coverage includes scoped deletion, partial deletion, incomplete verification results, storage errors, and queue recovery.
- Physical-device storage behavior still requires testing.
