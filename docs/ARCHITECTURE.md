# Architecture

## Current state
Expo + React Native + TypeScript + Expo Router. The current app is a local-first interactive MVP with AsyncStorage persistence, tank-specific water journals, care tasks, inventory, trends, and manual backup/restore. There is no backend, authentication, cloud sync, payment integration, or notification scheduling.

## Intended architecture
Use a layered design so domain rules do not depend on UI or a vendor backend.

- **Presentation:** Expo Router screens and reusable UI components.
- **Application:** use cases such as CreateTank, RecordWaterTest, CompleteTask.
- **Domain:** typed entities, units, validation, and context-aware interpretation contracts.
- **Data:** repository interfaces with a local implementation first; remote adapter later if needed.
- **Platform:** local notifications, image selection, and export adapters.

## Key decisions
1. Local-first MVP: users should be able to record information without creating an account.
2. Repository interfaces isolate persistence and allow later migration/sync.
3. Store timestamps in ISO 8601 UTC; display in device-local time.
4. Store measurements with explicit units and retain original values.
5. Use stable IDs; never use array position as identity.
6. Keep warning rules versioned and explainable.
7. Never place service-role keys or secrets in a mobile app or public repository.

## Future cloud option
Supabase may be evaluated for authentication, Postgres, and object storage. Before enabling it, define row-level security, ownership constraints, retention, backups, deletion, and offline conflict resolution. Client apps must use only appropriately scoped public keys; privileged secrets remain server-side.

## Shared species knowledge

The species catalog is a separate, read-only knowledge domain from keeper-owned tank inventory. Species selection resolves to a stable canonical species ID; common names are aliases. Care profiles are versioned, field-level sourced, reviewed records. Draft or unsourced profiles must never be presented as verified guidance. See [SPECIES-DATABASE.md](./SPECIES-DATABASE.md) for the data contract, security rules, offline cache, rollout gates, and current implementation status.

The current app has no live backend. Do not connect the UI directly to Supabase. Add a species repository interface and validated local cache first; introduce a remote read-only catalog adapter only after the schema, source review, RLS, backup, and offline behavior are tested.

## Suggested data flow
Screen → application use case → domain validation → repository interface → local store.
The UI should not query Supabase directly.

## Reliability
- Validate at every persistence boundary, including each stored record rather than only the collection envelope.
- Treat failed saves as visible errors, not silent success.
- Preserve user input after recoverable failures.
- Use schema-versioned migrations.
- Test repository behavior and domain rules independently.