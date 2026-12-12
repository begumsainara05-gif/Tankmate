# Tankmate physical Android and accessibility QA

**Status: NOT EXECUTED — this document is a test protocol, not evidence of a device pass.**

Automated source-level checks and CI do not replace hands-on testing on the actual supported Android devices. Record the device model, Android version, app commit, build identifier, tester, date, results, and evidence for every run.

## Test setup

- Install a fresh internal APK generated from the exact candidate commit.
- Record Android device model, OS version, display size, font/display scaling, TalkBack version and app build.
- Use a non-production test dataset. Do not use real personal aquarium records in screenshots or shared logs.
- Test both fresh install and upgrade over the previous internal build when an upgrade artifact exists.

## Accessibility

- [ ] TalkBack can identify every interactive control by meaningful name and role.
- [ ] Focus order follows the visible reading and action order; no focus traps.
- [ ] Modal and bottom-sheet open/close behavior is announced and focus remains understandable.
- [ ] Selected, checked, disabled, expanded and busy states are exposed to assistive technology.
- [ ] Text remains readable at Android's largest supported font scale without clipping or hidden actions.
- [ ] Display size enlargement does not create unreachable controls or horizontal overflow.
- [ ] Text and controls have sufficient contrast in light and dark/system appearance.
- [ ] Touch targets are comfortably operable; adjacent destructive and non-destructive actions are distinguishable.
- [ ] Colour is not the only way state or warnings are communicated.
- [ ] Keyboard and switch-access navigation can reach and activate all controls.

## Interaction and layout

- [ ] Verify every bottom navigation destination and return path.
- [ ] Verify tank selection, creation, editing and deletion confirmations.
- [ ] Verify water-test entry, validation, history and chart controls.
- [ ] Verify care-task create/edit/complete/delete flows.
- [ ] Verify livestock and plant search, detail, source links and selection.
- [ ] Verify backup export, invalid backup rejection, restore confirmation and delete-all confirmation.
- [ ] Verify modal scrolling with the keyboard open and after keyboard dismissal.
- [ ] Verify Android Back button behavior on every modal and nested screen.
- [ ] Verify status/navigation bars, cut-outs, gesture navigation and safe-area insets.
- [ ] Verify narrow screen, landscape if supported, and large text.
- [ ] Verify app background/resume and process restart while saving.
- [ ] Verify low-storage and interrupted-write handling without losing previously saved data.

## Evidence record

| Field | Result |
|---|---|
| Candidate commit SHA | [REQUIRED] |
| APK build ID / URL | [REQUIRED] |
| Device model | [REQUIRED] |
| Android version | [REQUIRED] |
| Font scale / display size | [REQUIRED] |
| TalkBack version | [REQUIRED] |
| Tester and date | [REQUIRED] |
| Failed cases / issue links | [REQUIRED] |
| Overall result | NOT RUN |

Do not mark this gate complete until a real device test is performed and the evidence is attached to the release record.
