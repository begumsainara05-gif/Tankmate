export type PlantLightLevel = "Low" | "Low–medium" | "Medium" | "Medium–high" | "Not specified";
export type PlantPlacement = "Foreground" | "Midground" | "Background" | "Floating" | "Attach to hardscape";

export type PlantGroup = "Rhizome" | "Rosette" | "Stem" | "Moss" | "Carpet";
export type PlantWaterType = "freshwater" | "brackish" | "marine";

export type PlantCareFact = {
  label: string;
  value: string;
  sourceIds: readonly string[];
  note?: string;
};

export type PlantCareProfile = {
  /** Each displayed fact is linked to its own source IDs. */
  facts: readonly PlantCareFact[];
  unknownFields: readonly string[];
};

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
  careProfile?: PlantCareProfile;
};


const anubiasNanaCare: PlantCareProfile = {
  facts: [
    { label: "Growth form", value: "Rhizomatous", sourceIds: ["tropica-anubias-barteri-nana"] },
    { label: "Growth rate", value: "Slow", sourceIds: ["tropica-anubias-barteri-nana"] },
    { label: "Typical height", value: "About 5–15+ cm in Tropica's plant-info scale; narrative description gives 5–10 cm.", sourceIds: ["tropica-anubias-barteri-nana"], note: "The source uses two height descriptions for different contexts; treat this as an approximate range." },
    { label: "Light demand", value: "Low", sourceIds: ["tropica-anubias-barteri-nana"] },
    { label: "CO₂ demand", value: "Low", sourceIds: ["tropica-anubias-barteri-nana"] },
    { label: "Placement", value: "Attach to stone or wood; suitable for shaded areas.", sourceIds: ["tropica-anubias-barteri-nana"] },
    { label: "Planting caution", value: "Do not bury the rhizome; covered rhizomes can rot.", sourceIds: ["tropica-anubias-barteri-nana"] },
    { label: "Growth note", value: "Slow growth means algae can establish on long-lived leaves.", sourceIds: ["tropica-anubias-barteri-nana"] }
  ],
  unknownFields: ["species-specific fertiliser dose", "species-specific water parameter limits", "measured PAR target"]
};

const javaFernCare: PlantCareProfile = {
  facts: [
    { label: "Growth form", value: "Rhizomatous water fern", sourceIds: ["tropica-microsorum-pteropus"] },
    { label: "Growth rate", value: "Slow", sourceIds: ["tropica-microsorum-pteropus"] },
    { label: "Typical height", value: "About 15–30+ cm", sourceIds: ["tropica-microsorum-pteropus"] },
    { label: "Light demand", value: "Low", sourceIds: ["tropica-microsorum-pteropus"] },
    { label: "CO₂ demand", value: "Low", sourceIds: ["tropica-microsorum-pteropus"] },
    { label: "Placement", value: "Attach to a root or stone; do not cover the rhizome if positioned near the substrate.", sourceIds: ["tropica-microsorum-pteropus"] },
    { label: "Propagation", value: "Split the horizontal rhizome.", sourceIds: ["tropica-microsorum-pteropus"] },
    { label: "Leaf markings", value: "Black spots under leaves are sporangia (reproductive structures), not automatically a disease sign.", sourceIds: ["tropica-microsorum-pteropus"] }
  ],
  unknownFields: ["species-specific fertiliser dose", "species-specific water parameter limits", "measured PAR target"]
};

const cryptWendtiiGreenCare: PlantCareProfile = {
  facts: [
    { label: "Growth form", value: "Rosulate", sourceIds: ["tropica-cryptocoryne-wendtii-green"] },
    { label: "Growth rate", value: "Medium", sourceIds: ["tropica-cryptocoryne-wendtii-green"] },
    { label: "Typical height", value: "About 10–30+ cm; rosettes may be about 8–15 cm wide.", sourceIds: ["tropica-cryptocoryne-wendtii-green"] },
    { label: "Light demand", value: "Low", sourceIds: ["tropica-cryptocoryne-wendtii-green"] },
    { label: "CO₂ demand", value: "Low", sourceIds: ["tropica-cryptocoryne-wendtii-green"] },
    { label: "Placement", value: "Midground; it can grow in shade from larger plants.", sourceIds: ["tropica-cryptocoryne-wendtii-green"] },
    { label: "Water note", value: "The source reports that this cultivar grows well in hard water.", sourceIds: ["tropica-cryptocoryne-wendtii-green"] }
  ],
  unknownFields: ["exact GH/KH limits", "species-specific fertiliser dose", "measured PAR target"]
};

const bacopaCarolinianaCare: PlantCareProfile = {
  facts: [
    { label: "Growth form", value: "Stem plant", sourceIds: ["tropica-bacopa-caroliniana"] },
    { label: "Growth rate", value: "Slow", sourceIds: ["tropica-bacopa-caroliniana"] },
    { label: "Typical height", value: "About 20–30+ cm in Tropica's plant-info scale; stems are described as 10–30 cm long.", sourceIds: ["tropica-bacopa-caroliniana"], note: "The two source height descriptions use different contexts; use as approximate sizing only." },
    { label: "Light demand", value: "Low in the plant-info table; the narrative says it appreciates relatively good light.", sourceIds: ["tropica-bacopa-caroliniana"], note: "The source wording is not perfectly aligned. Do not translate this label into a fixed lamp intensity." },
    { label: "CO₂ demand", value: "Low", sourceIds: ["tropica-bacopa-caroliniana"] },
    { label: "Placement", value: "Background; plant in small groups for a fuller appearance.", sourceIds: ["tropica-bacopa-caroliniana"] },
    { label: "Propagation", value: "Take a side shoot/cutting and replant it in the substrate.", sourceIds: ["tropica-bacopa-caroliniana"] }
  ],
  unknownFields: ["species-specific fertiliser dose", "species-specific water parameter limits", "measured PAR target"]
};

const sagittariaSubulataCare: PlantCareProfile = {
  facts: [
    { label: "Growth form", value: "Stolon-forming foreground plant", sourceIds: ["tropica-sagittaria-subulata"] },
    { label: "Growth rate", value: "Fast", sourceIds: ["tropica-sagittaria-subulata"] },
    { label: "Typical height", value: "About 5–30+ cm in the plant-info scale; mature plants can reach about 50 cm in some conditions.", sourceIds: ["tropica-sagittaria-subulata"], note: "Height is strongly condition-dependent." },
    { label: "Light demand", value: "Low", sourceIds: ["tropica-sagittaria-subulata"] },
    { label: "CO₂ demand", value: "Medium", sourceIds: ["tropica-sagittaria-subulata"] },
    { label: "Placement", value: "Often used in the foreground; move taller growth toward the background if needed.", sourceIds: ["tropica-sagittaria-subulata"] },
    { label: "Propagation", value: "Spreads through short runners/stolons.", sourceIds: ["tropica-sagittaria-subulata"] }
  ],
  unknownFields: ["species-specific fertiliser dose", "species-specific water parameter limits", "measured PAR target"]
};

const hygrophilaPolyspermaCare: PlantCareProfile = {
  facts: [
    { label: "Growth form", value: "Stem plant", sourceIds: ["tropica-hygrophila-polysperma"] },
    { label: "Growth rate", value: "Fast", sourceIds: ["tropica-hygrophila-polysperma"] },
    { label: "Typical height", value: "About 20–30+ cm in the plant-info scale; stems are described as 25–40 cm.", sourceIds: ["tropica-hygrophila-polysperma"], note: "The source gives two height descriptions for different contexts." },
    { label: "Light demand", value: "Low", sourceIds: ["tropica-hygrophila-polysperma"] },
    { label: "CO₂ demand", value: "Low", sourceIds: ["tropica-hygrophila-polysperma"] },
    { label: "Placement", value: "Background; regular trimming is needed because it can crowd neighbouring plants.", sourceIds: ["tropica-hygrophila-polysperma"] },
    { label: "Propagation", value: "Cut shoots can be replanted; shoots at the surface may form new plants.", sourceIds: ["tropica-hygrophila-polysperma"] }
  ],
  unknownFields: ["species-specific fertiliser dose", "species-specific water parameter limits", "measured PAR target"]
};

/** Broad starter suggestions for freshwater aquariums, not species-specific guarantees. */
export const freshwaterPlantCatalog: readonly AquariumPlant[] = [
  { name: "Anubias nana", group: "Rhizome", placement: "Attach to hardscape", lightLevel: "Low", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-anubias-barteri-nana"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "growth form", "placement", "lighting", "beginner difficulty"], careProfile: anubiasNanaCare },
  { name: "Java fern", group: "Rhizome", placement: "Attach to hardscape", lightLevel: "Low", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-microsorum-pteropus"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "growth form", "placement", "lighting", "beginner difficulty"], careProfile: javaFernCare },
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
  { name: "Cryptocoryne wendtii 'Green'", group: "Rosette", placement: "Midground", lightLevel: "Low", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-cryptocoryne-wendtii-green"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rosette growth form", "placement", "lighting", "beginner difficulty"], careProfile: cryptWendtiiGreenCare },
  { name: "Cryptocoryne wendtii 'Tropica'", group: "Rosette", placement: "Midground", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rosette growth form", "beginner difficulty", "shade tolerance"] },
  { name: "Sagittaria subulata", group: "Carpet", placement: "Foreground", lightLevel: "Low", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-sagittaria-subulata"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "growth form", "placement", "lighting", "beginner difficulty"], careProfile: sagittariaSubulataCare },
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
  { name: "Echinodorus 'Ozelot'", group: "Rosette", placement: "Background", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-layout-jungle"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "appearance in a documented aquarium layout"] },
  { name: "Alternanthera reineckii 'Mini'", group: "Stem", placement: "Foreground", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "stem growth form", "foreground placement", "medium difficulty"] },
  { name: "Alternanthera reineckii 'Pink'", group: "Stem", placement: "Background", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "stem growth form", "background placement", "medium difficulty"] },
  { name: "Alternanthera reineckii 'Rosanervig'", group: "Stem", placement: "Midground", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "stem growth form", "midground placement", "medium difficulty"] },
  { name: "Ammannia crassicaulis", group: "Stem", placement: "Midground", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "stem growth form", "midground placement", "medium difficulty"] },
  { name: "Anubias gracilis", group: "Rhizome", placement: "Attach to hardscape", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rhizome growth form", "attachment to wood or rock", "beginner difficulty", "low-light tolerance"] },
  { name: "Aponogeton boivinianus", group: "Rosette", placement: "Background", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rosette growth form", "background placement", "medium difficulty"] },
  { name: "Aponogeton ulvaceus", group: "Rosette", placement: "Background", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rosette growth form", "background placement", "medium difficulty"] },
  { name: "Bacopa australis", group: "Stem", placement: "Midground", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "stem growth form", "midground placement", "medium difficulty"] },
  { name: "Bacopa caroliniana", group: "Stem", placement: "Background", lightLevel: "Low", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-bacopa-caroliniana"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "stem growth form", "placement", "lighting", "beginner difficulty"], careProfile: bacopaCarolinianaCare },
  { name: "Bacopa monnieri 'Compact'", group: "Stem", placement: "Midground", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "stem growth form", "midground placement", "medium difficulty"] },
  { name: "Echinodorus 'Aquartica'", group: "Rosette", placement: "Midground", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rosette growth form", "midground placement", "medium difficulty"] },
  { name: "Echinodorus cordifolius 'Fluitans'", group: "Rosette", placement: "Background", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rosette growth form", "background placement", "beginner difficulty"] },
  { name: "Echinodorus 'Ozelot Green'", group: "Rosette", placement: "Background", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rosette growth form", "background placement", "medium difficulty"] },
  { name: "Hygrophila difformis", group: "Stem", placement: "Background", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "stem growth form", "background placement", "beginner difficulty"] },
  { name: "Hydrocotyle tripartita", group: "Stem", placement: "Foreground", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-layouts"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "foreground use in documented aquarium layouts"] },
  { name: "Lilaeopsis brasiliensis", group: "Carpet", placement: "Foreground", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-layouts"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "foreground use in documented aquarium layouts"] },
  { name: "Ludwigia palustris 'Super Red'", group: "Stem", placement: "Background", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-layouts"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "background use in documented aquarium layouts"] },
  { name: "Micranthemum callitrichoides 'Cuba'", group: "Carpet", placement: "Foreground", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-layout-jungle"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "carpeting growth form", "foreground use in documented aquarium layouts"] },
  { name: "Microsorum pteropus 'Narrow'", group: "Rhizome", placement: "Attach to hardscape", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-layout-60"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "attachment to hardscape in documented aquarium layouts"] },
  { name: "Hygrophila polysperma", group: "Stem", placement: "Background", lightLevel: "Low", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-hygrophila-polysperma"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "stem growth form", "placement", "lighting", "beginner difficulty"], careProfile: hygrophilaPolyspermaCare },
  { name: "Pogostemon helferi", group: "Rosette", placement: "Foreground", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-layouts"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "foreground use in documented aquarium layouts"] },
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
    (!beginnerFriendlyOnly || (plant.beginnerFriendly && isPlantFieldSourceLinked(plant, "beginner difficulty")))
  );
}
