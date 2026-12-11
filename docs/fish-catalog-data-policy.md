# Fish catalog data policy

## Launch target

Tankmate's first-launch catalog target is at least **1,000 accepted fish species**. The target is a species count, not a count of common names, colour morphs, trade names, juvenile/adult forms, or synonyms.

## Two separate completeness measures

- **Species identity index:** canonical accepted scientific name, common name, aliases, water type and a stable slug.
- **Care and food coverage:** sourced species-appropriate husbandry facts. Market food suggestions must identify prepared, frozen, live and plant-based options only when the cited source supports them.

An identity-only entry must remain labelled **Needs review**. It must never inherit a diet or feeding list merely because it belongs to the same broad family or looks similar to another fish. Group-level guidance must be visibly scoped as group-level.

## Evidence requirements

- Prefer accepted names from a taxonomic authority and record the exact source URL and reuse license.
- Merge synonyms into one accepted species record. Do not count a synonym as another species.
- Every food guide must cite a source that actually covers diet, food or feeding for that species or clearly defined group.
- Distinguish prepared staple foods from frozen/live treats and supplemental plant foods.
- Food size, feeding position, specialist diets, and captive-husbandry cautions must be recorded where the source supports them.
- Keep unknown fields explicit. Do not infer market foods from natural diet alone.
- Sources must permit reuse in a potentially commercial app. Current import gate accepts CC0-1.0 and CC-BY-4.0 only; retain attribution for CC-BY material.
- Do not ingest non-commercial-only datasets into the app's production catalog.

## Taxonomy source and licensing checks

A source being searchable through an API does not automatically grant permission to copy or redistribute its full database inside Tankmate.

- **GBIF:** inspect the exact dataset or backbone record and its license/attribution requirements. GBIF's data terms distinguish CC0, CC BY and CC BY-NC; never treat every record returned through GBIF as having one blanket license. Exclude non-commercial records from production data.
- **Catalogue of Life / ChecklistBank:** use a named release and preserve its version, DOI or dataset key, contributing checklist and license metadata. The Catalogue is an aggregation of source checklists, so verify the underlying source terms before importing any record. A public API is not a substitute for a reuse license.
- **WoRMS:** its terms describe CC-BY access for page text but explicitly prohibit redistribution of the entire database without prior written agreement. Do not bulk-copy or mirror WoRMS into the bundled catalog without written permission. If used for marine name verification, prefer its online services and retain required attribution; any distributed data must follow its current terms.

Do not combine taxonomic authorities silently. Different authorities can accept different names or synonym relationships. Store the authority and release used for each accepted name, preserve the original match response for audit, and send conflicts to manual review. Do not use an aggregator's summary license as a substitute for the license attached to the actual source dataset.

## Import gate

Use `npm run validate:fish-import -- path/to/import.json` to validate an import candidate.

Use `npm run validate:fish-import -- path/to/import.json --release-ready` for the stricter release gate: at least 1,000 unique accepted species and sourced food guidance for every row.

The importer rejects duplicate slugs, duplicate scientific names, non-accepted taxonomy, missing sources, unsupported licenses, and food suggestions without feeding-specific source attribution.

## Safety boundary

Tankmate must not recommend a fish for a tank until its water-type match is clear. Variable-water species stay out of routine recommendations until their actual salinity requirements and lifecycle are reviewed. Compatibility is not inferred from a shared water type alone.


## Current source-rights state

Every bundled fish source record currently carries an explicit `commercialReuseStatus`. Existing source records are marked `review_required`; this is intentional and does not mean the source has granted commercial redistribution rights. The catalog coverage report exposes this count and will not mark fish source rights complete until each record is individually reviewed and changed to `confirmed` with documented evidence.

## User-supplied care dataset intake

A structured CSV using the documented fish-care columns can be converted into a review-only JSON queue with:

`npm run import:fish-csv-review -- path/to/fish.csv --output=data/imports/fish-care-review.json`

The intake parser preserves the submitted field values, parses numeric units, handles quoted commas, records malformed row/column counts and flags duplicate scientific names, non-binomial placeholders, invalid ranges and other review warnings. It does not certify the author's rights, validate husbandry facts, assign a verified taxonomy authority, or publish records.

Every converted row is explicitly marked `permission_unverified`, `needs_review`, and `allowedForTankRecommendations: false`. The CSV importer is an intake/review tool only; production import remains blocked until source ownership and commercial redistribution permission are documented, taxonomy is reconciled, and each care field has adequate field-level evidence. Group-level or genus-level labels (for example `Periophthalmus sp.`) must not be represented as a species-level verified profile.

Run `npm run test:fish-csv-import` to test the parser and review-only gates. The main `npm test` suite includes this test.
