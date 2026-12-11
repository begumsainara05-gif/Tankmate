# Open data ingestion and licensing policy

## Purpose

Tankmate may use openly licensed data to expand species identity coverage, but every imported field must retain its own provenance. A dataset being downloadable or publicly viewable does not grant permission to redistribute it in a commercial app.

## Separate the data layers

1. **Taxonomy and identity:** scientific names, accepted names, synonyms, stable taxon identifiers and classification.
2. **Natural history:** native range, habitat and ecological observations.
3. **Aquarium husbandry:** captive temperature and water ranges, adult aquarium size, diet, social needs, tank setup and compatibility.
4. **Media:** photographs and illustrations, each with its own creator and licence.

A source suitable for one layer is not automatically suitable for another. Taxonomy or wild occurrence data must never be converted into aquarium-care recommendations.

## Current source decisions

| Source | Licence / rights | Tankmate use |
|---|---|---|
| GBIF Backbone Taxonomy | CC BY 4.0 | Suitable for attributed taxonomic identity matching and deduplication; not husbandry. |
| FishBase | CC BY-NC 4.0 | Excluded from shipped commercial data unless separate written commercial permission is obtained. |
| iNaturalist | Item-level licences | Consider only records/media whose individual licence permits the intended commercial use; retain creator attribution. |
| OATA care sheets | Customer sharing is permitted; commercial database redistribution is not established by that permission | Keep source-linked facts marked review-required until reuse permission is confirmed. |
| Other public datasets | Assess individually | No import until licence, attribution, field meaning and provenance are recorded. |

## Required ingestion record

Every imported record must retain source dataset and stable record/taxon identifier; source URL and retrieval date; exact licence and required attribution; field-level source mapping; original and normalized units; whether the fact is species-specific, population-specific or group-level; review status and reviewer/date; and known uncertainty.

## Quality gates

- Never fill missing values with guesses or AI-extracted traits without expert review.
- Never use GBIF occurrence counts or native range as proof that a fish is suitable for a home aquarium.
- Do not generalize adult size, tank volume, temperament or water parameters across a family/genus unless the source explicitly supports group-level guidance; label it clearly.
- Keep taxonomy acceptance separate from husbandry verification.
- Validate scientific-name uniqueness, stable IDs, source references, units and allowed water types in CI.
- Keep image/media rights separate from text/data rights.
- A source marked review-required is not cleared for commercial redistribution.

## Release rule

Tankmate is not commercially cleared merely because its sources are free to read or download. Production reuse requires documented permission or a compatible licence for the specific content being shipped.