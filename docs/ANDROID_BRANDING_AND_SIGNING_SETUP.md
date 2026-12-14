# Android branding and signing setup

This guide is for preparing a reviewed Tankmate Android build. It does not authorize a public release.

## 1. Required Android icon artwork

The current `app.json` references two required PNG files. Both are present in the repository and validated by CI:

- `assets/icons/icon.png` — 1024 × 1024 px square launcher icon.
- `assets/icons/adaptive-foreground.png` — 1024 × 1024 px transparent adaptive foreground.

The current splash configuration uses solid background colors and does not reference splash PNG files. The optional four light/dark splash illustrations described below are not required for the current Android export. Do not change `app.json` to reference them until they are supplied and validated.

## 1A. Optional splash artwork

The optional splash artwork paths below are not referenced by the current `app.json` and are not build blockers:

- `assets/icons/icon.png` — 1024 × 1024 px square PNG; complete launcher icon artwork, without pre-rounded corners.
- `assets/icons/adaptive-foreground.png` — 1024 × 1024 px transparent PNG; foreground mark only, centered with generous clear space so Android's adaptive-icon mask does not crop it.
- `assets/splash/splash.png` — 1024 × 1024 px transparent PNG for the light splash configuration.
- `assets/splash/splash-dark.png` — 1024 × 1024 px transparent PNG for the dark splash configuration.
- `assets/splash/splash-mark.png` — 1024 × 1024 px transparent PNG containing the light-mode splash mark.
- `assets/splash/splash-mark-dark.png` — 1024 × 1024 px transparent PNG containing the dark-mode splash mark.

Brand direction already approved for Tankmate:

- Deep teal: `#0B3C49`
- Dark teal: `#071F27`
- Natural lagoon / aquatic accent colors
- Product name: Tankmate
- Tagline: “Know your water. Grow your tank.”

Artwork must be original or supplied with clear rights for app/commercial use. Do not use copied aquarium-brand logos, stock artwork without an appropriate licence, or temporary placeholders. Keep the icon legible at small sizes. The app configuration already supplies the splash background colors, so transparent logo artwork is appropriate.

After any optional artwork/configuration change, run:

```bash
npm ci
npm run validate:brand-assets
npx expo-doctor
npx expo export --platform android
```

Expo's current guidance recommends PNG assets, a square icon of at least 512 px (1024 × 1024 is a good working size), and transparent splash artwork. Android adaptive icons use a separate foreground layer and configured background color. See [Expo app icon and splash documentation](https://docs.expo.dev/develop/user-interface/splash-screen-and-app-icon/).

## 2. Link Tankmate to an Expo/EAS owner account

The repository already has `eas.json` with three profiles:

- `development`: internal development APK
- `preview`: internal testing APK
- `production`: Android App Bundle (AAB)

The project is not yet linked to an Expo/EAS project. The app's Android application ID is already set to `app.tankmate.mobile`; do not change it casually because it identifies the app.

A parent/guardian should manage any developer accounts and account-level agreements required for a minor. Do not share passwords, one-time codes, recovery codes, or access tokens in chat or commit them to GitHub.

On a trusted computer with the repository cloned, the account owner can run:

```bash
npm ci
npx eas-cli@latest login
npx eas-cli@latest whoami
npx eas-cli@latest init
```

During `eas init`, select the intended owner account and create/link the EAS project for the existing Tankmate app. EAS will add `owner` and `extra.eas.projectId` to the app config. Review those changes before committing them to the private project workflow. Do not create a second EAS project if one already exists.

Official setup guide: [Create your first EAS build](https://docs.expo.dev/build/setup/) and [EAS CLI reference](https://docs.expo.dev/eas/cli/).

## 3. Generate Android signing credentials securely

After the EAS project is linked and the brand assets pass validation, the account owner can create an internal preview build:

```bash
npx eas-cli@latest build --platform android --profile preview
```

If EAS asks about Android credentials and this is the first build, choose the option to generate a new Android keystore. EAS can store and manage it securely. Keep the keystore private; never put a keystore, `credentials.json`, passwords, or tokens in the Git repository, screenshots, or chat.

The preview profile is configured to produce an installable APK for internal device testing. Install it on the target Android phone and verify the complete app before considering a store build.

Official signing guidance: [Expo app credentials](https://docs.expo.dev/app-signing/app-credentials/) and [Android build process](https://docs.expo.dev/build-reference/android-builds/).

## 4. Production artifact (not an automatic publication)

Only after preview testing, privacy/legal review, data-source rights review, and owner approval should the account owner request the production AAB:

```bash
npx eas-cli@latest build --platform android --profile production
```

This creates a store-uploadable build artifact; it does not publish the app. Store submission and release are separate steps and require explicit owner approval.

## Current status

- [x] The two PNG assets referenced by the current app config are committed.
- [ ] Optional light/dark splash illustrations supplied (not required by the current config).
- [ ] Brand asset preflight, Expo Doctor and Android export pass on the latest commit.
- [ ] EAS project linked to the correct owner account.
- [ ] Android keystore generated and securely retained by EAS.
- [ ] Preview APK built and installed.
- [ ] Physical-device, accessibility, navigation, data persistence and regression checks completed.
- [ ] Privacy notice, support contact, data declarations and source/licence review approved.
- [ ] Production AAB built and independently checked.
- [ ] Explicit owner authorization for any store submission or public release.

A green source-code CI run is not proof that an APK/AAB was built or that the app is release-ready.
