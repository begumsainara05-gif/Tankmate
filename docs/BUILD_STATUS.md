# Build Status

**Updated:** 2026-12-11  
**Version:** 1.0.0 · branded local-first MVP

## Branding and build configuration
- Brand palette: deep teal `#0B3C49`, lagoon `#1F6F78`, seafoam `#7FB7A8`, sand `#E8E3D3`, amber clay `#C9864A`.
- App config specifies version 1.0.0, portrait orientation, automatic system appearance, Android package `app.tankmate.mobile`, and iOS bundle identifier `app.tankmate.mobile`.
- Expo launcher icon, Android adaptive icon, and light/dark splash asset paths are configured. Add the supplied PNG asset pack to those paths before builds.
- EAS profiles cover development APK, internal preview APK, production Android AAB and production iOS IPA.
- Signing credentials are not stored in Git. Android EAS-managed credentials and Apple signing setup remain required.
- Git ignore rules cover EAS local state, signing keys, certificates, provisioning profiles and environment files.

## MVP
Tank profiles; water-test journal and trends; care tasks; livestock and plant inventory; validated JSON backup/restore; local-data deletion; automated tests and static checks.

## Release blockers
- Copy the generated PNGs from the brand asset ZIP into `assets/icons/` and `assets/splash/`; verify dimensions and alpha channels.
- Generate and review the dependency lockfile; switch main CI to `npm ci`.
- Run Expo config validation and all CI checks after the assets and lockfile are present.
- Link the EAS project and configure Android signing through EAS-managed credentials.
- iOS signing requires an eligible Apple Developer account, registered bundle ID, certificate and provisioning profile.
- Produce signed builds and test installation, upgrades, icon masking, splash rendering and data persistence on physical devices.
- Complete accessibility, privacy/legal, store metadata, beta feedback and release reviews.

## Current limitations
Data is local AsyncStorage only, not encrypted by this app, and has no account/cloud sync. Backup is user-initiated. Restore rollback is best-effort and not atomic. Tankmate does not diagnose fish illness or classify water as universally safe/unsafe.

## Verification
The previous main-branch source commit passed CI and CodeQL. This branding branch is not yet verified: the PNG asset pack and reproducible lockfile still need to be added. No signed build has been produced.
