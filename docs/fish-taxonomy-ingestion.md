# Fish taxonomy ingestion workflow

## Goal

Build a globally useful index of at least 1,000 accepted ornamental and aquarium-relevant fish species without counting synonyms, colour morphs, trade names or duplicate records as separate species.

## Source strategy

1. Use a named Catalogue of Life / ChecklistBank release as a discovery source for candidate fish taxa. The currently documented release is COL26.11 XR (issued 2026-11-20, DOI 10.48580/dgzzc, ChecklistBank dataset key 317037). Record release name, DOI, dataset key, download date and contributing checklist/source for every record.
2. Prefer the COL Base Release when the priority is expert-vetted source data; use Extended Release only as a broader discovery pass because it programmatically integrates many additional checklists and can contain unresolved taxonomy differences. The XR release documentation notes that those integrated sources may differ in taxonomic treatment and quality.
3. COL's site states CC BY 4.0 as its general default unless otherwise indicated, but this does not erase individual contributing-source terms. Verify the actual record's source and license before production redistribution.
2. Use GBIF taxonomic matching as a secondary name-resolution check, not as a blanket license grant. Preserve match type, accepted usage key, synonym relationship, dataset/source attribution and record license.
3. Use WoRMS for online marine name verification where useful. Do not bulk redistribute the complete WoRMS database unless written permission covers that use.
4. Prefer expert-curated fish checklists and national/regional fish lists when their exact license permits commercial reuse. Exclude CC-BY-NC and unknown-license material from the production bundle.

## Two-stage pipeline

- Stage A produces a review queue only. It filters candidate fish species, merges exact duplicate scientific names, preserves source metadata and marks water type/group as unclassified. It never writes directly to the production catalog.
- Stage B requires a human reviewer to confirm accepted taxonomy, synonym handling, source-dataset license, common name, aquarium relevance and water type. Only approved rows can be transformed into the production import schema.
- The existing validate:fish-import gate remains the final production check. A 1,000-row queue is not the same as 1,000 approved catalog entries.

## Run the queue builder

Normalize a downloaded checklist into a JSON array (or a results/species array) containing rank, accepted status, scientific name, classification lineage, record identifier, source dataset and record license. Then run:

node scripts/build-fish-review-queue.mjs input.json review-queue.json

The queue output includes explicit reviewer tasks, license status, unknown water type and unknown group. It is not suitable for app recommendations until reviewed and converted through the production import validator.

## Release evidence

A release report must separately state:
- accepted unique species identities;
- duplicate/synonym candidates merged;
- records excluded for taxonomy or license uncertainty;
- freshwater, brackish, marine and variable/unknown counts;
- species with sourced food guides;
- species with each additional care fact;
- last reviewed date and source-release version.

Never describe the catalog as 1,000 care profiles when only 1,000 names are indexed.
