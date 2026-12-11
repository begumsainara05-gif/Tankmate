# Tankmate release readiness checklist

This checklist is a release gate, not a claim that the app is ready. Check an item only after its evidence has been reviewed. A successful JavaScript export is not an installable or device-tested release.

## 1. Reproducible source and CI

- [ ] Generate and review a package lockfile using the project's supported Node/npm versions.
- [ ] Commit the lockfile and change CI from `npm install` to `npm ci`.
- [ ] Confirm a clean checkout installs and builds without relying on a developer's local cache.
- [x] Keep unit/domain tests, TypeScript, Expo Doctor, Android export, and CodeQL green in CI (latest successful runs: CI 48700178823; CodeQL 48700178741).
- [ ] Review Dependabot pull requests manually; coordinate Expo SDK, React Native, and native-module upgrades rather than merging them blindly.
- [ ] Review dependency licenses and known vulnerabilities before each release.

## 2. App identity and build configuration

- [ ] Confirm the permanent Android application ID and iOS bundle identifier with the owner before setting them.
- [ ] Confirm app display name, URL scheme, versioning policy, and supported platforms.
- [ ] Create final app icon, adaptive icon, splash assets, and store screenshots.
- [ ] Configure EAS or another documented build pipeline only after identity is approved.
- [ ] Store signing credentials in the build provider's secret store; never commit keystores, provisioning profiles, passwords, or tokens.
- [ ] Produce signed Android and iOS artifacts and retain build provenance.

## 3. Data integrity and recovery

- [ ] Test first launch, app restart, force-stop, device reboot, and upgrade persistence on physical Android devices.
- [ ] Test all CRUD flows across multiple tanks and large histories.
- [ ] Test export, fresh-install restore, malformed backup rejection, duplicate IDs, missing tank references, and older schema handling.
- [ ] Test storage failures during every restore write and verify the documented best-effort rollback behavior on physical devices.
- [ ] Confirm restore replacement counts and user confirmation text match the actual collections.
- [x] Add automated restore fault-injection tests, including read-back verification of rollback and a simulated rollback that fails verification.
- [x] Add a user-facing permanent local-data deletion workflow with an explicit destructive confirmation.
- [x] Add automated verification that every Tankmate-owned storage key is absent after deletion; physical-device verification remains open.
- [ ] Clearly explain that uninstall/device loss can remove local-only data and that backups are user-managed.

## 4. Device UX and accessibility

- [ ] Test on a range of Android screen sizes and at least one iOS device if iOS is supported.
- [ ] Test keyboard overlap, scrolling, modal dismissal, rotation policy, and interrupted app lifecycle.
- [ ] Test TalkBack/VoiceOver navigation, meaningful labels, focus order, selected/checked states, and dynamic text scaling.
- [ ] Check contrast, touch target sizes, error messages, empty states, and loading states.
- [ ] Verify chart values remain understandable without relying on color or visual bars alone.
- [ ] Profile launch time, scrolling, and memory with realistic tank and journal volumes.

## 5. Privacy, security, and legal

- [ ] Publish a plain-language privacy policy that accurately describes local storage, backup sharing, and the absence/presence of telemetry.
- [ ] Publish terms of use and a working support contact.
- [ ] Complete store privacy/data-safety declarations based on the final dependency and data-flow audit.
- [ ] Verify no credentials, personal backups, debug exports, or signing files are present in Git history or release artifacts.
- [ ] Review Android backup behavior and device-level backup implications for AsyncStorage.
- [ ] Document the limits of local storage protection; do not imply app-level encryption where none exists.
- [ ] Review all aquarium guidance for scope, evidence, and non-diagnostic wording.

## 6. Beta and release

- [ ] Run a private beta with freshwater and planted-tank keepers.
- [ ] Collect consented feedback and resolve high-severity usability/data-loss issues.
- [ ] Test upgrade from the previous build and confirm existing local data remains readable.
- [ ] Prepare release notes, known limitations, support process, and rollback plan.
- [ ] Obtain the owner's explicit approval before publishing, deploying, or changing repository visibility.

## Current known blockers

- No committed dependency lockfile; CI currently installs with `npm install`.
- No confirmed permanent Android/iOS identifiers, final icon/splash assets, or signed builds.
- No physical-device QA evidence in the repository.
- Local-data deletion is implemented and automated tests cover success, partial removal, incomplete verification, and queue recovery; physical-device verification remains open.
- Backup restore rollback is best-effort rather than atomic. Failed writes trigger a rollback attempt and read-back verification; real-device interruption testing remains required.
- No published privacy policy, terms, or support contact.
- The storage layer is local AsyncStorage, not an encrypted transactional database.

## Release decision

Tankmate must remain marked **not production-ready** until all applicable sections above have evidence, the private beta is complete, and the owner explicitly approves release.
