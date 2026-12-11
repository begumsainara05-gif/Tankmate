export type PlantLightLevel = "Low" | "Low–medium" | "Medium" | "Medium–high" | "Not specified";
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
  sourceIds: readonly string[];
  reviewStatus: "source_linked" | "needs_review";
  sourceLinkedFields: readonly string[];
};

/** Broad starter suggestions for freshwater aquariums, not species-specific guarantees. */
export const freshwaterPlantCatalog: readonly AquariumPlant[] = [
  { name: "Anubias nana", group: "Rhizome", placement: "Attach to hardscape", lightLevel: "Low", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "growth form", "placement or difficulty where stated"] },
  { name: "Java fern", group: "Rhizome", placement: "Attach to hardscape", lightLevel: "Low–medium", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "growth form", "placement or difficulty where stated"] },
  { name: "Java moss", group: "Moss", placement: "Attach to hardscape", lightLevel: "Low–medium", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "growth form", "placement or difficulty where stated"] },
  { name: "Bucephalandra", group: "Rhizome", placement: "Attach to hardscape", lightLevel: "Low–medium", beginnerFriendly: false, waterType: "freshwater", sourceIds: [], reviewStatus: "needs_review", sourceLinkedFields: [] },
  { name: "Cryptocoryne wendtii", group: "Rosette", placement: "Midground", lightLevel: "Low–medium", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "growth form", "placement or difficulty where stated"] },
  { name: "Amazon sword", group: "Rosette", placement: "Background", lightLevel: "Medium", beginnerFriendly: true, waterType: "freshwater", sourceIds: [], reviewStatus: "needs_review", sourceLinkedFields: [] },
  { name: "Vallisneria", group: "Rosette", placement: "Background", lightLevel: "Medium", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "growth form", "placement or difficulty where stated"] },
  { name: "Dwarf sagittaria", group: "Carpet", placement: "Foreground", lightLevel: "Medium", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "growth form", "placement or difficulty where stated"] },
  { name: "Hornwort", group: "Stem", placement: "Floating", lightLevel: "Low–medium", beginnerFriendly: true, waterType: "freshwater", sourceIds: [], reviewStatus: "needs_review", sourceLinkedFields: [] },
  { name: "Water sprite", group: "Stem", placement: "Background", lightLevel: "Medium", beginnerFriendly: true, waterType: "freshwater", sourceIds: [], reviewStatus: "needs_review", sourceLinkedFields: [] },
  { name: "Rotala rotundifolia", group: "Stem", placement: "Background", lightLevel: "Medium–high", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "growth form", "placement or difficulty where stated"] },
  { name: "Ludwigia repens", group: "Stem", placement: "Background", lightLevel: "Medium", beginnerFriendly: false, waterType: "freshwater", sourceIds: [], reviewStatus: "needs_review", sourceLinkedFields: [] },
  { name: "Anubias barteri nana", group: "Rhizome", placement: "Attach to hardscape", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rhizome growth form", "beginner difficulty", "attachment to wood or rock"] },
  { name: "Anubias barteri 'Petite'", group: "Rhizome", placement: "Attach to hardscape", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rhizome growth form", "beginner difficulty", "attachment to wood or rock"] },
  { name: "Cryptocoryne wendtii 'Green'", group: "Rosette", placement: "Midground", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rosette growth form", "beginner difficulty", "shade tolerance"] },
  { name: "Cryptocoryne wendtii 'Tropica'", group: "Rosette", placement: "Midground", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rosette growth form", "beginner difficulty", "shade tolerance"] },
  { name: "Sagittaria subulata", group: "Carpet", placement: "Foreground", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "foreground placement", "beginner difficulty"] },
  { name: "Taxiphyllum barbieri (Java moss)", group: "Moss", placement: "Attach to hardscape", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "moss growth form", "beginner difficulty", "attachment to wood or rock"] },
  { name: "Bucephalandra pygmaea 'Bukit Kelam'", group: "Rhizome", placement: "Attach to hardscape", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rhizome growth form", "attachment to hardscape"] },
  { name: "Staurogyne repens", group: "Stem", placement: "Foreground", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "compact growth", "foreground use"] },
  { name: "Taxiphyllum sp. 'Spiky Moss'", group: "Moss", placement: "Attach to hardscape", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "moss growth form", "low-light tolerance"] },
  { name: "Anubias barteri var. glabra", group: "Rhizome", placement: "Attach to hardscape", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rhizome growth form", "beginner difficulty", "low-light tolerance", "attachment to rocks and wood"] },
  { name: "Anubias barteri var. caladiifolia", group: "Rhizome", placement: "Attach to hardscape", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rhizome growth form", "beginner difficulty", "attachment to rocks and wood"] },
  { name: "Anubias barteri var. 'Coffeifolia'", group: "Rhizome", placement: "Attach to hardscape", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rhizome growth form", "beginner difficulty", "attachment to rocks and wood"] },
  { name: "Cryptocoryne parva", group: "Rosette", placement: "Foreground", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-1-2-grow"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rosette growth form", "small mature height", "slow growth", "foreground use"] },
  { name: "Cryptocoryne crispatula", group: "Rosette", placement: "Background", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-1-2-grow"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rosette growth form", "good-light requirement", "fertiliser note"] },
  { name: "Cryptocoryne undulata 'Broad Leaf'", group: "Rosette", placement: "Midground", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-1-2-grow"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rosette growth form", "beginner difficulty"] },
  { name: "Cryptocoryne nurii", group: "Rosette", placement: "Midground", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-1-2-grow"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rosette growth form", "beginner difficulty", "light and nutrition affect colour"] },
  { name: "Cryptocoryne x willisii", group: "Rosette", placement: "Foreground", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rosette growth form", "beginner difficulty"] },
  { name: "Echinodorus 'Reni'", group: "Rosette", placement: "Background", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-1-2-grow"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rosette growth form", "beginner difficulty", "compact growth"] },
  { name: "Echinodorus grisebachii 'Bleherae'", group: "Rosette", placement: "Background", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-layouts"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "background use in documented aquarium layouts"] },
  { name: "Eleocharis acicularis", group: "Carpet", placement: "Foreground", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-1-2-grow"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "carpeting growth form", "beginner difficulty"] },
  { name: "Cyperus helferi", group: "Rosette", placement: "Background", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "growth form", "tall growth"] },
  { name: "Vallisneria americana 'Natans'", group: "Rosette", placement: "Background", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-layouts"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "background use in documented aquarium layouts"] },
  { name: "Echinodorus 'Ozelot'", group: "Rosette", placement: "Background", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-layout-jungle"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "appearance in a documented aquarium layout"] }
  { name: "Aegagropila linnaei", group: "Moss", placement: "Foreground", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "moss growth form", "foreground placement", "beginner difficulty"] },
  { name: "Alternanthera reineckii 'Mini'", group: "Stem", placement: "Foreground", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "stem growth form", "foreground placement", "medium difficulty"] },
  { name: "Alternanthera reineckii 'Pink'", group: "Stem", placement: "Background", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "stem growth form", "background placement", "medium difficulty"] },
  { name: "Alternanthera reineckii 'Rosanervig'", group: "Stem", placement: "Midground", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "stem growth form", "midground placement", "medium difficulty"] },
  { name: "Ammannia crassicaulis", group: "Stem", placement: "Midground", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "stem growth form", "midground placement", "medium difficulty"] },
  { name: "Anubias gracilis", group: "Rhizome", placement: "Attach to hardscape", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rhizome growth form", "attachment to wood or rock", "beginner difficulty", "low-light tolerance"] },
  { name: "Aponogeton boivinianus", group: "Rosette", placement: "Background", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rosette growth form", "background placement", "medium difficulty"] },
  { name: "Aponogeton ulvaceus", group: "Rosette", placement: "Background", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rosette growth form", "background placement", "medium difficulty"] },
  { name: "Bacopa australis", group: "Stem", placement: "Midground", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "stem growth form", "midground placement", "medium difficulty"] },
  { name: "Bacopa caroliniana", group: "Stem", placement: "Midground", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "stem growth form", "midground placement", "beginner difficulty"] },
  { name: "Bacopa monnieri 'Compact'", group: "Stem", placement: "Midground", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "stem growth form", "midground placement", "medium difficulty"] },
  { name: "Echinodorus 'Aquartica'", group: "Rosette", placement: "Midground", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rosette growth form", "midground placement", "medium difficulty"] },
  { name: "Echinodorus cordifolius 'Fluitans'", group: "Rosette", placement: "Background", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rosette growth form", "background placement", "beginner difficulty"] },
  { name: "Echinodorus 'Ozelot Green'", group: "Rosette", placement: "Background", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rosette growth form", "background placement", "medium difficulty"] },
  { name: "Hygrophila difformis", group: "Stem", placement: "Background", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "stem growth form", "background placement", "beginner difficulty"] },
  { name: "Hydrocotyle tripartita", group: "Stem", placement: "Foreground", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-layouts"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "foreground use in documented aquarium layouts"] },
  { name: "Lilaeopsis brasiliensis", group: "Carpet", placement: "Foreground", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-layouts"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "carpeting growth form", "foreground use in documented aquarium layouts"] },
  { name: "Ludwigia palustris 'Super Red'", group: "Stem", placement: "Background", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-layouts"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "stem growth form", "background use in documented aquarium layouts"] },
  { name: "Micranthemum callitrichoides 'Cuba'", group: "Carpet", placement: "Foreground", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-layout-jungle"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "carpeting growth form", "foreground use in documented aquarium layouts"] },
  { name: "Microsorum pteropus 'Narrow'", group: "Rhizome", placement: "Attach to hardscape", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-layout-60"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rhizome growth form", "attachment to hardscape in documented aquarium layouts"] },
  { name: "Pogostemon helferi", group: "Rosette", placement: "Foreground", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-layouts"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rosette growth form", "foreground use in documented aquarium layouts"] },
];

/**
 * Whether the catalog's field-level evidence explicitly supports displaying a
 * care attribute as sourced. A linked plant identity does not imply that its
 * lighting, placement or difficulty guidance is also sourced.
 */
export function isPlantFieldSourceLinked(
  plant: AquariumPlant,
  field: "identity" | "growth form" | "placement" | "lighting" | "beginner difficulty"
): boolean {
  const evidence = plant.sourceLinkedFields.map((item) => item.trim().toLocaleLowerCase());
  if (field === "identity") return evidence.some((item) => item === "identity" || item.startsWith("identity:"));
  if (field === "growth form") return evidence.some((item) => item.includes("growth form"));
  if (field === "placement") {
    return evidence.some((item) =>
      (item.includes("placement") && !item.includes(" or ")) ||
      item.includes("foreground use") || item.includes("background use") ||
      item.includes("attachment to")
    );
  }
  if (field === "lighting") {
    return evidence.some((item) => item.includes("light") || item.includes("shade tolerance"));
  }
  return evidence.some((item) => item.includes("beginner difficulty"));
}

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
