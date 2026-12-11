import { petFishCatalog, fishSources, FISH_CATALOG_TARGET } from "../src/domain/fishCatalog.ts";
import { freshwaterPlantCatalog } from "../src/domain/plantCatalog.ts";
import { plantReferences } from "../src/domain/plantSources.ts";

const fishNames = petFishCatalog.map((fish) => fish.scientificName.trim().toLowerCase());
const fishIds = petFishCatalog.map((fish) => fish.id);
const careKeys = ["naturalHabitat", "diet", "foodOptions", "adultSizeCm", "temperament", "tankZone", "temperatureC", "ph", "ghDgh", "khDkh", "minimumTankLitres", "socialNeeds", "aquariumSetup", "cautions"];
const fishCareCoverage = Object.fromEntries(careKeys.map((key) => [key, petFishCatalog.filter((fish) => !!fish.profile?.[key]).length]));
const unresolvedFishSources = [];
for (const fish of petFishCatalog) {
  for (const [field, fact] of Object.entries(fish.profile ?? {})) {
    if (!fact || typeof fact !== "object" || !("sourceIds" in fact)) continue;
    for (const sourceId of fact.sourceIds ?? []) {
      if (!fishSources.some((source) => source.id === sourceId)) unresolvedFishSources.push({ fishId: fish.id, field, sourceId });
    }
  }
}
const plantSourceLinked = freshwaterPlantCatalog.filter((plant) => plant.reviewStatus === "source_linked").length;
const report = {
  generatedAt: new Date().toISOString(),
  fish: {
    target: FISH_CATALOG_TARGET,
    indexed: petFishCatalog.length,
    progressPercent: Number((petFishCatalog.length / FISH_CATALOG_TARGET * 100).toFixed(1)),
    uniqueScientificNames: new Set(fishNames).size,
    uniqueIds: new Set(fishIds).size,
    waterTypes: Object.fromEntries(["freshwater", "brackish", "marine", "variable"].map((type) => [type, petFishCatalog.filter((fish) => fish.waterType === type).length])),
    profiles: petFishCatalog.filter((fish) => !!fish.profile).length,
    foodGuides: petFishCatalog.filter((fish) => !!fish.profile?.foodOptions).length,
    careFieldCoverage: fishCareCoverage,
    sourceRecords: fishSources.length,
    unresolvedSourceReferences: unresolvedFishSources
  },
  plants: {
    freshwaterEntries: freshwaterPlantCatalog.length,
    sourceLinkedEntries: plantSourceLinked,
    needsReviewEntries: freshwaterPlantCatalog.length - plantSourceLinked,
    sourceReferences: plantReferences.length,
    entriesByFieldStatus: Object.fromEntries(["identity", "growth form", "placement", "beginner difficulty", "shade tolerance"].map((field) => [field, freshwaterPlantCatalog.filter((plant) => plant.sourceLinkedFields.some((item) => item.toLowerCase().includes(field))).length]))
  },
  releaseReadiness: {
    fishTargetReached: petFishCatalog.length >= FISH_CATALOG_TARGET,
    fishNamesUnique: new Set(fishNames).size === petFishCatalog.length,
    fishIdsUnique: new Set(fishIds).size === petFishCatalog.length,
    fishSourceReferencesResolved: unresolvedFishSources.length === 0,
    warning: "This report measures catalog coverage. It does not replace source-license review, taxonomic acceptance checks, or husbandry review."
  }
};
console.log(JSON.stringify(report, null, 2));
