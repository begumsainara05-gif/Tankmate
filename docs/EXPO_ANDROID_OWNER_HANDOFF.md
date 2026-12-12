# Tankmate — Expo Android build owner handoff

**Status:** repository-side EAS configuration is prepared; Expo project ownership and Android signing are not yet initialized.

## Safety and account ownership

Expo's current Terms of Service require an account holder to be at least 16 years old **or the legal age of majority in their jurisdiction, if greater**. The Tankmate project owner is under that threshold. A parent or legal guardian who is an adult must therefore own and operate the Expo account and perform the authentication and signing steps. Do not create an account using a false birth date, borrow another person's login, or share account passwords or authentication codes.

The adult account owner should sign in on their own device. Tankmate's developer should never send passwords, one-time codes, keystore files, keystore passwords, or private access tokens in chat or commit them to GitHub.

## Repository preparation completed

- Android application ID is fixed as `app.tankmate.mobile`.
- Expo slug and deep-link scheme are fixed as `tankmate`.
- EAS profiles are configured:
  - `development`: internal Android APK with development client.
  - `preview`: internal Android APK.
  - `production`: Android App Bundle (AAB), with remote versioning and auto-increment.
- `cli.appVersionSource` is `remote`.
- `cli.requireCommit` is enabled so EAS builds require committed source.
- Android OS app backup is disabled.
- `.gitignore` excludes `credentials.json`, credential folders, keystores, JKS files, certificates, private keys and environment files.
- No credentials, project ID, owner slug, or fake placeholder secret has been inserted into the repository.

## Adult owner setup — Android preview APK

Run these steps in a trusted working copy of the Tankmate repository, on the adult owner's own computer:

1. Install a supported Node.js version (the repository requires Node 22.13 or newer).
2. Sign in to the adult owner's Expo account with the EAS CLI:
   ```sh
   npx eas-cli@latest login
   ```
3. Initialize/link the EAS project for Android:
   ```sh
   npx eas-cli@latest build:configure --platform android
   ```
   If prompted to create a new EAS project, the adult owner should confirm the project belongs to their account. Keep the generated `extra.eas.projectId` and Expo owner metadata in the app configuration.
4. Confirm the app configuration still reports the package `app.tankmate.mobile`:
   ```sh
   npx expo config --type public
   ```
5. Once all configured app assets exist, request the internal preview APK:
   ```sh
   npx eas-cli@latest build --platform android --profile preview
   ```
6. When EAS asks about Android signing credentials and no keystore exists, the adult owner should choose **Generate new keystore** and let EAS manage it remotely. Keep a secure owner-controlled recovery record. Never commit the keystore or its passwords.

The preview build is for controlled installation/testing. It is not a public release and does not submit the app to Google Play.

## Current handoff boundary

The EAS account login, EAS project ID, and Android keystore do not exist in this repository yet. Those are account-owner operations and cannot be safely or truthfully completed by an unauthenticated build agent. The configured Expo icon and splash image files are also still absent, so a build must wait until the owner-approved assets are supplied. Do not substitute placeholder artwork.

## Official references

- Expo Terms of Service: https://expo.dev/terms
- Create your first build: https://docs.expo.dev/build/setup/
- Android build process and keystore handling: https://docs.expo.dev/build-reference/android-builds/
- Automatically managed credentials: https://docs.expo.dev/app-signing/managed-credentials/
- EAS credentials security: https://docs.expo.dev/app-signing/security/
