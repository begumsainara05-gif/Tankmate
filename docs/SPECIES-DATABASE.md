# Tankmate Species Knowledge Database

## Purpose

A keeper selects a species once. Tankmate resolves that selection to one canonical species record and displays the matching, reviewed care profile wherever that species is used. Habitat, diet, adult size, temperament, tank zone, and water requirements must never be copied from a different species or generated as unsupported facts.

This document defines the data contract before a remote database is connected. The current app remains local-first and has no backend or Supabase connection.

## Non-negotiable data rules

1. A scientific taxon is the canonical identity. Common names and spelling variants are aliases, not identities.
2. Every species has a stable species_id; never use a display name, list index, or common name as a foreign key.
3. A profile is usable as care guidance only when its status is published and its required fields have been reviewed.
4. Every care claim must have one or more traceable sources attached to the specific field/claim. A species page with no source is not a verified care profile.
5. Store ranges with explicit units and bounds. Do not silently convert, average conflicting sources, or present a single exact value when sources support a range.
6. Keep unknown values null/unknown. Do not fill gaps with an LLM or guess.
7. Record source title, publisher/author, URL, access date, license/usage note, and reviewer notes. Prefer reputable husbandry references, scientific institutions, and primary literature.
8. Distinguish wild habitat from recommended aquarium conditions. They are related but not interchangeable.
9. Show source attribution and last-reviewed date in the app. Flag conflicting or outdated information for review.
10. Tank-specific suitability is a separate assessment. A species profile alone cannot declare that a fish is compatible with every tank or other livestock.

## Conceptual entities

### species
Canonical organism identity shared by all keepers.
- id: immutable UUID
- slug: stable unique application key
- scientific_name: accepted binomial; unique within the catalog
- common_name: primary display name
- organism_group: fish, shrimp, snail, other_invertebrate, aquatic_plant
- water_type: freshwater, brackish, marine, variable, or unknown
- taxonomic_authority and taxonomic_reference_url: optional taxonomic provenance
- is_active, created_at, updated_at

### species_aliases
Alternative common names, regional names, former scientific names, and spelling variants.
- id, species_id, alias, language_code, alias_type
- Unique normalized alias within its language/type where possible.
- Search may return aliases, but selection always resolves to the canonical species.id.

### species_profile_versions
Immutable, reviewable snapshots of care information.
- id, species_id, version
- status: draft, in_review, published, superseded
- profile: validated structured JSON object (see contract below)
- reviewed_by, reviewed_at, published_at
- created_at, change_summary
- Unique (species_id, version). Published versions are never edited in place; create a new version.

### species_profile_sources
Source metadata for a claim.
- id, title, publisher, author, url
- source_type, published_at (nullable), accessed_at
- license_note, reliability_notes
- A source record does not itself imply endorsement or verification.

### species_profile_citations
Connects a source to a specific profile version and field.
- profile_version_id, source_id, field_path
- claim_note, evidence_type, reviewer_note
- Composite key prevents duplicate source/field links.
- Field-level citations are required for published care claims.

### User-owned tank_life entries
A user's count of a species in a tank is not part of the shared species catalog.
- Keep the existing local-first inventory record and add nullable speciesId only when a canonical catalog record is selected.
- speciesId references the canonical species ID; it is not the user's typed species name.
- Keep tankId, quantity, keeper notes, dates, and any personal observations on the user's record.
- Any keeper-entered overrides must be visibly labelled as personal notes and must not overwrite shared species facts.
- Existing records without speciesId remain valid and editable. Never auto-match old free-text records silently.

## Care profile contract

The profile object is schema-versioned and contains only structured facts:
- schemaVersion
- habitat: natural range, habitat type, water body/region, flow/substrate/vegetation notes
- diet: feeding guild, food categories, feeding notes, juvenile/adult differences where sourced
- adultSize: min/max and unit; measurement basis (standard length/total length) where known
- temperament: sourced behaviour description and sociality
- tankZone: surface/midwater/bottom/varies/unknown
- waterParameters: temperature, pH, GH, KH and salinity ranges, each with min/max/unit and applicability notes
- aquariumCare: tank-size guidance with volume unit and source context, group-size guidance, cover/plantation/flow needs
- reproduction: optional sourced notes
- cautions: known specialist needs or important limitations
- unknownFields: explicit list of fields not yet supported by adequate evidence

Do not assume every field applies to every organism. For plants, use a plant-specific profile schema (light, CO2 dependency, growth form, placement, growth rate, water parameters, propagation, and source citations), not fish fields.

## Relationship and selection flow

1. Search by common name, alias, or scientific name.
2. Display scientific name and organism group in results to disambiguate similar common names.
3. On selection, store the canonical speciesId on the user's tank inventory entry.
4. Resolve the latest published profile version for that species.
5. Render the care profile with field-level sources, units, review date, and unknown indicators.
6. If offline, serve the last successfully synced published profile from a versioned local cache and show its sync/review timestamp.
7. If no published profile exists, show the species identity and a clear “care profile not yet verified” state. Never substitute another species or invented advice.

## Database security and access

- Public/anonymous clients may read only active species, aliases, and published profile versions.
- Public clients must not write or edit shared species data.
- Catalog authoring/publishing is a trusted server-side operation; privileged credentials never ship in the Expo app or Git repository.
- User tank data is private and must be protected by ownership-based Row Level Security when accounts/cloud sync are introduced.
- A tank entry may reference only a valid species record. The foreign key must not make species catalog data user-editable.
- Define account deletion, export, backup, retention, and offline conflict rules before enabling cloud sync.
- Do not add service-role keys, database passwords, or private API tokens to app config, source, CI logs, or public assets.

## App architecture

The UI must call an application/repository interface, never Supabase directly:

Screen → species search/profile use case → species repository → local cache / remote catalog adapter

Required repository operations:
- searchSpecies(query, filters)
- getSpeciesById(speciesId)
- getPublishedCareProfile(speciesId)
- getCatalogSyncState()

Remote reads are optional and must fail safely. Cache only validated published records. Cache writes and catalog refreshes must not overwrite keeper-owned inventory notes. The shared catalog and user inventory are separate repositories.

## Rollout gates

### Gate 1 — Contract and validation
- Add typed domain models and runtime validators for species, aliases, profile versions, citations, and plant/fish profile variants.
- Add tests for duplicate IDs, invalid ranges/units, missing citations, draft visibility, alias resolution, and unknown fields.
- Preserve all existing backups and old inventory entries through a backward-compatible migration.

### Gate 2 — Curated starter catalog
- Research a deliberately small starter set.
- Record field-level sources and review each profile.
- Do not bulk-import unverified internet lists or populate unsupported care fields.
- Keep profile status unpublished until review requirements pass.

### Gate 3 — Local repository and selection UX
- Add search, disambiguation, species detail, and select-to-inventory.
- Selecting a species fills the display from the canonical profile; it does not copy the profile into editable user notes.
- Keep manual custom livestock entries for organisms not yet in the catalog.

### Gate 4 — Remote database
- Provision Supabase only after schema, migrations, RLS policies, backup/restore, and offline behavior are tested.
- Add a remote adapter behind the repository interface.
- Verify anonymous read policies, denied public writes, private user-row isolation, migration rollback, and stale-cache behavior.
- Configure credentials through secure environment/secret handling. No keys are assumed to exist today.

### Gate 5 — Expansion and maintenance
- Add freshwater fish, shrimp, snails, other invertebrates, and aquatic plants in reviewed batches.
- Add compatibility as a separate evidence-backed feature only after its own model and limitations are defined.
- Track review dates and retire superseded profiles without breaking existing inventory references.

## Current implementation status

- Current persistence is local AsyncStorage.
- Current livestock fields are manual keeper-entered notes, not a verified species database.
- Current plant catalog is a small freshwater starter suggestion list, not a complete plant knowledge database.
- Supabase is only a future option in the current architecture; no live remote database is connected.
