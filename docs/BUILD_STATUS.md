# Build Status

**Updated:** 2026-12-11  
**Version:** 0.2.0 · local-first MVP development

## Implemented in repository
- Product requirements, architecture, data model, roadmap, decision log, safety guidance, privacy/security baseline.
- Expo Router / React Native / TypeScript scaffold.
- Responsive-feeling mobile dashboard with Overview, Journal, Care, and My tanks sections.
- Create aquarium flow with name, volume, unit, freshwater/planted type, and setup date.
- Local tank persistence with schema version check and archive support at repository layer.
- Water-test entry for pH, ammonia, nitrite, nitrate, temperature, and notes.
- Water-test validation and local journal history.
- User-created maintenance tasks and completion toggles.
- Separate versioned local repositories for tanks, water tests, and maintenance tasks.
- GitHub Actions TypeScript-check workflow.

## Important limitations
- No Android/iOS build or runtime test has been run from this environment.
- GitHub Actions has been configured, but its first run must be inspected for actual compiler results.
- Data is local to the device and is not synced or backed up.
- No tank editing UI, livestock/plant inventory, image attachments, charts, notifications, export, auth, cloud backend, or account deletion flow yet.
- Sample/demo readings have been removed from the active dashboard; empty states guide users to enter their own measurements.
- No fish-health scoring or universal safe-range claims are implemented.

## Readiness
This is an interactive early MVP, not production-ready. Production status requires tested builds, robust migrations and recovery, backup/export/deletion, accessibility checks, privacy/legal review, security review, and closed-beta feedback.

## Next priorities
1. Inspect CI run and resolve compiler failures.
2. Add edit/archive flows for tanks and edit/delete for journal entries.
3. Add livestock and plant inventory.
4. Add chart visualisations after sufficient real readings exist.
5. Add flexible care scheduling and local notifications.
6. Add export and backup/restore.
