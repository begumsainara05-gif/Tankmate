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
