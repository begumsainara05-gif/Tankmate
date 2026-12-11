export type PlantLightLevel = "Low" | "Low–medium" | "Medium" | "Medium–high";
export type PlantPlacement = "Foreground" | "Midground" | "Background" | "Floating" | "Attach to hardscape";

export type PlantGroup = "Rhizome" | "Rosette" | "Stem" | "Moss" | "Carpet";
export type PlantWaterType = "freshwater" | "brackish" | "marine";

export type AquariumPlant = {
  name: string;
  group: PlantGroup;
  placement: PlantPlacement;
  lightLevel: PlantLightLevel;
  beginnerFriendly: boolean;
  waterType: PlantWaterType;
};

/** Broad starter suggestions for freshwater aquariums, not species-specific guarantees. */
export const freshwaterPlantCatalog: readonly AquariumPlant[] = [
  { name: "Anubias nana", group: "Rhizome", placement: "Attach to hardscape", lightLevel: "Low", beginnerFriendly: true, waterType: "freshwater" },
  { name: "Java fern", group: "Rhizome", placement: "Attach to hardscape", lightLevel: "Low–medium", beginnerFriendly: true },
  { name: "Java moss", group: "Moss", placement: "Attach to hardscape", lightLevel: "Low–medium", beginnerFriendly: true },
  { name: "Bucephalandra", group: "Rhizome", placement: "Attach to hardscape", lightLevel: "Low–medium", beginnerFriendly: false, waterType: "freshwater" },
  { name: "Cryptocoryne wendtii", group: "Rosette", placement: "Midground", lightLevel: "Low–medium", beginnerFriendly: true },
  { name: "Amazon sword", group: "Rosette", placement: "Background", lightLevel: "Medium", beginnerFriendly: true },
  { name: "Vallisneria", group: "Rosette", placement: "Background", lightLevel: "Medium", beginnerFriendly: true },
  { name: "Dwarf sagittaria", group: "Carpet", placement: "Foreground", lightLevel: "Medium", beginnerFriendly: true },
  { name: "Hornwort", group: "Stem", placement: "Floating", lightLevel: "Low–medium", beginnerFriendly: true },
  { name: "Water sprite", group: "Stem", placement: "Background", lightLevel: "Medium", beginnerFriendly: true },
  { name: "Rotala rotundifolia", group: "Stem", placement: "Background", lightLevel: "Medium–high", beginnerFriendly: false },
  { name: "Ludwigia repens", group: "Stem", placement: "Background", lightLevel: "Medium", beginnerFriendly: false }
];

/** Filter the starter catalog by growth form, placement and experience level. */
export function filterPlantCatalog(
  plants: readonly AquariumPlant[],
  options: { group?: PlantGroup | "all"; placement?: PlantPlacement | "all"; beginnerFriendlyOnly?: boolean; waterType?: PlantWaterType } = {}
): AquariumPlant[] {
  const { group = "all", placement = "all", beginnerFriendlyOnly = false, waterType = "freshwater" } = options;
  return plants.filter((plant) =>
    (group === "all" || plant.group === group) &&
    (placement === "all" || plant.placement === placement) &&
    plant.waterType === waterType &&
    (!beginnerFriendlyOnly || plant.beginnerFriendly)
  );
}
