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

];
