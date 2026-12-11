# Tankmate data-source rights review

**Review date:** 11 December 2026  
**Status:** Preliminary public-terms review only. This is not legal advice or permission to reproduce third-party content.

Tankmate is intended to be a commercial-capable product. A source URL, citation, or public webpage does not by itself grant permission to copy text, images, illustrations, datasets, or a substantial part of a database. Keep every source marked `review_required` until the intended use and applicable rights are confirmed.

## Findings

### Tropica Aquarium Plants

- Public copyright page: https://tropica.com/en/contact/copyright/
- Tropica states that its photos, illustrations and texts may be used only for selling/marketing Tropica products purchased from Tropica, or for non-profit purposes connected with Tropica products. It asks users to contact Tropica for other intended uses.
- The existing Tankmate plant references include Tropica catalogue and layout pages. Those references may support traceability, but they do not establish permission for Tankmate to reproduce Tropica text, imagery, illustrations, or substantial catalogue material in a commercial app.
- Do not copy Tropica descriptions, photographs, illustrations, or catalogue layouts into Tankmate unless written permission or another clearly applicable license is obtained.
- Contact listed by Tropica for permissions: tropica@tropica.dk.
- Factual plant attributes should still be reviewed independently for accuracy, database-rights implications, attribution requirements and the exact scope of any permitted use. Do not treat a citation as a license.

### FishBase

- Public license page: https://www.fishbase.org/
- FishBase currently identifies its website content as Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0), with attribution and source-link requirements for non-commercial use.
- FishBase is not currently listed as a Tankmate fish source in `src/domain/fishCatalog.ts`. Do not import its data into this commercial-capable app under the non-commercial license without written permission or a separate commercial license.
- The FishBase API documentation also describes the API as non-commercial and directs commercial users to contact the maintainers: https://fishbaseapi.readme.io/reference/license.

### OATA and Aqueon

- Existing references include OATA group/species care sheets and Aqueon care guides.
- The public pages reviewed for this checkpoint establish the source and content scope, but this review did not establish a clear commercial redistribution license for Tankmate's intended use.
- Keep all related source records at `review_required`. Ask each rights holder for written clarification covering the exact intended use: paraphrased factual care data, copied wording, database extraction, attribution, updates, and commercial distribution.
- Do not assume that linking to a care sheet permits copying its wording or bulk extracting its content.

## Required approval evidence

For each source, retain:
1. Rights holder and exact source/dataset version.
2. Written permission or the full applicable license text and version.
3. Permitted content types (facts, text, images, illustrations, taxonomic records, database exports).
4. Commercial-use, modification, redistribution, attribution and link requirements.
5. Geographic scope, term, revocation conditions and any share-alike obligations.
6. Date reviewed and reviewer.
7. A mapping from each Tankmate fact to its supporting source and permitted reuse scope.

## Current Tankmate release rule

- All 17 fish source records and all 4 plant references remain `review_required`.
- No source has been marked commercially confirmed by this review.
- Do not bulk-expand the catalog by scraping or copying these sources.
- Continue building the import/review pipeline, but only admit data after taxonomy, husbandry evidence and commercial reuse rights are independently verified.
- If permission is not granted, replace the source with a suitable openly licensed source or independently authored facts supported by sources whose terms permit the intended use.
- Have qualified counsel review any uncertain database, copyright or licensing questions before commercial distribution.
