# User-supplied fish dataset intake — 12 December 2026

## Intake result

The first user-supplied batch contains **116 records** and **26 columns**. A local CSV parse and normalization pass completed with:

- 116 records parsed and preserved in the review queue.
- 0 rows rejected for CSV shape errors.
- 116 unique scientific-name strings within this batch.
- 87 freshwater, 4 brackish and 25 marine entries.
- 28 records carrying automated review warnings.
- 0 records cleared for production use.

The source CSV and row-level review queue are retained outside this public repository until the source rights are documented. This file intentionally contains intake counts only, not a redistribution of the supplied dataset.

## Automated warning summary

- 3 entries use genus-level placeholders rather than a species-level binomial.
- All 25 marine entries contain GH (general hardness) values. GH is not the standard primary marine-water specification; marine care data should instead model salinity/specific gravity and, where relevant, alkalinity, calcium and magnesium.
- The CSV parser preserved quoted comma-separated values and parsed numeric fields without rejecting rows.

## Required gates before production catalogue import

1. Obtain the actual licence or written permission from the data owner. Confirm it covers commercial use in Tankmate, modification/normalization, redistribution within a downloadable/mobile app, attribution, territory and duration.
2. Reconcile accepted names and synonyms against a current taxonomic authority. Genus-level placeholders must remain non-selectable as species until resolved.
3. Verify each species' adult size, suitable aquarium footprint/volume, temperature, pH, hardness, social group, diet and husbandry against species-appropriate sources.
4. Add marine salinity/specific-gravity and other relevant marine chemistry fields; do not interpret the supplied GH values as a marine-care requirement.
5. Keep all unverified rows out of stocking, compatibility and tank-volume recommendations.
6. Record field-level provenance, source URLs, licence, attribution and reviewer status.

## Current status

**Staged for review only.** The batch is not merged into the production fish catalogue, not displayed as verified care advice, and not used by tank recommendations. No deployment or publication was performed.

## Re-run

Use the existing `npm run import:fish-csv-review -- <input.csv> --output=<review-queue.json>` script to create a structured review queue from a CSV matching the 26-column intake schema. The review queue intentionally sets `allowedForTankRecommendations: false` and `commercialReuseStatus: permission_unverified` until explicit review and rights clearance.
