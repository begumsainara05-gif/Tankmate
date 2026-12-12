# Tankmate Release Readiness

This document is the release gate for the current Expo application. A checked item must have evidence in CI, a reproducible test, or a recorded device/reviewer result. A feature existing in the UI is not proof that it is production-ready.

## Release principles
- Do not publish or distribute a public release without explicit project-owner approval.
- Keep aquarium records local-first until a separately reviewed sync and privacy design exists.
- Do not claim that one water reading certifies a tank as safe or diagnoses an animal.
- Never turn unreviewed taxonomy or generic group advice into species-specific husbandry instructions.
- Do not ship data whose license does not permit the intended commercial use.
- Do not gate essential animal-care information behind a subscription.

## Current implementation baseline
- [x] Expo Router application and branded theme exist.
- [x] Local repositories exist for tanks, water tests, maintenance and livestock/plants.
- [x] Local backup export and validated restore flow exist.
- [x] Backup restore validates all collections before writing and attempts verified rollback on failure.
- [x] Local data deletion flow exists.
- [x] Water test history includes freshwater and salinity-specific measurements.
- [x] Metric/Imperial preference and display/input conversions exist.
- [x] Manual livestock records support keeper-entered food, habitat and care notes.
- [x] Fish catalog supports freshwater, brackish and marine discovery, with review status and source attribution.
- [x] Plant catalog separates source-linked entries from entries needing review.
- [x] Taxonomy review queue does not automatically import candidates into the production catalog.
- [x] Catalog coverage report measures uniqueness and source-reference integrity.
- [x] CI workflows are configured for validation, tests, TypeScript, Expo configuration and catalog integrity reporting.
- [x] Latest validation commit `f0c4f9f0f1108934ca5698c63f11051b5b363f4f` passed its validation and lockfile checks.
- [ ] Android export is still unverified: the original approved PNG brand assets are absent, so the workflow intentionally defers Expo Doctor and Android export.

## Release blockers
### Build and device verification
- [ ] Latest branding-eas-setup CI run is green for every required job.
- [ ] Android production export/build completes from a clean checkout.
- [ ] Install and launch on a physical Android device.
- [ ] Verify narrow-screen layouts, horizontal scroll controls, keyboard behavior, safe areas and modal scrolling.
- [ ] Verify app resume/restart while records are being saved.
- [ ] Verify low-storage and interrupted-write behavior.
- [ ] Verify the app handles empty, large and malformed local datasets without crashing.
- [ ] Test accessibility: text scaling, contrast, touch targets, labels and screen-reader navigation.
- [ ] Verify app icon, splash screen, package identifier, versioning and Android permissions.

### Data and animal-care quality
- [ ] Reach the 1,000 unique accepted fish-species identity target with documented taxonomy provenance.
- [ ] Review every imported taxon for accepted status, synonym handling and fish classification.
- [x] Record a preliminary public-terms review in `docs/DATA_SOURCE_RIGHTS_REVIEW.md`; it identifies the current restrictions/permission gaps for Tropica, FishBase, OATA and Aqueon.
- [ ] Obtain written permission or an applicable commercial license for each source before commercial reuse; all 17 fish sources and 4 plant references remain `review_required`.
- [ ] Source each species-level care fact independently; never infer a full profile from a group-level sheet.
- [ ] Review food, natural habitat, adult size, temperature, pH, hardness, salinity, tank footprint, social needs and compatibility separately where relevant.
- [ ] Mark unknown values explicitly; do not fill gaps with plausible guesses.
- [ ] Expand plant husbandry evidence beyond identity/placement and independently review lighting, CO2, substrate, chemistry, growth and livestock interactions.
- [ ] Add separately sourced brackish and marine plant/macroalgae records before making those suggestions.
- [ ] Have experienced aquarists review high-impact care and compatibility guidance.
- [ ] Keep care-source URLs and review dates visible to users.

### Reliability, privacy and security
- [ ] Test export/restore round trips with large realistic datasets.
- [ ] Test interrupted backup restore and verify rollback behavior.
- [ ] Test deleting all local records and verify no orphaned collections remain.
- [ ] Document exactly what data stays on-device and whether any telemetry/network requests occur.
- [ ] Review dependencies, permissions and build configuration for unnecessary access.
- [ ] Add a clear privacy notice and support/contact route before public distribution.
- [ ] Define a data migration policy before changing stored record schemas.
- [ ] Review app behavior when device date/time or timezone changes.

### Product and operations
- [ ] Confirm onboarding, empty states, validation messages and destructive-action confirmations.
- [ ] Add a feedback/report-an-issue route and a process for responding.
- [ ] Prepare store listing, screenshots, icon, privacy declarations and support information if distributing through an app store.
- [ ] Validate subscription value and regional pricing before implementing billing; no billing is currently part of the MVP.
- [ ] Keep core animal-care and tank-record features available without a subscription.
- [ ] Complete a release candidate review and record the exact commit SHA.

## Current known limitations
- Fish catalog coverage is below the 1,000-species target; catalog count alone does not establish care-profile completeness.
- Many fish identities intentionally have needs_review profiles.
- Plant catalog is freshwater-only; a source-linked plant record may still have unverified care fields.
- Brackish/marine flora and macroalgae are not yet supported as recommendation catalogs.
- No cloud sync, account system, subscription billing or AI care assistant is implemented.
- A physical Android device test has not yet been recorded.
- A passing CI run does not prove store readiness or real-device usability.

## Definition of production-ready
Tankmate is production-ready only when all release blockers above are either completed or explicitly scoped out with a documented risk decision, the final candidate passes all CI gates, the Android build installs and behaves correctly on supported physical devices, data rights and animal-care claims are reviewed, and the project owner approves release.


## Consolidated release-readiness update — 2026-12-11

- [x] Added 15 freshwater plant discovery entries with explicit source scopes; entries only claim the facts the linked catalogue/layout supports.
- [x] Added catalog-quality and accessibility smoke checks to the automated suite.
- [x] Expanded CodeQL to the active development branch.
- [ ] Fish species target and species-level care/food evidence are not complete.
- [ ] Plant index remains freshwater-only and does not contain complete husbandry coverage.
- [ ] Approved brand pack, EAS credentials, signed Android artifact and physical-device evidence remain missing.
- [ ] Published legal disclosures and owner-supplied support contact remain release blockers.


## Engineering batch — 2026-12-11

- [x] Added a dedicated care-data quality test to the full automated test command. It checks source metadata, HTTPS references, source dates, fish identity uniqueness, care-fact provenance, numeric range sanity, and plant review-state integrity.
- [x] Added explicit accessibility roles and labels to all 42 Pressable controls in the primary app screen, including primary actions, filters, links and navigation shortcuts.
- [x] Added a source-level regression gate that parses JSX opening tags and fails when a Pressable lacks an accessibility role or label.
- [ ] Await the latest branch CI run for the new care-data and accessibility regression gates.
- [ ] Source-level accessibility checks do not replace TalkBack, font scaling, contrast, focus-order, touch-target and physical-device testing.


## Engineering batch — 2026-12-11 (import and evidence gates)

- [x] Added isolated automated fixtures for the fish-catalog import validator; no synthetic fixture data is added to the production catalog.
- [x] Import validation now parses source URLs and rejects malformed HTTPS URLs, non-HTTPS protocols, missing hostnames and embedded URL credentials.
- [x] Taxonomy source scope must explicitly identify taxonomy, accepted scientific names, nomenclature or checklist coverage.
- [x] Food guidance must contain at least one actual food category and cite a source whose declared scope explicitly covers food, diet or feeding.
- [x] Import regression cases cover duplicate source IDs, non-commercial license, duplicate scientific identity, non-accepted taxa, unresolved taxonomy sources, irrelevant taxonomy scope, malformed URLs, unsupported food evidence and the 1,000-species release gate.
- [ ] Latest CI run must execute the expanded full suite before these new tests are marked CI-verified.


## Engineering batch — 2026-12-11 (backup import hardening)

- [x] Backup validation now rejects unknown properties at the envelope, collection and record levels. Schema version 1 imports only its explicitly supported fields; future fields require a deliberate schema change.
- [x] Added regression cases for unexpected root, collection, tank, water-test, task and inventory properties.
- [x] Source metadata validation now parses absolute HTTPS URLs and rejects embedded credentials or missing hostnames.
- [x] EAS production Android output type is now explicitly configured as an App Bundle.
- [ ] Await CI for the latest backup-schema and source-metadata changes.
- [ ] Physical-device backup/restore testing remains required; automated fault-injection does not replace real-device verification.


## Engineering batch — 2026-12-11 (plant evidence display accuracy)

- [x] Added a field-level evidence helper so plant identity evidence cannot be mistaken for sourced lighting, placement or beginner-difficulty guidance.
- [x] Plant suggestion selection now pre-fills only attributes with explicit matching field evidence; unsupported lighting values are left blank.
- [x] Plant reference links now resolve to a source actually attached to the currently visible suggestions rather than always opening the first source in the list.
- [x] Catalog coverage reporting now counts explicit field evidence rather than broad substring matches that could overstate coverage.
- [x] Added care-data regression checks for plant evidence metadata and source-linked identity claims.
- [ ] Latest plant evidence changes require a fresh green CI run.


## Engineering batch — 2026-12-11 (privacy and owner handoff)

- [x] Added a pre-release privacy notice draft based on the current local-first application architecture.
- [x] Explicitly documented local aquarium records, backup/export responsibilities, deletion behavior, external reference links and current absence of app accounts/cloud sync.
- [ ] Privacy notice remains a draft: owner contact, effective date, age range/regions, and qualified legal review are required before public distribution.
- [ ] Re-audit final transitive dependencies, Android manifest, Expo/EAS services and diagnostics before making any final data-collection claims.
- [ ] No public privacy URL or support contact has been invented.


## Verified source-evidence checkpoint — 2026-12-11

- [x] Plant UI now pre-fills only attributes for which the catalog lists explicit field-level evidence.
- [x] Catalog report counts explicit plant evidence separately: 30 identities, 25 growth forms, 12 placements, 6 lighting facts and 14 beginner-difficulty facts.
- [x] Fish and plant sources have explicit commercial-reuse review states; report covers 17 fish sources and 4 plant references.
- [ ] All 17 fish sources and all 4 plant references remain `review_required`; commercial reuse rights are not confirmed.
- [x] Latest CI checkpoint `ba30218354eb143e32bcdb74a3c523db3a3d07d1` passed branding validation (48842050996), dependency lockfile verification (48842051004) and CodeQL (48842050958).
- [ ] Android export is still deferred: original approved branding assets remain absent (0/6).
- [ ] Privacy notice is a draft only; owner-approved contact, age/region scope and review remain required.

## Engineering hardening update — 2026-12-11

- [x] Inventory schema validation now rejects fish-only fields on plants and plant-only fields on livestock.
- [x] Versioned local storage rejects unknown collection-envelope keys and validates all repository mutations before writing.
- [x] Per-collection storage limits prevent unbounded local record growth and align with backup export/import limits.
- [x] Automated regression cases cover the new validation boundaries.
- [x] Dependency-lockfile verification run 48846431504 passed the full automated tests, TypeScript and Expo public configuration for commit `88eeed3c979ca9751b78d5e1a3ed429336b97e9a`.
- [ ] A high-severity dependency vulnerability audit was added to the branch validation workflow but has not yet completed a run.
- [ ] The lockfile pull request remains open and unmerged pending owner review.

## Owner scope decision — 2026-12-11

The owner has accepted original approved branding assets and authenticated Android signing as final-stage tasks. Continue all other engineering and QA work without waiting for those two items. They remain release gates: a production build cannot be signed, installed as a release candidate or distributed until the original approved assets and owner-authenticated signing are supplied and verified.

## Dependency audit remediation — 2026-12-11

- [x] Added npm overrides for patched `decode-uri-component`, `image-size`, `postcss` and `tar` versions based on the advisories detected by CI.
- [ ] Re-run CI to verify the resolved dependency tree, full tests and TypeScript. Do not treat the audit as clean until the workflow reports success.
- [ ] Moderate-severity `glob` and `minimatch` findings remain under review; avoid broad major-version overrides without compatibility tests.

## Verification checkpoint — 2026-12-11, commit b5412396

- [x] Full branding-branch validation passed (run 48848759934), including npm audit, all automated tests, TypeScript, catalog report and Expo configuration.
- [x] CodeQL passed (run 48848759855).
- [x] A package lockfile is now present on the working branch.
- [ ] Dedicated `npm ci` lockfile verification remains pending (run 48848759861); do not mark reproducible installs complete until it succeeds.
- [ ] Original approved brand assets and authenticated Android signing remain intentionally deferred to the final stage.
- [ ] Commercial data permissions, physical-device testing and owner-approved privacy/legal review remain open; these cannot be replaced by source-level tests.

## Verification checkpoint — 12 December 2026

- [x] Branding validation passed on commit `68c446566f9bf91acf576b71edbaf017436e661d` (run 48849910185).
- [x] Reproducible install passed on the same commit (run 48849910267), including lockfile refresh, `npm ci`, automated tests, TypeScript and Expo public configuration.
- [x] CodeQL passed on the same commit (run 48849910258).
- [x] The dependency workflow synchronized the lockfile in follow-up commit `267655529f3deb064e6a483c653b47e2aa76ae3e`.
- [ ] The exact post-lockfile commit still requires a fresh CI result before release-candidate designation.
- [ ] Approved artwork, EAS owner credentials/signing, physical-device verification, owner-approved privacy/legal content, and commercially permitted/reviewed aquarium-care data remain incomplete.
- [ ] GBIF may support licensed taxonomy/provenance data, and Wikimedia Commons may support individually licensed imagery; neither source is a substitute for independently evidenced aquarium husbandry facts. See `docs/DATA_SOURCE_RIGHTS_REVIEW.md`.


## Verified engineering checkpoint — 12 December 2026

- [x] Strict TypeScript, complete automated suite, fish-import validation, high-severity npm audit, catalog/source-integrity report and Expo public config passed in branding validation run 48951556012 on `62093a60a2851694ee6fd2a01d0da018a2c791d7`.
- [x] Reproducible dependency installation and the same test/TypeScript/Expo checks passed in run 48951556006.
- [x] Settings now discloses local storage, lack of app-level encryption, manual JSON backup and deletion limitations; Android OS app backup is disabled and asserted by the release-quality test.
- [x] Plant guidance surface now includes general substrate and water-change examples with explicit species-specific limitations.
- [ ] CodeQL run 48951556013 was pending at the time of this note.
- [ ] No signed Android artifact or physical-device evidence exists. The Expo asset-dependent Android export is deferred because the six configured image files are absent.
- [ ] Fish care is not complete: 185 identities, 120 partial profiles, 65 needing review, and 0 fully verified profiles. Coverage varies significantly by field.
- [ ] Plant care is not complete: 55 freshwater entries; only 7 have explicit lighting evidence, and the available reference layer is general freshwater guidance rather than individual plant care profiles.
- [ ] All current fish and plant sources require commercial-reuse review; qualified aquarist review and legal/source permissions remain outstanding.


## 12 Dec 2026 — fish details screen added

The livestock species picker now opens a dedicated fish detail view before selection. The screen includes species identity, care-profile review state, sourced care details, source links, explicit unknown fields, and a “Use this fish in my tank” action. The existing in-form preview also links to the full detail view. This does not change catalog verification status or fill missing care facts.

Verified branch head: `416234c391470d14aa391da1eeee0bc0be0246d5`. Branding branch validation and dependency lockfile verification passed. CodeQL was still in progress when this entry was written. Production remains blocked by missing approved assets, EAS owner/signing setup, physical Android/TalkBack testing, incomplete husbandry review and legal/support approvals.


## 12 Dec 2026 — care data and Android build preparation update

- [x] Four additional fish now have more species-specific, source-linked care profiles: cardinal tetra, zebra danio, harlequin rasbora and peppered cory. The latter retains an explicit taxonomy reconciliation note.
- [x] Six plants now have structured species-level care facts with source attribution and unknown fields, and the app displays these details when selected.
- [x] Care-data quality tests validate plant fact/source integrity; branding validation run 48953158116 and dependency verification run 48953158102 passed on `b971f011abc6dd75ed2ffa1c1c2a511556fd6825`.
- [x] EAS build configuration now requires committed source; adult owner handoff instructions are documented in `docs/EXPO_ANDROID_OWNER_HANDOFF.md`.
- [ ] Fish and plant data are not fully reviewed: 0/185 fish profiles are marked verified; plant care is still sparse beyond six exact-source profiles. All source reuse rights remain review-required.
- [ ] EAS authentication, project ID and Android signing are not complete. Expo account ownership/authentication must be handled by an eligible adult parent/legal guardian; the developer should not share credentials.
- [ ] No APK/AAB exists. The six approved app icon/splash assets are still absent, so Android export remains deferred.
- [ ] CodeQL was queued at the time of this note. Physical device/TalkBack testing and legal/privacy approvals remain separate release gates.


## 12 Dec 2026 — second care-data and build-setup checkpoint

- [x] Added five more species-specific fish profiles (platy, swordtail, common molly, cherry barb and dwarf gourami); earlier species-specific additions remain.
- [x] Expanded plant care details to 14 exact-source profiles and surfaced the information in the plant selection interface.
- [x] Automated tests, TypeScript, catalog/source-integrity checks, Expo public configuration and dependency verification passed on code checkpoint `7d7cc48f21921f3623350c37ce16a4d2636ad551`; CodeQL run 48953696665 passed.
- [x] EAS profiles are prepared and builds require committed source. Credentials and project IDs are not stored in the repository.
- [ ] Care data is still not fully reviewed: 0/185 fish profiles verified; 121 partial, 64 awaiting review; 14/56 plant entries have species-specific care profiles. All 53 source records require commercial-reuse review and qualified husbandry validation.
- [ ] EAS account/project linking and Android signing remain uninitialized. The developer is below Expo's current account eligibility threshold; do not use false age details, another person's login as a proxy, or shared credentials.
- [ ] No Android artifact exists; six approved artwork files are still absent. Physical-device/TalkBack testing and owner-approved privacy/legal content remain open release gates.



## 12 Dec 2026 — final-readiness review branch

- [x] Added a pre-release Terms of Use draft that explicitly preserves animal-care, data-loss and consumer-rights limitations for owner/legal review.
- [x] Added a support-contact setup gate; no email or support URL has been fabricated.
- [x] Added a physical Android/TalkBack QA protocol with evidence fields. This is a protocol only; no physical-device test is claimed.
- [x] Reconciled the current care-data review: 185 fish identities (121 partial, 64 needing review, 0 verified); 56 freshwater plants (14 species-specific care profiles, 5 needing review); all 53 source records remain review-required for commercial reuse.
- [x] Confirmed the six app icon/splash assets configured in app.json are absent from this branch; Android export remains intentionally blocked rather than substituting unapproved art.
- [x] Confirmed EAS project linking and Android signing are not initialized. The developer is under Expo's account age threshold; a genuinely eligible adult legal owner must independently operate the Expo account and handle credentials.
- [ ] Physical Android/TalkBack test, final dependency/data-flow privacy audit, legal approval, support contact, approved brand assets, EAS owner setup and signed installable artifact remain open.
