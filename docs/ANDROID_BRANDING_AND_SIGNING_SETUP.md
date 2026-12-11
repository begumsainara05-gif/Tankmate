# Android branding and signing setup

This guide is for preparing a reviewed Tankmate Android build. It does not authorize a public release.

## 1. Approved brand artwork

The current `app.json` already references all six required PNG files. The files are not yet present in the repository; the app configuration must keep these paths unchanged:

| File | Required export | Purpose |
|---|---|---|
| `assets/icons/icon.png` | 1024 × 1024 px, full-bleed square PNG; do not bake rounded corners into the artwork | Main app icon |
| `assets/icons/adaptive-foreground.png` | 1024 × 1024 px transparent PNG; keep the fish-and-drop mark within the central 66% safe zone | Android adaptive icon foreground |
| `assets/splash/splash.png` | 1284 × 2778 px PNG on a clean light backdrop | Full light splash artwork |
| `assets/splash/splash-dark.png` | 1284 × 2778 px PNG on a deep dark backdrop | Full dark splash artwork |
| `assets/splash/splash-mark.png` | Centered logo/mark on a transparent PNG background; high contrast on light surfaces | Light splash-screen logo layer |
| `assets/splash/splash-mark-dark.png` | Centered logo/mark on a transparent PNG background; high contrast on dark surfaces | Dark splash-screen logo layer |

The splash backgrounds and splash marks are separate assets by design: the full-screen images provide the composed light/dark splash artwork, while the transparent marks are used by the Expo splash-screen plugin over the configured brand background colors. Keep the logo centered and comfortably clear of the screen edges. The adaptive foreground needs a visual safe-zone review because an image header alone cannot prove that its visible pixels fit inside Android's mask-safe area.

Brand direction already approved for Tankmate:

- Deep teal: `#0B3C49`
- Dark teal: `#071F27`
- Natural lagoon / aquatic accent colors
- Product name: Tankmate
- Tagline: “Know your water. Grow your tank.”

Artwork must be original or supplied with clear rights for app/commercial use. Do not use copied aquarium-brand logos, stock artwork without an appropriate licence, or temporary placeholders. Keep the icon legible at small sizes and do not bake a rounded launcher mask into the square icon.

After adding the six files, run:

```bash
npm ci
npm run validate:brand-assets
npx expo-doctor
npx expo export --platform android
```

The asset preflight checks that all six files are PNGs with the required dimensions and that the adaptive foreground and splash marks include an alpha channel. It cannot determine visual quality, contrast, centering, actual transparent pixels, or the adaptive-icon safe zone; those require visual inspection before approval. Expo's current guidance recommends PNG app assets and a separate Android adaptive-icon foreground layer. See [Expo app icon and splash documentation](https://docs.expo.dev/develop/user-interface/splash-screen-and-app-icon/).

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

- [ ] Six approved original PNG assets supplied and committed.
- [ ] Brand asset preflight, Expo Doctor and Android export pass.
- [ ] EAS project linked to the correct owner account.
- [ ] Android keystore generated and securely retained by EAS.
- [ ] Preview APK built and installed.
- [ ] Physical-device, accessibility, navigation, data persistence and regression checks completed.
- [ ] Privacy notice, support contact, data declarations and source/licence review approved.
- [ ] Production AAB built and independently checked.
- [ ] Explicit owner authorization for any store submission or public release.

A green source-code CI run is not proof that an APK/AAB was built or that the app is release-ready.
