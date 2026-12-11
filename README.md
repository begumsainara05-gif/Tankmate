# Tankmate

**Your aquarium companion.**

Tankmate is a freshwater and planted-aquarium care journal designed around calm, clear record-keeping. The goal is not to diagnose fish or promise that a tank is safe; it is to help keepers build a dependable history of their own aquarium.

## Product principles
- **Fish-first trust:** never turn incomplete readings into a misleading health score.
- **Context over generic thresholds:** aquarium interpretation depends on species, life stage, tank maturity, pH, temperature, test method and other conditions.
- **Honest freshness:** show when information was recorded; never imply old readings describe current water.
- **Fast, calm UX:** direct actions, clear empty states, responsive feedback, and no unnecessary setup.
- **Private by default:** current MVP data stays on the device; no account or cloud sync is configured.
- **No dark patterns:** no commission-driven rankings, forced subscriptions, or manipulative reminders.

## Current MVP functionality
- Create and manage freshwater / planted tank profiles.
- Store tank details locally on the device.
- Record pH, ammonia, nitrite, nitrate, temperature, and notes.
- Browse a tank-specific chronological water journal.
- Create and complete personal care tasks.
- Switch between multiple tanks.
- Archive and restore tanks without deleting their local records.
- Track basic livestock and plant inventory per tank.
- View simple trends from recorded water-test history.
- Filter care tasks by all, open, overdue, or completed status.
- Export a user-initiated JSON backup of tanks, journal entries, care tasks, and inventory through the native share sheet.
- Validate and restore a pasted Tankmate JSON backup, with an explicit replacement warning and best-effort rollback if storage writes fail.
- Permanently delete all four Tankmate-owned local collections after explicit destructive confirmation, with verification that each storage key is absent.
- Permanently delete all four Tankmate-owned local collections through an explicit destructive confirmation, with post-delete verification.

## Technology
- React Native + Expo SDK 54
- TypeScript + Expo Router
- AsyncStorage for local MVP persistence
- GitHub Actions for backup, domain, storage, and local-data deletion tests, TypeScript checks, Expo diagnostics, and Android bundle export.
- CodeQL static analysis and Dependabot update proposals for npm packages and GitHub Actions.

## Run locally
Requirements: Node.js LTS and npm.

```bash
npm install
npx expo start
```

Use Expo Go on a compatible phone to preview the app. To run the automated validation suite and static TypeScript check:

```bash
npm test
npm run typecheck
```

## Current limitations
This is an early interactive MVP, not a production release. Automated backup, domain, storage-integrity, concurrency, restore-failure, and local-data deletion tests are included in CI. A signed Android install package, iOS build, and physical-device runtime test are not yet verified. Local data is not synced to an account or cloud; backups are user-managed. Recurring reminders and local notifications are not implemented. Restore replaces all four local collections after explicit confirmation; rollback after a storage interruption is best-effort. AsyncStorage data is not encrypted by this app.

## Aquarium safety
Tankmate is an organisational and educational tool, not a fish-health diagnosis or veterinary service. It does not apply one universal safe range to every aquarium. Users should follow the instructions for their test kit and consult qualified aquatic professionals or experienced, reputable specialists when they have concerns about fish health.

## Privacy and secrets
Do not commit credentials, signing keys, private user data, or production exports. No backend secrets are required by the current app.

## License
No license has been selected. Until one is added, all rights are reserved by the repository owner.


## Water trends
The journal trend view supports per-parameter selection and 7-day, 30-day, or all-recent-record ranges. It plots only readings saved by the user and explains when there is not enough data to show a trend.
