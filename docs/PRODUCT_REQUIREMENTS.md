# Product Requirements — Tankmate

**Status:** Draft v0.1 · **Audience:** Product, design, and engineering

## 1. Product statement
Tankmate helps freshwater and planted-tank keepers maintain a clear, consistent record of their aquariums: tank details, water tests, livestock/plants, and recurring care.

## 2. Target users
- Beginner freshwater keepers learning a repeatable care routine.
- Planted-tank keepers tracking water tests and fertilization.
- Experienced hobbyists maintaining multiple tanks and wanting searchable history.

Initial target: freshwater only. Marine/saltwater workflows are out of MVP scope.

## 3. User problems
- Test results are scattered across notebooks, photos, and spreadsheets.
- Maintenance is forgotten or inconsistently recorded.
- It is difficult to compare readings over time.
- A reading without context can be misunderstood.

## 4. MVP requirements
### P0 — required for first useful release
- Create, edit, archive, and view a tank profile.
- Store tank volume with explicit unit (L or US gal), tank type, setup date, and optional description.
- Add a dated water test with optional pH, total ammonia, nitrite, nitrate, and temperature.
- Validate numeric input and show units beside every value.
- Show a chronological reading history.
- Add, complete, reschedule, and delete maintenance tasks.
- Add livestock and plant entries with quantity and notes.
- Clearly label demo/sample data; never mix it with user records.

### P1 — after core flows are stable
- Parameter trend charts with date range and missing-data handling.
- Local notifications with permission explanation and user-controlled schedule.
- Tank summary export.
- Optional photos and backup/export.

### Explicitly out of scope for MVP
- Social feed, marketplace, chat, AI diagnosis, automatic dosing advice, treatment recommendations, public profiles, and paid subscriptions.

## 5. Non-functional requirements
- Mobile-first, accessible contrast, scalable text, touch targets around 44 pt.
- Offline-first entry experience; clear sync state when cloud sync is introduced.
- No data loss on navigation or app restart.
- Fast startup and predictable empty/loading/error states.
- Data export and account deletion before public cloud launch.
- Avoid collecting precise location, contacts, or unrelated personal data.

## 6. Success measures
Measure with opt-in, privacy-respecting analytics only after consent and policy review:
- User can create a tank and log a test without assistance.
- Returning users can find the last reading and next maintenance task quickly.
- Successful reminder completion and repeat logging.
- Crash-free sessions and data integrity.
- Qualitative feedback from real hobbyists. Revenue is not a launch acceptance criterion.

## 7. Product guardrails
Tankmate is a record-keeping and educational tool, not a substitute for qualified aquatic veterinary advice. Never state that a tank is definitively safe or healthy based on a small set of readings.