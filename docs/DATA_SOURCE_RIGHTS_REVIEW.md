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

### OATA

- Existing references include OATA group/species care sheets.
- OATA's care-sheet index says its sheets may be downloaded and shared with customers when a retailer sells the relevant species: https://ornamentalfish.org/what-we-do/advice-information/care-sheets/.
- That retailer/customer sharing permission does not clearly grant Tankmate a right to copy or redistribute care-sheet content inside a separate commercial app, or to bulk extract its database. Do not stretch the stated permission beyond its scope.
- Keep OATA source records at `review_required` until OATA confirms the intended app use in writing. Public contact shown on OATA care-sheet material: info@ornamentalfish.org.

### Aqueon

- Existing references include Aqueon's Goldfish Care Guide and Betta Care Sheet.
- Aqueon's legal policy says site materials may be used for personal, non-commercial use and may not be reused for public or commercial purposes without express written permission: https://www.aqueon.com/legal-policy.
- Keep Aqueon source records at `review_required`. Do not copy its wording, images, downloadable care-sheet material or substantial site content into Tankmate without express written permission from Central Garden & Pet Company.
- Ask for written permission covering the exact intended use, including factual paraphrase, database extraction, attribution, updates and commercial app distribution.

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

## Additional open-data routes reviewed — 12 December 2026

### GBIF-mediated biodiversity records

- GBIF documents three dataset-level licence classes: CC0, CC BY and CC BY-NC. CC0 permits reuse without licence conditions; CC BY permits reuse with attribution; CC BY-NC is restricted to non-commercial use. See https://www.gbif.org/terms and https://www.gbif.org/terms/data-user.
- GBIF explicitly warns that publishers own or control the underlying records and that GBIF does not guarantee their accuracy. Tankmate must inspect the licence attached to each contributing dataset/record and retain the original publisher attribution.
- GBIF occurrence/taxonomic records can support identity and provenance workflows. They do not provide aquarium-specific husbandry permission or validate care values such as tank size, temperature, compatibility, diet or water parameters.
- Multimedia has its own licence field and may be more restrictive than the associated occurrence dataset. Never infer an image licence from the occurrence-record licence; verify the individual media rights. See https://techdocs.gbif.org/en/data-publishing/multimedia-publishing.
- Decision: GBIF is a candidate for a future taxonomy/provenance adapter only. No GBIF data has been imported or marked approved by this review.

### Wikimedia Commons media

- Wikimedia Commons states that each file has its own licence and attribution requirements. The file description page must be checked individually, and other rights (including trademarks, privacy and personality rights) may still apply. See https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia/en.
- CC BY, CC BY-SA and public-domain files may be reusable subject to their exact terms. CC BY-SA adaptations may require share-alike licensing, which must be assessed before inclusion in Tankmate.
- Decision: Commons is a candidate for individually reviewed species imagery only. Do not bulk-download images, hotlink by assumption, or treat Commons hosting as blanket permission. Record creator, file page, licence/version, attribution text, modification status and retrieval date per image.

### Separation of content types

Tankmate must track rights independently for (1) taxonomy/identity metadata, (2) husbandry facts, (3) explanatory prose, (4) photographs/illustrations, and (5) aggregated/database exports. Permission for one category does not grant permission for the others. Open taxonomy data must never be used as a proxy for aquarium-care evidence.

