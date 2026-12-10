# Privacy and Security Baseline

## Current implementation
The prototype contains no authentication, network requests, analytics, payment SDK, or user-data persistence. The dashboard values are illustrative sample data.

## Requirements before collecting real user data
- Publish a plain-language privacy policy and terms.
- Collect only data needed for requested features.
- Explain photo access and request it only when the user chooses a photo.
- Provide export and permanent deletion.
- Use secure device storage for sensitive tokens if authentication is added.
- Use TLS for all network traffic.
- Enforce per-user authorization and database row-level security on every cloud table.
- Restrict uploaded file types, sizes, and access.
- Keep privileged keys on trusted servers; never commit secrets.
- Add dependency review, vulnerability monitoring, backups, and restore tests.
- Define data retention, account deletion, incident response, and support contact.
- Avoid precise location and contacts; neither is required for the core product.

## Repository hygiene
- Never commit .env files, credentials, signing keys, private user data, or production exports.
- Keep an .env.example with placeholders only if configuration becomes necessary.
- Rotate any credential accidentally committed and remove it from repository history where appropriate.
- Review third-party SDK privacy disclosures before adding them.

## Release gate
No public launch with real accounts until privacy, authorization, backup, deletion, and security checks have passed.