# Care information expansion and evidence review — 12 December 2026

## Fish profiles expanded

Four species profiles now carry species-specific reference links and field-level provenance:

- **Betta splendens**: standard length, aquarium footprint-derived approximate volume, temperature, pH, GH, habitat, behaviour, social recommendation, food examples, low-flow planted setup, surface access and cautions.
- **Poecilia reticulata** (guppy): temperature, pH, GH, footprint-derived approximate volume, temperament, social guidance and setup guidance have been aligned to a species profile; existing OATA-supported diet and feeding fields remain separately attributed.
- **Paracheirodon innesi** (neon tetra): standard length, aquarium footprint-derived approximate volume, temperature, pH, GH, shoaling guidance, diet, food examples, temperament and setup.
- **Paracheirodon simulans** (green neon tetra): standard length, approximate footprint-derived volume, temperature, pH, GH, shoaling, diet, food examples and a specific caution about sensitive wild-caught stock and mature, stable aquariums.

All three remain **partial**, not verified. Unknown fields remain explicit. Approximate litres are derived from the source aquarium footprint using a nominal 30 cm height and must not be treated as a universal stocking guarantee. Standard length is not total length.

## Freshwater plant guidance expanded

The plant selection modal now shows the general-care reference and links directly to its source. The panel is restricted to freshwater tanks and labels its values as broad starting points rather than species-specific requirements.

Added a reusable general-care reference layer covering:
- Broad plant-oriented temperature, pH, GH (retained in ppm), and KH references.
- Photoperiod and spectrum guidance, with an explicit warning that spectrum does not measure PAR or intensity.
- General substrate texture and depth guidance.
- Root/leaf nutrient uptake, aquarium-specific fertiliser cautions, supplemental CO2 context, and general water-change examples.

These are **general freshwater planted-aquarium references**, not species-specific care profiles. Each fact carries source IDs, scope and a limitation string. Do not apply these values as universal constraints to every plant or livestock species.

## Sources and rights

New references:
- Seriously Fish species profiles for Betta splendens, Poecilia reticulata and Paracheirodon innesi.
- Aqueon Aquatic Plant Basics.
- Flowgrow Aquatic Plant Database as an identity/profile discovery reference only.

All new third-party references remain `review_required`. Their inclusion is for traceability and editorial review; it is not a grant of permission to reproduce source text, imagery, or datasets in a commercial app. No source has been falsely marked commercially approved.

## Validation

- The existing fish care-data suite checks field-level source IDs, numeric ranges, missing fields and partial/verified status consistency.
- A new plant care guidance test checks source resolution, declared general scope, explicit limitations, GH unit retention, and reuse-rights status.
- The new plant guidance test is included in `npm test`; the existing fish care-data test now also checks all four expanded species profiles and their pending source-rights status.

## Remaining work — not represented as complete

- Obtain written commercial reuse permission or replace restricted sources with appropriately licensed material.
- Review every remaining fish identity and plant entry independently; do not infer species-specific care from a group or a general guide.
- Expand coverage with independently validated, field-level care data and taxonomy review.
- Run the branch CI after this commit and resolve any failures.
- Have an aquatic-care subject matter reviewer check the final profiles before public release.
