# Build Status

**Updated:** 2026-12-11  
**Version:** 1.0.0 · branded local-first MVP  
**Working branch:** `branding-eas-setup`

## Completed in this development batch
- Added dedicated CI validation for the branding branch: automated tests, TypeScript, Expo configuration and Expo Doctor.
- Added a conditional Android export gate so a missing brand asset pack cannot be mistaken for a successful Android build.
- Added a PNG asset preflight for required file paths, PNG signatures, dimensions and transparency-channel requirements.
- Added a branch-triggered dependency-lockfile workflow. It generates a lockfile on Node.js 22, verifies `npm ci`, runs tests and static checks, then opens a reviewable PR back to this branch. It does not merge automatically.
- Kept all signing credentials out of source control.

## Branding and build configuration
- Brand palette: deep teal `#0B3C49`, lagoon `#1F6F78`, seafoam `#7FB7A8`, sand `#E8E3D3`, amber clay `#C9864A`.
- App config specifies version 1.0.0, portrait orientation, automatic system appearance, Android package `app.tankmate.mobile`, and iOS bundle identifier `app.tankmate.mobile`.
- Expo launcher icon, Android adaptive icon, and light/dark splash asset paths are configured.
- EAS profiles cover development APK, internal preview APK, production Android AAB and production iOS IPA.

## Remaining release blockers
- The previously generated approved brand ZIP is not available in this chat's mounted files or the repository. Restore its original PNGs; do not substitute unapproved artwork. Required paths and expected dimensions are enforced by `npm run validate:brand-assets`.
- Dependency lockfile must be generated and reviewed through the new GitHub Actions workflow and its PR.
- CI results must be reviewed after the branch workflows run.
- Link the EAS project and configure Android signing through EAS-managed credentials. This requires the owner's authenticated Expo/EAS account.
- Produce a signed internal Android APK and test installation, upgrades, icon masking, splash rendering and data persistence on physical Android devices.
- Complete accessibility, privacy/legal, store metadata, beta feedback and release reviews.

## MVP and current limitations
Tank profiles; water-test journal and trends; care tasks; livestock and plant inventory; validated JSON backup/restore; local-data deletion; automated tests and static checks.

Data is local AsyncStorage only, not encrypted by this app, and has no account/cloud sync. Backup is user-initiated. Restore rollback is best-effort and not atomic. Tankmate does not diagnose fish illness or classify water as universally safe/unsafe.

## Verification status
The source changes in this batch are committed to the branding branch. Automated test and build results remain pending GitHub Actions execution. No signed build has been produced. Tankmate remains **not production-ready** until all applicable release gates are evidenced and the owner explicitly approves release.
