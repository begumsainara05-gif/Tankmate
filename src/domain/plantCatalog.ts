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



const anubiasPetiteCare: PlantCareProfile = {
  facts: [
    { label: "Growth form", value: "Rhizomatous", sourceIds: ["tropica-anubias-petite"] },
    { label: "Growth rate", value: "Slow", sourceIds: ["tropica-anubias-petite"] },
    { label: "Typical height", value: "Less than 5 cm; rhizome commonly 5–10+ cm.", sourceIds: ["tropica-anubias-petite"] },
    { label: "Light demand", value: "Low", sourceIds: ["tropica-anubias-petite"] },
    { label: "CO₂ demand", value: "Low", sourceIds: ["tropica-anubias-petite"] },
    { label: "Placement", value: "Attach to stones or roots.", sourceIds: ["tropica-anubias-petite"] },
    { label: "Planting caution", value: "Do not bury the rhizome; it can rot.", sourceIds: ["tropica-anubias-petite"] }
  ],
  unknownFields: ["species-specific fertiliser dose", "species-specific water parameter limits", "measured PAR target"]
};

const cryptParvaCare: PlantCareProfile = {
  facts: [
    { label: "Growth form", value: "Rosulate", sourceIds: ["tropica-cryptocoryne-parva"] },
    { label: "Growth rate", value: "Slow", sourceIds: ["tropica-cryptocoryne-parva"] },
    { label: "Typical height", value: "About 3–6 cm in the narrative profile.", sourceIds: ["tropica-cryptocoryne-parva"] },
    { label: "Light demand", value: "Medium", sourceIds: ["tropica-cryptocoryne-parva"] },
    { label: "CO₂ demand", value: "Low", sourceIds: ["tropica-cryptocoryne-parva"] },
    { label: "Placement", value: "Foreground; it can gradually form a low group/carpet.", sourceIds: ["tropica-cryptocoryne-parva"] },
    { label: "Growing caution", value: "Needs more light than many Cryptocoryne species and should not be shaded; the source also notes nutrition capsules can improve development.", sourceIds: ["tropica-cryptocoryne-parva"] }
  ],
  unknownFields: ["species-specific fertiliser dose", "species-specific water parameter limits", "measured PAR target"]
};

const staurogyneRepensCare: PlantCareProfile = {
  facts: [
    { label: "Growth form", value: "Compact stem plant", sourceIds: ["tropica-staurogyne-repens"] },
    { label: "Growth rate", value: "Medium", sourceIds: ["tropica-staurogyne-repens"] },
    { label: "Typical height", value: "About 3–10+ cm; narrative description gives 5–10 cm.", sourceIds: ["tropica-staurogyne-repens"] },
    { label: "Light demand", value: "Low", sourceIds: ["tropica-staurogyne-repens"] },
    { label: "CO₂ demand", value: "Low", sourceIds: ["tropica-staurogyne-repens"] },
    { label: "Placement", value: "Foreground.", sourceIds: ["tropica-staurogyne-repens"] },
    { label: "Trimming", value: "Cut the longest upright shoots; new horizontal shoots can develop from the base. Lower light tends to produce more upright growth and fewer side shoots.", sourceIds: ["tropica-staurogyne-repens"] }
  ],
  unknownFields: ["species-specific fertiliser dose", "species-specific water parameter limits", "measured PAR target"]
};

const eleocharisAcicularisCare: PlantCareProfile = {
  facts: [
    { label: "Growth form", value: "Stolon-forming carpeting plant", sourceIds: ["tropica-eleocharis-acicularis"] },
    { label: "Growth rate", value: "Medium", sourceIds: ["tropica-eleocharis-acicularis"] },
    { label: "Typical height", value: "About 6–15 cm for the described carpet.", sourceIds: ["tropica-eleocharis-acicularis"] },
    { label: "Light demand", value: "Low", sourceIds: ["tropica-eleocharis-acicularis"] },
    { label: "CO₂ demand", value: "Low", sourceIds: ["tropica-eleocharis-acicularis"] },
    { label: "Placement", value: "Foreground; an open, unshaded area is preferred.", sourceIds: ["tropica-eleocharis-acicularis"] },
    { label: "Trimming", value: "The carpet can be carefully cut back if it grows too tall.", sourceIds: ["tropica-eleocharis-acicularis"] }
  ],
  unknownFields: ["species-specific fertiliser dose", "species-specific water parameter limits", "measured PAR target"]
};

const alternantheraMiniCare: PlantCareProfile = {
  facts: [
    { label: "Growth form", value: "Compact stem cultivar", sourceIds: ["tropica-alternanthera-reineckii-mini"] },
    { label: "Growth rate", value: "Medium", sourceIds: ["tropica-alternanthera-reineckii-mini"] },
    { label: "Typical height", value: "About 5–10+ cm when maintained compact.", sourceIds: ["tropica-alternanthera-reineckii-mini"] },
    { label: "Light demand", value: "Medium", sourceIds: ["tropica-alternanthera-reineckii-mini"] },
    { label: "CO₂ demand", value: "Medium", sourceIds: ["tropica-alternanthera-reineckii-mini"] },
    { label: "Placement", value: "Foreground.", sourceIds: ["tropica-alternanthera-reineckii-mini"] },
    { label: "Growing note", value: "Stronger light and supplemental CO₂ can improve growth and appearance; careful trimming can maintain a dense, low carpet-like form.", sourceIds: ["tropica-alternanthera-reineckii-mini"] }
  ],
  unknownFields: ["species-specific fertiliser dose", "species-specific water parameter limits", "measured PAR target"]
};

const rotalaRotundifoliaCare: PlantCareProfile = {
  facts: [
    { label: "Growth form", value: "Stem plant", sourceIds: ["tropica-rotala-rotundifolia"] },
    { label: "Growth rate", value: "Medium", sourceIds: ["tropica-rotala-rotundifolia"] },
    { label: "Typical height", value: "About 15–30+ cm.", sourceIds: ["tropica-rotala-rotundifolia"] },
    { label: "Light demand", value: "Low in the plant-info table; stronger light is needed for stronger red colour.", sourceIds: ["tropica-rotala-rotundifolia"], note: "The low-light category is not a promise of red coloration under low light." },
    { label: "CO₂ demand", value: "Low", sourceIds: ["tropica-rotala-rotundifolia"] },
    { label: "Placement", value: "Background.", sourceIds: ["tropica-rotala-rotundifolia"] },
    { label: "Maintenance", value: "Prune frequently to prevent dense growth from shading lower leaves; side shoots can be replanted as cuttings.", sourceIds: ["tropica-rotala-rotundifolia"] }
  ],
  unknownFields: ["species-specific fertiliser dose", "species-specific water parameter limits", "measured PAR target"]
};

const hygrophilaDifformisCare: PlantCareProfile = {
  facts: [
    { label: "Growth form", value: "Stem plant", sourceIds: ["tropica-hygrophila-difformis"] },
    { label: "Growth rate", value: "Fast", sourceIds: ["tropica-hygrophila-difformis"] },
    { label: "Typical height", value: "About 20–30+ cm; stems are described as 20–30 cm tall.", sourceIds: ["tropica-hygrophila-difformis"] },
    { label: "Light demand", value: "Low", sourceIds: ["tropica-hygrophila-difformis"] },
    { label: "CO₂ demand", value: "Low", sourceIds: ["tropica-hygrophila-difformis"] },
    { label: "Placement", value: "Background in the referenced product profile.", sourceIds: ["tropica-hygrophila-difformis"] },
    { label: "Maintenance", value: "Fast growth can help absorb nutrients, but monitor the plant so it does not crowd others. Pale leaves can indicate micronutrient shortage; this is not a diagnosis by itself.", sourceIds: ["tropica-hygrophila-difformis"] }
  ],
  unknownFields: ["species-specific fertiliser dose", "species-specific water parameter limits", "measured PAR target"]
};

const cryptUndulataBroadLeafCare: PlantCareProfile = {
  facts: [
    { label: "Growth form", value: "Rosulate", sourceIds: ["tropica-cryptocoryne-undulata-broad-leaf"] },
    { label: "Growth rate", value: "Medium in the plant-info table.", sourceIds: ["tropica-cryptocoryne-undulata-broad-leaf"] },
    { label: "Typical height", value: "About 15–30+ cm; rosettes about 10–20 cm wide.", sourceIds: ["tropica-cryptocoryne-undulata-broad-leaf"] },
    { label: "Light demand", value: "Low", sourceIds: ["tropica-cryptocoryne-undulata-broad-leaf"] },
    { label: "CO₂ demand", value: "Low", sourceIds: ["tropica-cryptocoryne-undulata-broad-leaf"] },
    { label: "Placement", value: "Midground.", sourceIds: ["tropica-cryptocoryne-undulata-broad-leaf"] },
    { label: "Growing note", value: "Hardy across varied conditions; lower light and nutrients can produce taller, slower, greener-brown growth, while stronger light/nutrition and added CO₂ can produce shorter, faster, redder growth.", sourceIds: ["tropica-cryptocoryne-undulata-broad-leaf"] }
  ],
  unknownFields: ["species-specific fertiliser dose", "species-specific water parameter limits", "measured PAR target"]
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
  { name: "Rotala rotundifolia", group: "Stem", placement: "Background", lightLevel: "Low", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-rotala-rotundifolia"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "stem growth form", "placement", "lighting", "beginner difficulty"], careProfile: rotalaRotundifoliaCare },
  { name: "Ludwigia repens", group: "Stem", placement: "Background", lightLevel: "Medium", beginnerFriendly: false, waterType: "freshwater", sourceIds: [], reviewStatus: "needs_review", sourceLinkedFields: [] },
  { name: "Anubias barteri nana", group: "Rhizome", placement: "Attach to hardscape", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rhizome growth form", "beginner difficulty", "attachment to wood or rock"] },
  { name: "Anubias barteri 'Petite'", group: "Rhizome", placement: "Attach to hardscape", lightLevel: "Low", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-anubias-petite"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rhizome growth form", "placement", "lighting", "beginner difficulty"], careProfile: anubiasPetiteCare },
  { name: "Cryptocoryne wendtii 'Green'", group: "Rosette", placement: "Midground", lightLevel: "Low", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-cryptocoryne-wendtii-green"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rosette growth form", "placement", "lighting", "beginner difficulty"], careProfile: cryptWendtiiGreenCare },
  { name: "Cryptocoryne wendtii 'Tropica'", group: "Rosette", placement: "Midground", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rosette growth form", "beginner difficulty", "shade tolerance"] },
  { name: "Sagittaria subulata", group: "Carpet", placement: "Foreground", lightLevel: "Low", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-sagittaria-subulata"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "growth form", "placement", "lighting", "beginner difficulty"], careProfile: sagittariaSubulataCare },
  { name: "Taxiphyllum barbieri (Java moss)", group: "Moss", placement: "Attach to hardscape", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "moss growth form", "beginner difficulty", "attachment to wood or rock"] },
  { name: "Bucephalandra pygmaea 'Bukit Kelam'", group: "Rhizome", placement: "Attach to hardscape", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rhizome growth form", "attachment to hardscape"] },
  { name: "Staurogyne repens", group: "Stem", placement: "Foreground", lightLevel: "Low", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-staurogyne-repens"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "stem growth form", "placement", "lighting", "beginner difficulty"], careProfile: staurogyneRepensCare },
  { name: "Taxiphyllum sp. 'Spiky Moss'", group: "Moss", placement: "Attach to hardscape", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "moss growth form", "low-light tolerance"] },
  { name: "Anubias barteri var. glabra", group: "Rhizome", placement: "Attach to hardscape", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rhizome growth form", "beginner difficulty", "low-light tolerance", "attachment to rocks and wood"] },
  { name: "Anubias barteri var. caladiifolia", group: "Rhizome", placement: "Attach to hardscape", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rhizome growth form", "beginner difficulty", "attachment to rocks and wood"] },
  { name: "Anubias barteri var. 'Coffeifolia'", group: "Rhizome", placement: "Attach to hardscape", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rhizome growth form", "beginner difficulty", "attachment to rocks and wood"] },
  { name: "Cryptocoryne parva", group: "Rosette", placement: "Foreground", lightLevel: "Medium", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-cryptocoryne-parva"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rosette growth form", "placement", "lighting"], careProfile: cryptParvaCare },
  { name: "Cryptocoryne crispatula", group: "Rosette", placement: "Background", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-1-2-grow"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rosette growth form", "good-light requirement", "fertiliser note"] },
  { name: "Cryptocoryne undulata 'Broad Leaf'", group: "Rosette", placement: "Midground", lightLevel: "Low", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-cryptocoryne-undulata-broad-leaf"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rosette growth form", "placement", "lighting", "beginner difficulty"], careProfile: cryptUndulataBroadLeafCare },
  { name: "Cryptocoryne nurii", group: "Rosette", placement: "Midground", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-1-2-grow"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rosette growth form", "beginner difficulty", "light and nutrition affect colour"] },
  { name: "Cryptocoryne x willisii", group: "Rosette", placement: "Foreground", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rosette growth form", "beginner difficulty"] },
  { name: "Echinodorus 'Reni'", group: "Rosette", placement: "Background", lightLevel: "Not specified", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-1-2-grow"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "rosette growth form", "beginner difficulty", "compact growth"] },
  { name: "Echinodorus grisebachii 'Bleherae'", group: "Rosette", placement: "Background", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-layouts"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "background use in documented aquarium layouts"] },
  { name: "Eleocharis acicularis", group: "Carpet", placement: "Foreground", lightLevel: "Low", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-eleocharis-acicularis"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "stolon growth form", "placement", "lighting", "beginner difficulty"], careProfile: eleocharisAcicularisCare },
  { name: "Cyperus helferi", group: "Rosette", placement: "Background", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-plant-catalog"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "growth form", "tall growth"] },
  { name: "Vallisneria americana 'Natans'", group: "Rosette", placement: "Background", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-layouts"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "background use in documented aquarium layouts"] },
  { name: "Echinodorus 'Ozelot'", group: "Rosette", placement: "Background", lightLevel: "Not specified", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-layout-jungle"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "appearance in a documented aquarium layout"] },
  { name: "Alternanthera reineckii 'Mini'", group: "Stem", placement: "Foreground", lightLevel: "Medium", beginnerFriendly: false, waterType: "freshwater", sourceIds: ["tropica-alternanthera-reineckii-mini"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "stem growth form", "placement", "lighting", "medium difficulty"], careProfile: alternantheraMiniCare },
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
  { name: "Hygrophila difformis", group: "Stem", placement: "Background", lightLevel: "Low", beginnerFriendly: true, waterType: "freshwater", sourceIds: ["tropica-hygrophila-difformis"], reviewStatus: "source_linked", sourceLinkedFields: ["identity", "stem growth form", "placement", "lighting", "beginner difficulty"], careProfile: hygrophilaDifformisCare },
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
