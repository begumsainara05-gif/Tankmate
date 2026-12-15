# Android release device QA

**Status: execution required on physical Android devices. CI export is not a substitute.**

## Test environment record
- Device model: [record]
- Android version / security patch: [record]
- Screen size / display scaling: [record]
- Tankmate version and Git commit: [record]
- Build profile and EAS build ID: [record]
- Tester and date: [record]

## Functional test cases
- [ ] Fresh install launches without crash and shows a useful empty state.
- [ ] Create, edit, switch, and delete multiple tanks; verify each tank keeps separate records.
- [ ] Add water tests with valid values; reject malformed, negative, impossible, and missing required values.
- [ ] Confirm freshwater forms do not request marine salinity fields; confirm brackish/marine forms expose the relevant fields.
- [ ] Create, edit, complete, reopen, and delete care tasks.
- [ ] Add fish and plants, edit quantities and notes, and remove inventory records.
- [ ] Search fish by common and scientific name; inspect sourced/partial/needs-review labels and source links.
- [ ] Verify species guidance never appears as verified when required fields are unknown.
- [ ] Export a backup, inspect that it contains expected collections, then restore it.
- [ ] Test malformed, oversized, wrong-version, and structurally invalid backup input; ensure existing data remains unchanged.
- [ ] Delete local data and verify all four Tankmate-owned collections are absent after app restart.
- [ ] Test app background/resume, force-stop/relaunch, orientation lock, keyboard appearance, and Android Back behavior.
- [ ] Test with no network and with slow/interrupted network when opening external references.
- [ ] Confirm no unexpected permissions are requested.

## Accessibility checks (TalkBack)
- [ ] Enable TalkBack and navigate every tab without touch exploration gaps.
- [ ] Every icon-only action announces a meaningful role and label.
- [ ] Selected tabs, selected filters, checkboxes, disabled controls, and loading states announce their state.
- [ ] Form labels, input purpose, validation errors, and required fields are announced.
- [ ] Modal focus enters the dialog, remains understandable, and returns to the trigger when dismissed.
- [ ] Android Back dismisses the expected modal without losing unrelated work.
- [ ] Text scaling at 1.3x and 1.5x does not clip critical controls or hide actions.
- [ ] Contrast remains readable in light/dark system appearance and at high contrast settings.
- [ ] Touch targets are comfortably operable and horizontal lists can be reached and scrolled.
- [ ] Charts and water trends have a text equivalent; colour is not the only signal.

## Evidence
For each failed check, record steps, expected/actual behavior, device/OS, screenshot or screen recording with private data removed, severity, and linked issue. Retest fixes on the same device and one additional supported Android version.

**Release rule:** Do not mark device QA or TalkBack as passed until a human tester records the device/build details and completes this checklist.
