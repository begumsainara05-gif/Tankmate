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
  { id: "tropica-layout-jungle", commercialReuseStatus: "review_required", publisher: "Tropica Aquarium Plants", title: "Jungle-style aquarium layout — plant list", url: "https://tropica.com/ProductMedia/Layouts/L065/757_UK.pdf#page=1", accessedOn: "2026-12-11", scope: "Plant identities and appearance in this documented aquarium layout only; not a complete species-level care profile." },,
  { id: "tropica-collection-2026", commercialReuseStatus: "review_required", publisher: "Tropica Aquarium Plants", title: "Aquarium plants collection", url: "https://tropica.com/collections/aquarium-plants", accessedOn: "2026-12-15", scope: "Exact listed plant identities, Tropica difficulty labels (Easy or Medium), and stated aquarium placement labels for the named products. Lighting and complete species husbandry are not specified by this collection listing." }

];
