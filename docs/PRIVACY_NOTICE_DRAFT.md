# Tankmate privacy notice — pre-release draft

**Status: draft for owner review. Do not publish this document unchanged.**

Last reviewed against the current application source: 11 December 2026.

## What Tankmate stores

The current MVP stores aquarium records on the device using local application storage. The records include tank details, water-test entries, care tasks, and livestock/plant inventory. The app currently provides local backup export and restore, and a local-data deletion action.

The current application does not implement user accounts, a Tankmate cloud database, or cloud synchronisation.

## Information sent to Tankmate

The inspected MVP application code does not contain an application analytics, advertising, account, or remote API integration for the core aquarium-record workflows. This statement must be rechecked against the final dependency tree, Android manifest, Expo/EAS configuration, and any services enabled before release.

When a user chooses to open an aquarium reference link, the app hands that URL to the device's operating system. The destination website and browser are operated by third parties and have their own privacy practices.

## Backups and deletion

A user-created backup file may contain the aquarium records listed above. The user is responsible for where that file is saved, copied, or shared. Restoring a backup replaces the corresponding local Tankmate collections after validation. The in-app delete action removes the four documented Tankmate data collections from local application storage and verifies that they are absent.

**Android application backup is currently disabled** in the Expo app configuration (`android.allowBackup: false`). Tankmate therefore relies on its explicit user-managed JSON export/restore flow rather than Android OS cloud backup for these local records. The final generated manifest must be inspected to confirm this setting, and backup/restore behavior must be tested on a physical Android device. Android platform/device migration behavior can vary; do not promise forensic deletion or complete exclusion from every device-transfer mechanism.

Uninstalling the app, operating-system backups, device migration, screenshots, exported files, and third-party file providers may have separate data-retention behavior outside Tankmate's control.

## Children's privacy

Before distribution, the project owner must determine the intended age range and applicable regional requirements, and obtain qualified review of any child-directed or teen-accessible distribution obligations. Do not claim legal compliance until this review is complete.

## Security

Tankmate uses local-first storage and validates imported backup structure before restoring it. No local-storage design can protect data from a compromised or shared/unlocked device. Keep the device secured and store exported backups carefully.

## Changes and contact

This notice must be updated if Tankmate adds accounts, cloud sync, analytics, crash reporting, advertising, payments, support forms, or other data collection.

**Project owner / privacy contact:** [ADD A MONITORED CONTACT ADDRESS BEFORE RELEASE]

**Effective date:** [ADD THE DATE THIS NOTICE IS APPROVED AND PUBLISHED]

---

## Release-owner verification required

- [ ] Review the complete production dependency tree and transitive SDKs.
- [ ] Inspect the final Android manifest and network/security configuration.
- [ ] Confirm whether Expo/EAS, crash reporting, store services, or distribution channels collect diagnostics.
- [ ] Verify the generated Android manifest reflects `android.allowBackup: false` and test backup/restore behavior on a physical device.
- [ ] Decide whether Android OS backup/transfer should remain enabled for the release.
- [ ] Decide the supported countries/regions and intended age range.
- [ ] Add a monitored privacy/support contact.
- [ ] Have the final notice reviewed for applicable privacy and child-safety requirements.
- [ ] Publish this notice at a stable public URL before any store or public distribution that requires it.