# Tankmate — Expo Android build status

**Status:** repository-side EAS configuration is prepared; Expo account ownership, project linking and Android signing are not initialized.

## Account eligibility

Expo's current Terms of Service require an account holder to be at least 16 years old **or the legal age of majority in their jurisdiction, if greater**. The Tankmate developer is 15 and is therefore not eligible to independently create or operate an Expo Services account.

Do not use a false birth date, borrow another person's login, share authentication factors, or use another person's account as a proxy to bypass this restriction. We cannot authenticate to Expo or generate signing credentials on the developer's behalf. EAS account ownership and any future project setup must wait until there is a genuinely eligible legal owner who can independently accept and comply with Expo's terms.

## Repository preparation completed

- Android application ID is fixed as `app.tankmate.mobile`.
- Expo slug and deep-link scheme are fixed as `tankmate`.
- EAS profiles are configured:
  - `development`: internal Android APK with development client.
  - `preview`: internal Android APK.
  - `production`: Android App Bundle (AAB), with remote versioning and auto-increment.
- `cli.appVersionSource` is `remote`.
- `cli.requireCommit` is enabled so builds require committed source.
- Android OS app backup is disabled.
- `.gitignore` excludes `credentials.json`, credential folders, keystores, JKS files, certificates, private keys and environment files.
- No credentials, project ID, owner slug, or fake placeholder secret has been inserted into the repository.

## Outstanding owner-side requirements

- An eligible legal owner must independently establish the Expo account/project relationship in accordance with Expo's current terms.
- An Android signing keystore must then be created and protected by that owner. Keystore files, passwords, one-time codes and access tokens must never be placed in chat or committed to GitHub.
- The six owner-approved icon/splash PNGs referenced by `app.json` are absent. No placeholder art has been substituted, and no APK/AAB can be treated as build-verified until the approved assets are restored and a real build succeeds.

## Official references

- Expo Terms of Service: https://expo.dev/terms
- Create your first build: https://docs.expo.dev/build/setup/
- Android build process and keystore handling: https://docs.expo.dev/build-reference/android-builds/
- Automatically managed credentials: https://docs.expo.dev/app-signing/managed-credentials/
- EAS credentials security: https://docs.expo.dev/app-signing/security/
