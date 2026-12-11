# Privacy and Security Baseline

## Current implementation
- Tank profiles, water tests, care tasks, and livestock/plant inventory are stored locally on the device using AsyncStorage.
- A user can explicitly export these records as JSON through the native share sheet and can restore a validated Tankmate backup.
- There is no configured account system, remote database, cloud sync, analytics service, or automatic off-device backup.
- Local AsyncStorage records are not encrypted by this app. A device-level compromise or someone with access to an unlocked device may expose them.
- Exported JSON can include tank names, dates, and keeper-written notes. The user chooses the share destination; the app cannot control how that destination stores or forwards the file.

## Requirements before public release
- Publish a plain-language privacy policy, terms, support contact, and accurate store privacy disclosures.
- Explain that records are local-only and that uninstalling or losing the device may make records unrecoverable unless the user exported a backup.
- Explain backup export and restore clearly; warn that restore replaces all four local collections and that rollback after a storage interruption is best-effort.
- Provide a clear way to permanently delete local records and verify deletion behavior.
- Collect only data needed for requested features.
- Request photo/media access only when a feature actually needs it and the user chooses that action.
- If cloud sync is ever added, define authentication, per-user authorization, row-level security, transport encryption, retention, deletion, backups, and offline conflict resolution before implementation.
- Keep privileged keys on trusted servers; never commit secrets or expose server credentials in client code.
- Add dependency review, vulnerability monitoring, incident response, and backup/restore drills.
- Review third-party SDK privacy disclosures before adding them.
- Avoid precise location and contacts; neither is required for the core product.

## Repository hygiene
- Never commit credentials, signing keys, private user data, or production exports.
- Keep an .env.example with placeholders only if configuration becomes necessary.
- Rotate any credential accidentally committed and remove it from repository history where appropriate.
- Review dependency changes and native module compatibility before upgrading Expo SDK packages.

## Release gate
No public launch until privacy/legal disclosures, local-data deletion, backup/restore, device security, dependency review, and release checks have passed.

## Local data deletion

The My tanks screen now includes a user-initiated permanent deletion action. It names the four Tankmate-owned AsyncStorage collections, asks for destructive confirmation, recommends exporting a backup first, and verifies that those keys are absent after the storage removal call. The deletion operation is serialized with other Tankmate storage work.

This does not guarantee secure erasure from device backups, filesystem snapshots, or platform-managed storage. It is a user-facing removal of the app's four current local collections, not a forensic wipe. Verify the behavior on supported physical devices before release.
