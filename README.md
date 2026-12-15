# Tankmate

**Know your water. Grow your tank.**

Tankmate is a freshwater and planted-aquarium care journal designed around calm, clear record-keeping. It helps keepers build a dependable history of their aquarium; it does not diagnose fish or promise that a tank is safe.

## Brand
- Deep teal: `#0B3C49`
- Lagoon: `#1F6F78`
- Seafoam: `#7FB7A8`
- Sand: `#E8E3D3`
- Amber clay: `#C9864A`
- Dark splash: `#071F27`

Required launcher artwork is in `assets/icons/`: `icon.png` and `adaptive-foreground.png`. The current Expo splash configuration uses solid deep-teal backgrounds and does not reference splash PNGs. Optional light/dark splash artwork can be added later without blocking the current Android export.

## Product principles
- Fish-first trust; never turn incomplete readings into a misleading health score.
- Aquarium context matters; do not imply one universal safe range.
- Show when information was recorded.
- Calm UX, direct actions and clear empty states.
- Private by default: local-only data, no account or cloud sync.
- No commission-driven rankings, forced subscriptions or manipulative reminders.

## MVP
Tank profiles; water parameter journal and trends; care tasks; livestock and plant inventory; validated JSON backup export/restore; explicit local-data deletion.

## Technology
React Native, Expo SDK 58, TypeScript, Expo Router and AsyncStorage. GitHub Actions runs automated tests, TypeScript, Expo configuration checks and catalog integrity reporting. The SDK migration workflow also validates the two icon assets referenced by `app.json`, runs Expo Doctor, performs an Android JavaScript export, and audits complete and production dependency trees. A JavaScript export is not a signed APK/AAB or physical-device test.

## Run locally
Requires Node.js 22 and npm.
```bash
npm install
npx expo start
npm test
npm run typecheck
npx expo-doctor
```

## EAS builds
One-time account setup:
```bash
npx eas-cli login
npx eas-cli project:init
```
Internal Android APK:
```bash
npx eas-cli build --platform android --profile preview
```
Play Store Android AAB:
```bash
npx eas-cli build --platform android --profile production
```
App Store iOS IPA:
```bash
npx eas-cli build --platform ios --profile production
```
Development client APK:
```bash
npx eas-cli build --platform android --profile development
```

EAS will guide Android signing setup; use EAS-managed credentials. iOS distribution requires an eligible Apple Developer account and Apple signing/provisioning. Never commit passwords, tokens, keystores, certificates, provisioning profiles or `.env` files. Build creation is separate from store submission and release.

## Limitations and safety
This is an early local-first MVP, not a production release. Data uses AsyncStorage, is not encrypted by this app, and has no cloud sync. Backups are user-managed. Restore rollback is best-effort, not an atomic transaction. The two icon assets currently referenced by `app.json` are present; optional splash artwork is not required by the current configuration. No signed installable build or physical-device QA has been recorded. Tankmate is not a fish-health diagnostic or veterinary service.

## License
No license has been selected; all rights are reserved by the repository owner.
