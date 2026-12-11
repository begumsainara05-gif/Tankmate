export type PlantReference = {
  id: string;
  publisher: string;
  title: string;
  url: string;
  accessedOn: string;
  scope: string;
};

export const plantReferences: readonly PlantReference[] = [
  {
    id: "tropica-plant-catalog",
    publisher: "Tropica Aquarium Plants",
    title: "The right plants — plant catalogue",
    url: "https://tropica.com/en/plants",
    accessedOn: "2026-12-11",
    scope: "Plant identity, growth form, placement, difficulty and selected care descriptions for entries explicitly listed in the catalogue."
  }
];
