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

**Android device backup is currently explicitly enabled** in the Expo app configuration (android.allowBackup: true). Depending on the Android version, device settings, and Google account backup configuration, Android may include eligible app data in device backup and restore it during device setup or migration. Tankmate does not operate or control that OS-level backup service. This behavior must be confirmed against the generated release manifest and tested on a physical device before publication. The owner must decide whether the convenience of OS backup/transfer is appropriate for this local-first app; changing this setting later requires a new native build.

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
- [ ] Verify the Android allowBackup value in the generated manifest and test backup/restore behavior on a physical device.
- [ ] Decide whether Android OS backup/transfer should remain enabled for the release.
- [ ] Decide the supported countries/regions and intended age range.
- [ ] Add a monitored privacy/support contact.
- [ ] Have the final notice reviewed for applicable privacy and child-safety requirements.
- [ ] Publish this notice at a stable public URL before any store or public distribution that requires it.