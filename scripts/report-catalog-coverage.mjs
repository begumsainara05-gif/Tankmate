import { petFishCatalog, fishSources, FISH_CATALOG_TARGET } from "../src/domain/fishCatalog.ts";
import { freshwaterPlantCatalog, isPlantFieldSourceLinked } from "../src/domain/plantCatalog.ts";
import { plantReferences } from "../src/domain/plantSources.ts";
import { openDataSources, isCommerciallyUsableOpenDataSource } from "../src/domain/openDataSources.ts";

const normalizedFishNames = petFishCatalog.map((fish) => fish.scientificName.trim().toLowerCase());
const fishIds = petFishCatalog.map((fish) => fish.id);
const duplicateValues = (values) => [...new Set(values.filter((value, index) => values.indexOf(value) !== index))];
const careKeys = ["naturalHabitat", "diet", "foodOptions", "adultSizeCm", "temperament", "tankZone", "temperatureC", "ph", "ghDgh", "khDkh", "minimumTankLitres", "socialNeeds", "aquariumSetup", "cautions"];
const fishCareCoverage = Object.fromEntries(careKeys.map((key) => [key, petFishCatalog.filter((fish) => !!fish.profile?.[key]).length]));
const fishCareCoveragePercent = Object.fromEntries(careKeys.map((key) => [
  key,
  Number((petFishCatalog.filter((fish) => !!fish.profile?.[key]).length / petFishCatalog.length * 100).toFixed(1))
]));
const priorityCareFields = ["foodOptions", "naturalHabitat", "diet", "temperatureC", "ph", "minimumTankLitres", "socialNeeds", "aquariumSetup", "cautions"];
const fishCareGaps = petFishCatalog.map((fish) => ({
  id: fish.id,
  commonName: fish.commonName,
  scientificName: fish.scientificName,
  profileStatus: fish.profileStatus,
  missingPriorityFields: priorityCareFields.filter((field) => !fish.profile?.[field]),
  unknownFields: fish.profile?.unknownFields ?? ["entire care profile"]
}));
const fishProfilesWithFood = petFishCatalog.filter((fish) => !!fish.profile?.foodOptions).length;
const fishProfilesWithHabitat = petFishCatalog.filter((fish) => !!fish.profile?.naturalHabitat).length;
const fishProfilesWithBothFoodAndHabitat = petFishCatalog.filter((fish) => !!fish.profile?.foodOptions && !!fish.profile?.naturalHabitat).length;
const fishProfilesWithNoCareData = petFishCatalog.filter((fish) => !fish.profile).length;
const groupLevelCareFacts = petFishCatalog.reduce((total, fish) => total + Object.values(fish.profile ?? {}).filter((fact) =>
  fact && typeof fact === "object" && typeof fact.note === "string" && /group-level/i.test(fact.note)
).length, 0);
const unresolvedFishSources = [];
for (const fish of petFishCatalog) {
  for (const [field, fact] of Object.entries(fish.profile ?? {})) {
    if (!fact || typeof fact !== "object" || !("sourceIds" in fact)) continue;
    for (const sourceId of fact.sourceIds ?? []) {
      if (!fishSources.some((source) => source.id === sourceId)) unresolvedFishSources.push({ fishId: fish.id, field, sourceId });
    }
  }
}
const unresolvedPlantSources = [];
for (const plant of freshwaterPlantCatalog) {
  for (const sourceId of plant.sourceIds) {
    if (!plantReferences.some((source) => source.id === sourceId)) unresolvedPlantSources.push({ plant: plant.name, sourceId });
  }
}
const plantsByReviewStatus = Object.fromEntries(["source_linked", "needs_review"].map((status) => [status, freshwaterPlantCatalog.filter((plant) => plant.reviewStatus === status).length]));
const fishSourcesByReuseStatus = Object.fromEntries(["confirmed", "review_required"].map((status) => [status, fishSources.filter((source) => source.commercialReuseStatus === status).length]));
const plantSourcesByReuseStatus = Object.fromEntries(["confirmed", "review_required"].map((status) => [status, plantReferences.filter((source) => source.commercialReuseStatus === status).length]));
const openDataSourcesByLicense = Object.fromEntries([...new Set(openDataSources.map((source) => source.license))].map((license) => [license, openDataSources.filter((source) => source.license === license).length]));
const openDataSourcesCommerciallyUsable = openDataSources.filter(isCommerciallyUsableOpenDataSource).map((source) => source.id);
const openDataSourcesBlockedOrConditional = openDataSources.filter((source) => !isCommerciallyUsableOpenDataSource(source)).map((source) => ({ id: source.id, license: source.license, commercialReuseAllowed: source.commercialReuseAllowed }));
const plantFieldCoverage = Object.fromEntries(["identity", "growth form", "placement", "beginner difficulty", "lighting"].map((field) => [field, freshwaterPlantCatalog.filter((plant) => isPlantFieldSourceLinked(plant, field)).length]));
const duplicateFishNames = duplicateValues(normalizedFishNames);
const duplicateFishIds = duplicateValues(fishIds);
const duplicatePlantNames = duplicateValues(freshwaterPlantCatalog.map((plant) => plant.name.trim().toLowerCase()));
const report = {
  generatedAt: new Date().toISOString(),
  fish: {
    target: FISH_CATALOG_TARGET,
    indexed: petFishCatalog.length,
    remainingToTarget: Math.max(0, FISH_CATALOG_TARGET - petFishCatalog.length),
    progressPercent: Number((petFishCatalog.length / FISH_CATALOG_TARGET * 100).toFixed(1)),
    uniqueScientificNames: new Set(normalizedFishNames).size,
    uniqueIds: new Set(fishIds).size,
    duplicateScientificNames: duplicateFishNames,
    duplicateIds: duplicateFishIds,
    waterTypes: Object.fromEntries(["freshwater", "brackish", "marine", "variable"].map((type) => [type, petFishCatalog.filter((fish) => fish.waterType === type).length])),
    profileStatuses: Object.fromEntries(["verified", "partial", "needs_review"].map((status) => [status, petFishCatalog.filter((fish) => fish.profileStatus === status).length])),
    profiles: petFishCatalog.filter((fish) => !!fish.profile).length,
    foodGuides: petFishCatalog.filter((fish) => !!fish.profile?.foodOptions).length,
    careFieldCoverage: fishCareCoverage,
    careFieldCoveragePercent: fishCareCoveragePercent,
    priorityCareFields,
    foodProfileCount: fishProfilesWithFood,
    habitatProfileCount: fishProfilesWithHabitat,
    foodAndHabitatProfileCount: fishProfilesWithBothFoodAndHabitat,
    noCareProfileCount: fishProfilesWithNoCareData,
    explicitlyGroupLevelFactCount: groupLevelCareFacts,
    fishCareGaps,
    sourceRecords: fishSources.length,
    sourceReuseStatus: fishSourcesByReuseStatus,
    unresolvedSourceReferences: unresolvedFishSources
  },
  openDataGovernance: {\n    registeredSources: openDataSources.length,\n    licenses: openDataSourcesByLicense,\n    commerciallyUsableSourceIds: openDataSourcesCommerciallyUsable,\n    blockedOrConditionalSources: openDataSourcesBlockedOrConditional\n  },\n  plants: {
    freshwaterEntries: freshwaterPlantCatalog.length,
    reviewStatuses: plantsByReviewStatus,
    sourceLinkedEntries: plantsByReviewStatus.source_linked,
    needsReviewEntries: plantsByReviewStatus.needs_review,
    sourceReferences: plantReferences.length,
    sourceReuseStatus: plantSourcesByReuseStatus,
    fieldEvidenceCoverage: plantFieldCoverage,
    duplicateNames: duplicatePlantNames,
    unresolvedSourceReferences: unresolvedPlantSources
  },
  releaseReadiness: {
    fishTargetReached: petFishCatalog.length >= FISH_CATALOG_TARGET,
    fishNamesUnique: duplicateFishNames.length === 0,
    fishIdsUnique: duplicateFishIds.length === 0,
    fishSourceReferencesResolved: unresolvedFishSources.length === 0,
    plantNamesUnique: duplicatePlantNames.length === 0,
    plantSourceReferencesResolved: unresolvedPlantSources.length === 0,
    allFishSourceRightsConfirmed: fishSourcesByReuseStatus.review_required === 0,
    allPlantSourceRightsConfirmed: plantSourcesByReuseStatus.review_required === 0,
    warning: "Coverage counts do not prove that every fact is correct. Release still requires taxonomic acceptance, commercial license review, field-level source review, and husbandry validation."
  }
};
console.log(JSON.stringify(report, null, 2));
