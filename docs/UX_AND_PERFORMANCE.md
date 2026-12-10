# UX and Performance Principles

## Experience promise
Tankmate should feel calm, precise, and dependable—like premium marine hardware. The interface should reduce cognitive load, not make aquarium keepers feel they need to become water-chemistry experts before recording a test.

## Interaction principles
- Put the next useful action near the information it belongs to.
- Keep each screen focused; use plain language and familiar labels.
- Make empty states explain what the user can do next.
- Preserve user input when validation fails.
- Confirm destructive actions and prefer archive over permanent deletion.
- Keep touch targets comfortable and maintain readable contrast.
- Avoid decorative status indicators that imply fish health or water safety.
- Use cyan for interaction and focus, gold sparingly for premium or informational emphasis, and semantic status colours only when a validated rule exists.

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

## Visual system — Abyssal Slate & Bioluminescence
The app is dark-mode-first and uses centralized semantic tokens in `src/theme.ts`:
- Abyssal Obsidian canvas: `#071117`.
- Deep Trench elevated cards, sheets, and modals: `#0F202A`.
- Subtle dividers: `rgba(237,246,249,0.08)`.
- Bioluminescent Cyan interaction accent: `#2CE6D8`; filled primary actions use Abyssal Obsidian text for contrast.
- Champagne Gold premium emphasis: `#DFBE7A`; reserve it for occasional highlights.
- Seafoam Mist primary text: `#EDF6F9`.
- Slate Current secondary labels: `#7E9AA8`.
- Semantic status tokens: optimal `#22C55E`, warning `#F59E0B`, critical `#EF4444`. Status backgrounds use approximately 15% opacity.

Use clean system/geometric sans-serif typography, tabular numerals for parameter readouts, generous 16–24 point card padding, and a consistent 16-point card radius. Avoid generic bright-blue surfaces and cartoonish decorative graphics. Cyan glow/borders may identify future assistant entry points, but no assistant action should appear functional until a secure backend and consent flow exist.

Never infer aquarium safety from colour alone. The app currently records and displays readings; it does not apply universal safe/unsafe classifications or diagnose fish health. Only show a semantic status pill when the threshold is species/setup-aware, sourced, and clearly explained. Until then, show the recorded value and date without a status judgement.

## Touch, type, and accessibility
- Keep primary and destructive actions visually distinct, with touch targets close to or above 44 logical points wherever practical.
- Give navigation tabs, form fields, task completion controls, and icon-only actions meaningful accessibility labels and state.
- Preserve platform font scaling; do not encode essential information only in colour or tiny helper text.
- Keep the bottom navigation visually stable and the modal form scrollable when the keyboard is open.
- Use consistent card radii, spacing tokens, borders, and semantic theme colours rather than isolated decorative values.
- Check narrow Android screens, larger text settings, keyboard-open states, and screen-reader navigation before beta approval.
