# Tankmate release readiness checklist

This checklist is a release gate, not a claim that the app is ready. Check an item only after its evidence has been reviewed. A successful JavaScript export is not an installable or device-tested release.

## 1. Reproducible source and CI

- [ ] Review and merge the generated dependency lockfile PR into `branding-eas-setup` after owner approval.
- [x] Verify dependency installation, all automated test suites, TypeScript, fish import schema checks, Expo public configuration, and catalog source-integrity reporting in GitHub Actions (branding validation run 48827777218; commit `f0c4f9f0f1108934ca5698c63f11051b5b363f4f`).
- [x] Verify the branding branch validation workflow completed successfully (run 48827777218).
- [ ] Restore the approved brand assets, then run the asset preflight, Expo Doctor, and Android export gates.
- [ ] Run/review CodeQL for both `main` and `branding-eas-setup`; the workflow now targets both branches.
- [ ] Review Dependabot pull requests manually; coordinate Expo SDK, React Native, and native-module upgrades rather than merging them blindly.
- [ ] Review dependency licenses and known vulnerabilities before each release.
- [x] Record a preliminary aquarium data-source rights review in `docs/DATA_SOURCE_RIGHTS_REVIEW.md`.
- [ ] Obtain source-owner permissions or suitable commercial licenses; the preliminary review does not grant reuse rights.

## 2. App identity and build configuration

- [x] Configure app display name, URL scheme, version, Android package and iOS bundle identifier in `app.json`.
- [x] Add EAS build profiles for development APK, internal preview APK, and production Android AAB.
- [ ] Owner confirms permanent store identity and versioning policy before store submission.
- [ ] Restore and validate final launcher icon, adaptive icon, and light/dark splash artwork from the original approved asset pack.
- [ ] Link the project to the owner's authenticated EAS account.
- [ ] Configure signing through EAS-managed credentials; never commit keystores, provisioning profiles, passwords, or tokens.
- [ ] Produce signed Android and iOS artifacts where supported and retain build provenance.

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
- [x] Make Android OS backup behavior explicit in app configuration (`android.allowBackup: true`) and disclose the current behavior in the privacy draft.
- [ ] Verify the generated Android manifest and test OS backup/restore behavior on a physical device; owner must decide whether OS backup/transfer remains enabled for release.
- [ ] Document the limits of local storage protection; do not imply app-level encryption where none exists.
- [ ] Review all aquarium guidance for scope, evidence, and non-diagnostic wording.

## 6. Beta and release

- [ ] Run a private beta with freshwater and planted-tank keepers.
- [ ] Collect consented feedback and resolve high-severity usability/data-loss issues.
- [ ] Test upgrade from the previous build and confirm existing local data remains readable.
- [ ] Prepare release notes, known limitations, support process, and rollback plan.
- [ ] Obtain the owner's explicit approval before publishing, deploying, merging to `main`, or changing repository visibility.

## Current known blockers

- Latest branding validation run 48827777218 passed dependency installation, automated tests, TypeScript, fish import schema validation, Expo public configuration and the catalog integrity report. The workflow's asset-dependent Expo Doctor and Android export gate is deferred because the original approved PNG assets are absent.
- Original approved brand PNG assets are not currently present in the repository. Expo Doctor's asset-dependent check and Android export are therefore deferred; no replacement artwork is authorized.
- EAS account linking and managed Android signing are not configured; no signed APK/AAB/IPA has been produced.
- No physical-device QA evidence is recorded.
- Local-data deletion is implemented and automated tests cover success, partial removal, incomplete verification, and queue recovery; physical-device verification remains open.
- Backup restore rollback is best-effort rather than atomic. Failed writes trigger a rollback attempt and read-back verification; real-device interruption testing remains required.
- No published privacy policy, terms, or support contact. The privacy draft now explicitly discloses that Android OS backup is enabled; generated-manifest and physical-device verification, plus the owner's final backup-policy decision, remain open.
- The storage layer is local AsyncStorage, not an encrypted transactional database.

## Release decision

Tankmate must remain marked **not production-ready** until all applicable sections above have evidence, the private beta is complete, and the owner explicitly approves release.


## Consolidated readiness evidence — 2026-12-11

- [x] Expanded freshwater plant discovery with 15 additional named entries linked to Tropica catalogue or documented layouts. These are not full care profiles; unknown lighting and husbandry fields remain unspecified.
- [x] Added catalog-quality and accessibility smoke checks to the automated suite.
- [x] Expanded CodeQL trigger to the active development branch.
- [ ] Fish catalog remains below the 1,000 accepted-species target; food/care profile coverage remains incomplete.
- [ ] Plant list remains a freshwater discovery index, not a complete global plant database. Brackish/marine plants and macroalgae are not included.
- [ ] Original approved PNG artwork, EAS credentials, signed Android artifact and physical-device evidence remain missing.
- [ ] Published legal disclosures and real support contact require owner-approved details.


## Updated evidence — 2026-12-11

- [x] Latest code checkpoint passed branding validation run 48842050996, dependency lockfile verification run 48842051004 and CodeQL run 48842050958.
- [x] Plant field-evidence reporting no longer counts broad substring matches as proof; current explicit counts are 30 identities, 25 growth forms, 12 placements, 6 lighting facts and 14 beginner-difficulty facts.
- [x] Fish source-rights and plant source-rights states are reported separately from source-reference integrity.
- [ ] Commercial reuse is not yet approved: 17 fish source records and 4 plant reference records are marked `review_required`.
- [ ] Approved artwork remains absent (0/6), so no Android export or signed build exists.
- [ ] Privacy notice remains a draft; do not publish it until the owner supplies a monitored contact and approves the final wording.

## Engineering hardening update — 2026-12-11

- [x] Backup import validation rejects inventory records that mix livestock-only metadata with plant records or plant-only metadata with livestock records.
- [x] Versioned local collections reject unknown envelope fields, invalid mutations, duplicate IDs and invalid records before persistence.
- [x] Local collection read/write limits now match the backup policy: 500 tanks, 20,000 water tests, and 10,000 care-task and inventory entries.
- [x] Regression coverage added for cross-kind inventory metadata, unknown collection metadata, invalid mutations and record-limit enforcement.
- [x] Dependency-lockfile verification run 48846431504 passed the full automated test command, TypeScript and Expo public configuration for commit `88eeed3c979ca9751b78d5e1a3ed429336b97e9a`; the asset-dependent Android export remained deferred.
- [ ] The new high-severity npm audit gate has not yet completed a CI run.
- [ ] The reproducible lockfile PR #8 remains open for owner review; it has not been merged into this working branch.

## Owner scope decision — 2026-12-11

The project owner has explicitly accepted the original approved branding asset restoration and authenticated Android EAS signing as final-stage tasks. They are deferred while core app engineering, data integrity, privacy/security review, automated QA and release preparation continue. Do not generate substitute branding, configure signing, publish, or distribute a build without the required owner assets/credentials and explicit release approval. Both tasks remain mandatory before a signed production release.

## Dependency audit remediation — 2026-12-11

- [x] Added npm overrides for patched `decode-uri-component`, `image-size`, `postcss` and `tar` versions based on the advisories detected by CI.
- [ ] Re-run CI to verify the resolved dependency tree, full tests and TypeScript. Do not treat the audit as clean until the workflow reports success.
- [ ] Moderate-severity `glob` and `minimatch` findings remain under review; avoid broad major-version overrides without compatibility tests.

## Verification checkpoint — 2026-12-11, commit b5412396

- [x] Branding branch validation run 48848759934 passed: dependency audit, import tooling/schema validation, complete automated test suite, TypeScript, catalog coverage report and Expo public configuration.
- [x] High-severity npm audit gate passed after pinning patched transitive versions of `decode-uri-component`, `image-size`, `postcss` and `tar`. Moderate `glob`/`minimatch` advisories remain documented for compatibility-aware review.
- [x] CodeQL run 48848759855 passed.
- [x] Added the 400 KB npm package lockfile to this working branch from the existing lockfile PR's exact source file; no PR merge was performed.
- [ ] Dedicated reproducible-install workflow run 48848759861 is still pending; wait for `npm ci` verification before declaring lockfile verification complete.
- [ ] The original approved artwork, EAS owner signing, physical-device QA, source reuse permissions and owner-approved privacy/legal review remain release gates.

## Verification checkpoint — 12 December 2026

This checkpoint supersedes the older pending lockfile/audit notes above.

- [x] Branding branch validation passed on commit `68c446566f9bf91acf576b71edbaf017436e661d` (run 48849910185).
- [x] Dedicated reproducible-install workflow passed on the same commit (run 48849910267): lockfile refresh step, `npm ci`, automated tests, TypeScript and Expo public configuration all completed successfully. The original approved artwork was absent, so the asset-dependent Expo Doctor/Android export gate remained deferred.
- [x] CodeQL passed on the same commit (run 48849910258).
- [x] The workflow synchronized `package-lock.json` back to the branch in commit `267655529f3deb064e6a483c653b47e2aa76ae3e`.
- [x] Preliminary licensing review expanded to distinguish GBIF taxonomy/occurrence records from husbandry facts and individual image licences; no new third-party content has been imported or marked cleared.
- [ ] Re-run validation on the post-lockfile commit before treating that exact commit as the final release candidate.
- [ ] Original approved assets, authenticated EAS signing, physical-device QA, owner-approved privacy/legal details, and commercial source permissions remain open release blockers.


## Integration and main-branch verification — 12 December 2026

- [x] Integrated the app foundation, data review documentation, Android safe-area/navigation corrections, CI asset gating, and privacy backup clarification through PR #9.
- [x] PR #9 merged into `main`; merge commit: `bd6a74f1078c9f5ebc2cc8f0506dd2f68944df8c`.
- [x] Full automated test suite and TypeScript passed on the integration commit.
- [x] CodeQL passed on the integration commit after changing source URL tests to compare parsed hostnames.
- [x] Main-branch CI passed on the merge commit (run 48870068264).
- [x] Main-branch CodeQL passed on the merge commit (run 48870068306).
- [x] CI now explicitly defers Expo Doctor's asset check and Android export when approved artwork is absent; a passing CI run is not represented as a successful Android build.
- [ ] Six original approved brand PNG assets are still absent; Android export and signed APK/AAB remain unverified.
- [ ] EAS project owner linking and authenticated signing remain unconfigured.
- [ ] Physical Android device verification of the safe-area, navigation, collection filters, accessibility and data persistence remains outstanding.
- [ ] Owner-approved privacy notice, terms, support contact and child/teen distribution review remain outstanding.
- [ ] Fish and plant commercial reuse rights and species-level care-data review remain incomplete.
- [ ] No store submission or public release has been made.
