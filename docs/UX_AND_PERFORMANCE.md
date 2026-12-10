# UX and Performance Principles

## Experience promise
Tankmate should feel calm, clear, and dependable. The interface should reduce cognitive load for aquarium keepers, not make them feel they need to become water-chemistry experts before recording a test.

## Interaction principles
- Put the next useful action near the information it belongs to.
- Keep each screen focused; use plain language and familiar labels.
- Make empty states explain what the user can do next.
- Preserve user input when validation fails.
- Confirm destructive actions and prefer archive over permanent deletion.
- Keep touch targets comfortable and maintain readable contrast.
- Avoid decorative status indicators that imply fish health or water safety.

## Speed and responsiveness
- Render a useful local screen before any optional network work.
- Keep the MVP local-first; do not block record entry on sign-in or a network.
- Use short loading states only when data is actually being read.
- Give immediate disabled/loading feedback while saving to prevent duplicate taps.
- Avoid unnecessary re-renders and expensive chart calculations on every keystroke.
- Paginate or virtualize long journals and inventories as data volume grows.
- Keep images optional, resize before storage, and lazy-load where appropriate.
- Treat save failures as visible errors and never display success before persistence completes.

## Data clarity
- Show units beside every measurement.
- Show the test date/time and distinguish missing values from zero.
- Never imply that an old measurement is current.
- Show sample/demo content only when clearly labelled; do not seed fake test values into real user records.
- Explain whether data is local, synced, backed up, or pending.

## Quality targets for beta
- A new user can create a tank and record a partial water test without a tutorial.
- Main screens remain responsive on modest Android devices.
- Common actions require as few steps as practical without hiding important context.
- Screen-reader labels and font scaling are supported.
- A failed save can be retried without retyping the entire form.


## Visual colour system
Tankmate uses a restrained freshwater palette with a clear semantic hierarchy:
- Canvas `#F4F7F3`: soft mist background that separates the app from stark white.
- Surface `#FFFFFF`: cards, sheets, and input surfaces.
- Ink `#17312B`: primary text and high-priority information.
- Muted `#64776F`: secondary labels and supporting text; contrast against white is approximately 4.76:1.
- Forest `#176B5B`: primary actions, active navigation, and key interactive accents; contrast against white is approximately 6.38:1.
- Sage `#E2F0EA`: selected states and low-emphasis aquatic surfaces.
- Sand `#F4EBDD`: occasional warm informational surfaces.
- Gold `#B58A43`: decorative highlight only; do not use for small text on white.
- Border `#DCE6DF`: quiet separation; do not rely on borders alone to communicate state.
- Danger `#B4473D`: destructive actions and error states; contrast against white is approximately 5.37:1.

Use semantic theme tokens instead of introducing one-off colour values. Keep destructive actions distinct from primary actions, preserve readable text contrast, and never use colour alone to communicate aquarium health or water safety. Review screens in light mode and with larger system font settings before release.


## Touch, type, and accessibility polish
- Keep primary and destructive actions visually distinct, with touch targets close to or above 44 logical points wherever practical.
- Give navigation tabs, form fields, task completion controls, and icon-only actions meaningful accessibility labels and state.
- Preserve platform font scaling; do not encode essential information only in colour or tiny helper text.
- Keep the bottom navigation visually stable and the modal form scrollable when the keyboard is open.
- Use consistent card radii, spacing tokens, borders, and semantic theme colours rather than isolated decorative values.
- Check narrow Android screens, larger text settings, keyboard-open states, and screen-reader navigation before beta approval.
