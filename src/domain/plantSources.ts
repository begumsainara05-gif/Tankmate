export type PlantReference = {
  id: string;
  /** Rights for commercial reuse have not been approved unless explicitly confirmed. */
  commercialReuseStatus: "review_required" | "confirmed";
  publisher: string;
  title: string;
  url: string;
  accessedOn: string;
  scope: string;
};

export const plantReferences: readonly PlantReference[] = [
  {
    id: "tropica-plant-catalog",
    commercialReuseStatus: "review_required",
    publisher: "Tropica Aquarium Plants",
    title: "The right plants — plant catalogue",
    url: "https://tropica.com/en/plants",
    accessedOn: "2026-12-11",
    scope: "Plant identity, growth form, placement, difficulty and selected care descriptions for entries explicitly listed in the catalogue."
  },
  { id: "tropica-1-2-grow", commercialReuseStatus: "review_required", publisher: "Tropica Aquarium Plants", title: "The right plants — 1-2-Grow! catalogue", url: "https://tropica.com/en/plants/1-2-grow", accessedOn: "2026-12-11", scope: "Exact plant identities, growth form, selected difficulty statements and individual notes listed for each named plant. Not a complete husbandry profile." },
  { id: "tropica-layouts", commercialReuseStatus: "review_required", publisher: "Tropica Aquarium Plants", title: "Aquarium layout 89 — plant list", url: "https://tropica.com/ProductMedia/Layouts/L089/781_UK.pdf#page=1", accessedOn: "2026-12-11", scope: "Plant identities and documented background use in this layout only; not a complete species-level care profile." },
  { id: "tropica-layout-60", commercialReuseStatus: "review_required", publisher: "Tropica Aquarium Plants", title: "Aquarium layout 60 — plant list", url: "https://tropica.com/ProductMedia/Layouts/L060/752_UK.pdf#page=1", accessedOn: "2026-12-12", scope: "Plant identities and documented placement in layout 60 only; not a complete species-level care profile." },
  { id: "tropica-layout-jungle", commercialReuseStatus: "review_required", publisher: "Tropica Aquarium Plants", title: "Jungle-style aquarium layout — plant list", url: "https://tropica.com/ProductMedia/Layouts/L065/757_UK.pdf#page=1", accessedOn: "2026-12-11", scope: "Plant identities and appearance in this documented aquarium layout only; not a complete species-level care profile." },
  {
    id: "aqueon-aquatic-plant-basics",
    commercialReuseStatus: "review_required",
    publisher: "Aqueon",
    title: "Aquatic Plant Basics",
    url: "https://www.aqueon.com/resources/care-guides/aquatic-plant-basics",
    accessedOn: "2026-12-12",
    scope: "General freshwater planted-aquarium guidance: broad water ranges, lighting duration and spectrum, substrate, root/leaf nutrient uptake, fertiliser selection and supplemental CO2. These are broad starting points, not species-specific requirements."
  },
  {
    id: "flowgrow-aquatic-plant-database",
    commercialReuseStatus: "review_required",
    publisher: "Flowgrow",
    title: "Aquatic Plant Database",
    url: "https://www.flowgrow.de/db/aquaticplants/",
    accessedOn: "2026-12-12",
    scope: "Discovery and cross-checking of individual aquatic plant identities and selected profile attributes. A database listing alone is not sufficient evidence for every care field; inspect the individual plant page and rights before reuse."
  },

  {
    id: "tropica-anubias-barteri-nana",
    commercialReuseStatus: "review_required",
    publisher: "Tropica Aquarium Plants",
    title: "Anubias barteri nana — plant profile",
    url: "https://tropica.com/products/anubias-barteri-nana-101",
    accessedOn: "2026-12-12",
    scope: "Named cultivar profile: rhizomatous growth, slow growth, approximate height, low light/CO2, hardscape attachment, rhizome planting caution and beginner difficulty."
  },
  {
    id: "tropica-microsorum-pteropus",
    commercialReuseStatus: "review_required",
    publisher: "Tropica Aquarium Plants",
    title: "Microsorum pteropus — Java fern plant profile",
    url: "https://tropica.com/en/plants/plantdetails/Microsorumpteropus%28046%29/4412",
    accessedOn: "2026-12-12",
    scope: "Species profile: rhizomatous form, slow growth, approximate height, low light/CO2, hardscape attachment, rhizome caution, propagation and sporangia note."
  },
  {
    id: "tropica-cryptocoryne-wendtii-green",
    commercialReuseStatus: "review_required",
    publisher: "Tropica Aquarium Plants",
    title: "Cryptocoryne wendtii 'Green' — plant profile",
    url: "https://tropica.com/products/cryptocoryne-wendtii-green-109",
    accessedOn: "2026-12-12",
    scope: "Named cultivar profile: rosette form, medium growth, approximate height and width, low light/CO2, midground placement, hard-water tolerance and beginner difficulty."
  },
  {
    id: "tropica-bacopa-caroliniana",
    commercialReuseStatus: "review_required",
    publisher: "Tropica Aquarium Plants",
    title: "Bacopa caroliniana — plant profile",
    url: "https://tropica.com/products/bacopa-caroliniana-043",
    accessedOn: "2026-12-12",
    scope: "Species profile: stem form, slow growth, height, light and CO2 labels, background placement, beginner suitability and propagation by cuttings. Narrative and table light descriptions are not perfectly aligned."
  },
  {
    id: "tropica-sagittaria-subulata",
    commercialReuseStatus: "review_required",
    publisher: "Tropica Aquarium Plants",
    title: "Sagittaria subulata — plant profile",
    url: "https://tropica.com/en/plants/plantdetails/Sagittariasubulata%28079TC%29/18270",
    accessedOn: "2026-12-12",
    scope: "Species profile: stolon-forming growth, fast growth, variable mature height, low light, medium CO2, foreground use and runner propagation."
  },
  {
    id: "tropica-hygrophila-polysperma",
    commercialReuseStatus: "review_required",
    publisher: "Tropica Aquarium Plants",
    title: "Hygrophila polysperma — plant profile",
    url: "https://tropica.com/products/hygrophila-polysperma-050",
    accessedOn: "2026-12-12",
    scope: "Species profile: stem form, fast growth, approximate height, low light/CO2, background placement, beginner suitability, pruning and propagation notes."
  },

];
