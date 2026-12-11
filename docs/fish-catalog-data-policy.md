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

## Import gate

Use `npm run validate:fish-import -- path/to/import.json` to validate an import candidate.

Use `npm run validate:fish-import -- path/to/import.json --release-ready` for the stricter release gate: at least 1,000 unique accepted species and sourced food guidance for every row.

The importer rejects duplicate slugs, duplicate scientific names, non-accepted taxonomy, missing sources, unsupported licenses, and food suggestions without feeding-specific source attribution.

## Safety boundary

Tankmate must not recommend a fish for a tank until its water-type match is clear. Variable-water species stay out of routine recommendations until their actual salinity requirements and lifecycle are reviewed. Compatibility is not inferred from a shared water type alone.
