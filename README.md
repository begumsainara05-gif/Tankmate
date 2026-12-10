# Tankmate

**Your aquarium companion.**

Tankmate is a freshwater and planted-aquarium management app focused on reliable record-keeping, maintenance routines, and understandable water-parameter history.

> Project status: early MVP scaffold. Not production-ready. No real user data, backend credentials, or production services are included.

## Product principles

- Accuracy and transparency before automation.
- Tank-specific context; never imply one universal safe range fits every species and setup.
- User control over reminders and data.
- Private by default, minimal data collection.
- Educational guidance, not veterinary diagnosis.
- Build a dependable journal before adding social, marketplace, or AI features.

## MVP scope

1. Tank profiles (volume, units, tank type, setup date, optional photo).
2. Water test logs (pH, ammonia, nitrite, nitrate, temperature).
3. Historical readings and trends.
4. Maintenance tasks and local reminders.
5. Livestock and plant inventory with notes.
6. Context-aware educational flags with transparent explanations.
7. Exportable tank summary.

## Repository

- `docs/` — product, architecture, data, safety, privacy, and delivery documents.
- `src/` — application source.
- `app/` — Expo Router routes.
- `assets/` — app assets.

## Local development

Requirements: Node.js LTS and npm.

```bash
npm install
npx expo start
```

Use Expo Go to preview on a compatible phone. The app scaffold is being established; backend, authentication, cloud sync, subscriptions, and production notifications are intentionally not configured yet.

## Important safety note

Tankmate must not present generic thresholds as a guarantee of safety. Interpretation depends on species, life stage, freshwater system, test method, temperature, pH, acclimation, and tank maturity. Any warning shown in the MVP is educational and should explain its assumptions and uncertainty.

## License

No license has been selected yet. Until one is added, all rights are reserved by the repository owner.
