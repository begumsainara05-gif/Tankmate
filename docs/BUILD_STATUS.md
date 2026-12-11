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
- Backup export now reads all four collections as one serialized snapshot, validates cross-record tank references, and refuses to export corrupt or inconsistent local data.
- Backup schema validation with record limits, duplicate-ID checks, date/numeric validation, and tank-reference integrity.
- Backup restore orchestration with pre-write snapshots and best-effort rollback.
- Shared versioned-collection parsing and record-level validation for all four local repositories.
- A single in-runtime storage operation queue serializes collection reads, read-modify-write saves, and multi-collection backup restores to prevent lost updates and partial-restore reads.
- Concurrent-write and queued-read regression tests verify saves are not lost and failed operations do not block later writes.
- Shared strict date validation; impossible dates such as February 30 are rejected.
- Local calendar date utilities prevent UTC timezone shifts in date inputs, due-date overdue checks, and date-only display.
- Automated tests for backup validation, restore fault injection, domain validation, and local collection integrity.
- CI includes automated tests, TypeScript, Expo diagnostics, and Android JavaScript bundle export.
- Expo SDK 54 peer dependencies for expo-constants, expo-linking, and expo-font are explicitly installed.

## Latest automated verification
GitHub Actions run **48695457509** completed successfully on commit 54a474208581a000779341f95307253bc0269f1d, including the serialized-storage and consistent-backup-snapshot changes:
- npm test — passed (backup/restore, domain/date, and local collection tests).
- npm run typecheck — passed.
- npx expo-doctor — passed.
- npx expo export --platform android — passed.

This verifies the JavaScript bundle and static project checks. It does not verify a signed installable Android package or real-device behavior.

## Current architecture and limitations
- Data is stored locally with AsyncStorage. There is no account system, cloud sync, or automatic off-device backup.
- Backup export is user-initiated; restore replaces all four local collections after confirmation. AsyncStorage has no multi-key transaction, so rollback remains best-effort.
- Local AsyncStorage data is not encrypted by this app. Exported JSON may contain private tank notes; users should share it only with a trusted destination.
- Recurring schedules, local notifications, species reference content, and advanced charting are not implemented.
- No committed dependency lockfile exists yet; CI currently uses npm install, not reproducible npm ci.

## Production blockers
- Generate and review a committed dependency lockfile, then switch CI to npm ci.
- Configure stable Android application ID and iOS bundle identifier; add final app icon, splash artwork, and store metadata.
- Produce signed Android and iOS builds and test installation/upgrades on physical devices.
- Complete accessibility review (screen readers, text scaling, contrast, touch targets) on devices.
- Test backup export/restore and interruption recovery on real devices; document the non-atomic rollback limitation clearly in the UI.
- Complete privacy policy, terms, support contact, data retention/deletion statement, and applicable store disclosures.
- Complete dependency/security review and a private beta with real aquarium keepers.
- Verify performance and data behavior with larger histories and multiple tanks.

## Product safety
Tankmate records keeper-entered information. It does not diagnose fish illness or classify water as universally safe/unsafe. It is not a veterinary diagnostic tool.

## Local-data deletion

- Added an explicit destructive action under My tanks to permanently remove Tankmate's four documented local collections.
- The action requires a native confirmation, warns the keeper to export a backup first, runs through the shared storage-operation queue, and checks that the four keys are absent after removal.
- Added regression coverage for scoped deletion, partial deletion, incomplete verification results, storage errors, and queue recovery.
- The deletion service verifies that every expected key is returned as absent; missing verification results are treated as failure.
- Automated CI verification is pending for the latest change. Device-level storage behavior still requires physical-device testing.
