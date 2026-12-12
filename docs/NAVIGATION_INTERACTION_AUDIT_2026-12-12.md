# Navigation and interaction audit — 2026-12-12

## Scope inspected

The app's primary surface is implemented in `app/index.tsx`. This pass inspected the five bottom-navigation destinations, the tank switcher, the two modal families (form/backup and fish details), local CRUD handlers, loading/error/empty states, and shared form controls.

## Code changes in this audit branch

- Bottom navigation now exposes tab-list/tab semantics, selected state, useful selected/unselected hints, and a larger hit area.
- Screen title is marked as a header and the page-intro region announces tab content changes politely.
- Initial tank loading exposes progress semantics and a meaningful accessibility label.
- Form modal keyboard avoidance is configured for both iOS and Android; iOS uses interactive keyboard dismissal and automatic keyboard insets. Form scroll keeps taps working while the keyboard is present.
- Fish-details scrolling and both modal dismissal paths were checked and hardened.
- The form scrim, close control, and Android back-dismiss handler cannot dismiss the form while a save is in progress.
- Shared choice and primary controls expose selected/busy/disabled states and useful tap targets.
- Added `scripts/navigation-interaction.test.mjs`, included in `npm test`, to protect the main navigation, CRUD entry points, modal/keyboard contract, loading/error/empty-state and accessibility semantics.

## Existing flows confirmed in source

- Navigation destinations: Overview, Journal, Care, My tanks, Settings.
- Tank selection switches the active tank and refreshes its tests, care tasks and inventory.
- Create/update handlers exist for tanks, water tests, care tasks and livestock/plant inventory.
- Destructive actions are confirmation-gated: tank archive, water-test removal, care-task removal, inventory removal, and whole-device local-data deletion.
- Loading, retryable load-error and multiple empty-state components are present.
- Fish details opens as a dedicated modal with sourced facts, source links, unknown-field warnings, and a route back into the inventory form.

## Verification boundary

The automated source-contract test verifies that important navigation and interaction affordances remain present. It is not a substitute for runtime UI tests. No physical device or emulator was available in this pass, so the following remain release gates:

- Exercise every tab and CRUD confirmation/cancel/save path on Android at small and large font/display scales.
- Verify keyboard resize/inset behaviour with decimal and multiline fields, Android back button, gesture navigation, and rotation policy.
- Run TalkBack end-to-end and verify focus order, announcements, modal focus containment/restoration, and dynamic text scaling. Repeat with VoiceOver if iOS remains supported.
- Test process interruption, app background/foreground, storage failures, and slow/failed notification permission paths on device.
- Confirm touch targets and contrast visually on real hardware.

## Status

**Code-level hardening and regression contract added. Device-level accessibility and interaction QA remains open.** Tankmate is not production-ready until these checks, the other release checklist gates, and owner approval are complete.
