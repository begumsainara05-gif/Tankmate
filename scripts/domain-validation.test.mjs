import assert from "node:assert/strict";
import { isValidDateOnly, isValidIsoDateTime, isValidDateOrDateTime } from "../src/domain/dateValidation.ts";
import { validateTankDraft } from "../src/domain/tankValidation.ts";
import { assertTankCanBeEdited, assertTankCanBeArchived, assertTankCanBeRestored } from "../src/domain/tankLifecycle.ts";
import { assertTankReferenceExists } from "../src/domain/tankReferences.ts";
import { validateWaterTest, validateWaterTestForTank } from "../src/domain/measurements.ts";
import { filterPlantCatalog, freshwaterPlantCatalog } from "../src/domain/plantCatalog.ts";
import { filterFishForCurrentTankType, freshwaterPetFishCatalog, fishSources, fishCatalogStats, getFishById, searchFishCatalog } from "../src/domain/fishCatalog.ts";
import { addLocalDays, dateInputValue, formatLocalDate, localDateKey, parseLocalDateOnly } from "../src/domain/dateUtils.ts";
import { celsiusToFahrenheit, fahrenheitToCelsius, litresToUsGallons, usGallonsToLitres, convertTemperature, convertVolume, centimetresToInches, inchesToCentimetres } from "../src/domain/unitConversion.ts";
import { plantReferences } from "../src/domain/plantSources.ts";
import { openDataSources, isCommerciallyUsableOpenDataSource } from "../src/domain/openDataSources.ts";
import { buildTankOverviewMetrics, buildWaterTrendPoints } from "../src/domain/tankInsights.ts";

assert.equal(isValidDateOnly("2026-02-28"), true);
assert.equal(isValidDateOnly("2026-02-30"), false);
assert.equal(isValidDateOnly("2024-02-29"), true);
assert.equal(isValidDateOnly("2025-02-29"), false);
assert.equal(isValidDateOnly("2026-13-01"), false);
assert.equal(isValidDateOnly("2026-1-01"), false);
assert.equal(isValidIsoDateTime("2026-12-11T10:00:00.000Z"), true);
assert.equal(isValidIsoDateTime("2026-02-30T10:00:00.000Z"), false);
assert.equal(isValidDateOrDateTime("2026-12-11"), true);

const tank = { name: "Tank", volumeValue: 60, volumeUnit: "L", type: "planted", setupDate: "2026-02-30" };
assert.ok(validateTankDraft(tank).some((issue) => issue.field === "setupDate"));
assert.equal(validateTankDraft({ ...tank, setupDate: "2026-02-28" }).length, 0);
const activeLifecycleTank = { id: "tank-1", archivedAt: undefined };
const archivedLifecycleTank = { id: "tank-1", archivedAt: "2026-12-11T10:00:00.000Z" };
assert.doesNotThrow(() => assertTankCanBeEdited(activeLifecycleTank));
assert.throws(() => assertTankCanBeEdited(null), /could not be found/i);
assert.throws(() => assertTankCanBeEdited(archivedLifecycleTank), /archived.*restore/i);
assert.doesNotThrow(() => assertTankCanBeArchived(activeLifecycleTank));
assert.throws(() => assertTankCanBeArchived(archivedLifecycleTank), /already archived/i);
assert.throws(() => assertTankCanBeArchived(null), /could not be found/i);
assert.doesNotThrow(() => assertTankCanBeRestored(archivedLifecycleTank));
assert.throws(() => assertTankCanBeRestored(activeLifecycleTank), /archived aquarium could not be found/i);
assert.throws(() => assertTankCanBeRestored(null), /archived aquarium could not be found/i);
assert.doesNotThrow(() => assertTankReferenceExists("tank-1", [{ id: "tank-1" }]));
assert.throws(() => assertTankReferenceExists("tank-1", [{ id: "tank-1", archivedAt: "2026-12-11T10:00:00.000Z" }]), /active aquarium/i);
assert.throws(() => assertTankReferenceExists("missing-tank", [{ id: "tank-1" }]), /active aquarium/i);
for (const type of ["freshwater", "planted", "brackish", "marine"]) assert.equal(validateTankDraft({ ...tank, type, setupDate: "2026-02-28" }).length, 0);

const validationNow = Date.parse("2026-12-12T12:00:00.000Z");
assert.ok(validateWaterTest({ testedAt: "2026-12-13T12:00:00.000Z", ph: 7 }, validationNow).some((issue) => issue.field === "testedAt"));
assert.equal(validateWaterTest({ testedAt: "2026-12-12T11:59:59.000Z", ph: 7 }, validationNow).length, 0);
assert.ok(validateWaterTestForTank({ testedAt: "2026-12-13T12:00:00.000Z", ph: 7 }, "freshwater", validationNow).some((issue) => issue.field === "testedAt"));
assert.ok(validateWaterTest({ testedAt: "not-a-date", ph: 7 }).some((issue) => issue.field === "testedAt"));
assert.ok(validateWaterTest({ testedAt: "2026-12-11T10:00:00.000Z", ph: 15 }).some((issue) => issue.field === "ph"));
assert.equal(validateWaterTest({ testedAt: "2026-12-11T10:00:00.000Z", ph: 7 }).length, 0);
assert.equal(validateWaterTest({ testedAt: "2026-12-11T10:00:00.000Z", ghDgh: 8, khDkh: 4, chlorineMgL: 0, salinityPpt: 35, specificGravity: 1.025 }).length, 0);
assert.ok(validateWaterTest({ testedAt: "2026-12-11T10:00:00.000Z", salinityPpt: 60 }).some((issue) => issue.field === "salinityPpt"));
assert.ok(validateWaterTest({ testedAt: "2026-12-11T10:00:00.000Z", specificGravity: 1.2 }).some((issue) => issue.field === "specificGravity"));
assert.equal(validateWaterTestForTank({ testedAt: "2026-12-11T10:00:00.000Z", salinityPpt: 35 }, "marine").length, 0);
assert.equal(validateWaterTestForTank({ testedAt: "2026-12-11T10:00:00.000Z", specificGravity: 1.025 }, "brackish").length, 0);
assert.ok(validateWaterTestForTank({ testedAt: "2026-12-11T10:00:00.000Z", salinityPpt: 0.2 }, "freshwater").some((issue) => issue.field === "salinityPpt"));
assert.ok(validateWaterTestForTank({ testedAt: "2026-12-11T10:00:00.000Z", specificGravity: 1.001 }, "planted").some((issue) => issue.field === "specificGravity"));
assert.ok(validateWaterTest({ testedAt: "2026-12-11T10:00:00.000Z", chlorineMgL: -0.1 }).some((issue) => issue.field === "chlorineMgL"));


const fixedDate = new Date(2026, 11, 11, 8, 30, 0);
assert.equal(localDateKey(fixedDate), "2026-12-11");
const localMidday = new Date(2026, 11, 11, 12, 0, 0);
assert.equal(dateInputValue(localMidday.toISOString()), "2026-12-11");
assert.equal(dateInputValue("2026-12-11"), "2026-12-11");
assert.equal(formatLocalDate("2026-12-11"), new Date(2026, 11, 11, 12).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }));
assert.equal(parseLocalDateOnly("2026-02-30"), null);
assert.equal(parseLocalDateOnly("2024-02-29")?.getDate(), 29);
assert.equal(dateInputValue(addLocalDays(fixedDate, 1)), "2026-12-12");

assert.ok(freshwaterPlantCatalog.length >= 10);
assert.equal(plantReferences[0].id, "tropica-plant-catalog");
assert.ok(freshwaterPlantCatalog.length >= 20);
assert.ok(freshwaterPlantCatalog.every((plant) => Array.isArray(plant.sourceIds) && Array.isArray(plant.sourceLinkedFields) && ["source_linked", "needs_review"].includes(plant.reviewStatus)));
assert.ok(freshwaterPlantCatalog.filter((plant) => plant.reviewStatus === "source_linked").every((plant) => plant.sourceIds.length > 0 && plant.sourceLinkedFields.length > 0));
assert.ok(freshwaterPlantCatalog.filter((plant) => plant.reviewStatus === "needs_review").every((plant) => plant.sourceIds.length === 0 && plant.sourceLinkedFields.length === 0));
assert.ok(freshwaterPlantCatalog.filter((plant) => plant.reviewStatus === "source_linked").every((plant) => plant.sourceIds.every((id) => plantReferences.some((source) => source.id === id))));
assert.ok(freshwaterPlantCatalog.some((plant) => plant.reviewStatus === "needs_review"));
assert.ok(freshwaterPlantCatalog.every((plant) => plant.name && plant.group && plant.placement && plant.lightLevel && plant.waterType === "freshwater"));
assert.ok(freshwaterPlantCatalog.some((plant) => plant.beginnerFriendly));
assert.deepEqual(new Set(freshwaterPlantCatalog.map((plant) => plant.group)), new Set(["Rhizome", "Rosette", "Stem", "Moss", "Carpet"]));
assert.ok(freshwaterPlantCatalog.every((plant) => ["Low", "Low–medium", "Medium", "Medium–high", "Not specified"].includes(plant.lightLevel)));
assert.ok(freshwaterPlantCatalog.some((plant) => plant.placement === "Floating"));
assert.ok(filterPlantCatalog(freshwaterPlantCatalog, { placement: "Floating" }).every((plant) => plant.placement === "Floating"));
assert.ok(filterPlantCatalog(freshwaterPlantCatalog, { group: "Rhizome" }).every((plant) => plant.group === "Rhizome"));
assert.ok(filterPlantCatalog(freshwaterPlantCatalog, { beginnerFriendlyOnly: true }).every((plant) => plant.beginnerFriendly));
assert.ok(filterPlantCatalog(freshwaterPlantCatalog, { waterType: "marine" }).length === 0);
assert.deepEqual(filterPlantCatalog(freshwaterPlantCatalog, { group: "Carpet", placement: "Floating" }), []);
assert.equal(filterPlantCatalog(freshwaterPlantCatalog, { beginnerFriendlyOnly: true }).length > 0, true);


assert.ok(freshwaterPetFishCatalog.length >= 180);
assert.equal(fishCatalogStats.total, freshwaterPetFishCatalog.length);
assert.ok(fishCatalogStats.withFoodGuidance >= 8);
assert.ok(fishCatalogStats.brackish > 0 && fishCatalogStats.marine > 0);
assert.equal(new Set(freshwaterPetFishCatalog.map((fish) => fish.id)).size, freshwaterPetFishCatalog.length);
assert.equal(new Set(freshwaterPetFishCatalog.map((fish) => fish.scientificName.toLowerCase())).size, freshwaterPetFishCatalog.length);
assert.ok(freshwaterPetFishCatalog.every((fish) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(fish.id)));
assert.ok(freshwaterPetFishCatalog.every((fish) => ["freshwater", "brackish", "marine", "variable"].includes(fish.waterType)));
assert.ok(freshwaterPetFishCatalog.every((fish) => fish.aliases.every((alias) => alias.trim().length > 0)));
assert.ok(searchFishCatalog("ember tetra").some((fish) => fish.id === "hyphessobrycon-amandae"));
assert.ok(searchFishCatalog("Dario dario").some((fish) => fish.commonName === "Scarlet badis"));
assert.ok(searchFishCatalog("", "Killifish").every((fish) => fish.group === "Killifish"));
assert.ok(filterFishForCurrentTankType(freshwaterPetFishCatalog, "freshwater").every((fish) => fish.waterType === "freshwater"));
assert.ok(filterFishForCurrentTankType(freshwaterPetFishCatalog, "planted").every((fish) => fish.waterType === "freshwater"));
assert.ok(filterFishForCurrentTankType(freshwaterPetFishCatalog, "brackish").every((fish) => fish.waterType === "brackish"));
assert.ok(filterFishForCurrentTankType(freshwaterPetFishCatalog, "marine").every((fish) => fish.waterType === "marine"));
assert.ok(searchFishCatalog("clownfish").some((fish) => fish.waterType === "marine"));
assert.ok(searchFishCatalog("bumblebee goby").some((fish) => fish.waterType === "brackish"));
assert.ok(!filterFishForCurrentTankType(freshwaterPetFishCatalog, "freshwater").some((fish) => fish.waterType === "brackish" || fish.waterType === "marine" || fish.waterType === "variable"));
assert.ok(freshwaterPetFishCatalog.every((fish) => fish.commonName && fish.scientificName && fish.group && fish.waterType));
assert.ok(freshwaterPetFishCatalog.every((fish) => fish.profileStatus === "needs_review" || fish.profile));
assert.ok(freshwaterPetFishCatalog.filter((fish) => fish.profile).every((fish) =>
  Object.values(fish.profile).flatMap((value) => value && typeof value === "object" && "sourceIds" in value ? value.sourceIds : [])
    .every((sourceId) => fishSources.some((source) => source.id === sourceId))
));
assert.equal(searchFishCatalog("Paracheirodon innesi")[0]?.id, "paracheirodon-innesi");
assert.equal(searchFishCatalog("Fancy guppy")[0]?.id, "poecilia-reticulata");
assert.equal(searchFishCatalog("cichlid", "Cichlids").every((fish) => fish.group === "Cichlids"), true);
assert.equal(getFishById("poecilia-reticulata")?.commonName, "Guppy");
assert.equal(getFishById("missing-species"), undefined);
assert.ok(freshwaterPetFishCatalog.some((fish) => fish.profileStatus === "partial"));
assert.ok(getFishById("betta-splendens")?.profile?.foodOptions?.value.prepared.includes("Quality Betta-appropriate dried food"));
assert.ok(getFishById("poecilia-reticulata")?.profile?.foodOptions?.value.frozen.includes("Small frozen bloodworms"));
assert.ok(getFishById("sewellia-lineolata")?.profile?.foodOptions?.value.plantFoods?.includes("Suitable fresh vegetables"));
assert.ok(getFishById("corydoras-aeneus")?.profile?.foodOptions?.value.prepared.includes("Sinking catfish pellets"));
assert.ok(getFishById("trichogaster-chuna")?.profile?.foodOptions?.value.frozen.includes("Small bloodworms"));
assert.ok(getFishById("melanotaenia-boesemani")?.profile?.foodOptions?.value.prepared.includes("Quality flakes"));
assert.ok(getFishById("epiplatys-annulatus")?.profile?.foodOptions?.value.frozen.includes("Brine shrimp"));
assert.ok(getFishById("apistogramma-cacatuoides")?.profile?.foodOptions?.value.live.includes("Daphnia"));
assert.ok(getFishById("pterophyllum-scalare")?.profile?.foodOptions?.value.prepared.includes("Specialised cichlid pellets"));
assert.ok(getFishById("pterophyllum-scalare")?.profile?.foodOptions?.note?.includes("American cichlids"));
assert.ok(freshwaterPetFishCatalog.filter((fish) => fish.profile?.foodOptions).every((fish) =>
  fish.profile?.foodOptions?.sourceIds.every((sourceId) => fishSources.some((source) => source.id === sourceId))
));
assert.ok(freshwaterPetFishCatalog.some((fish) => fish.profileStatus === "needs_review"));
assert.equal(getFishById("amphiprion-ocellaris")?.waterType, "marine");
assert.equal(getFishById("scatophagus-argus")?.waterType, "brackish");
assert.equal(getFishById("amphiprion-ocellaris")?.profile, undefined);
assert.equal(getFishById("tanichthys-albonubes")?.profile?.temperatureC?.value.min, 17);
assert.equal(getFishById("misgurnus-anguillicaudatus")?.profile?.adultSizeCm?.value.max, 25);
assert.equal(getFishById("sewellia-lineolata")?.profile?.cautions?.sourceIds[0], "oata-hillstream-weather-loaches");
assert.ok(fishSources.some((source) => source.id === "oata-platies-swordtails"));
assert.ok(fishSources.some((source) => source.id === "oata-rasboras"));

assert.equal(Number(celsiusToFahrenheit(25).toFixed(2)), 77);
assert.equal(Number(fahrenheitToCelsius(77).toFixed(2)), 25);
assert.equal(Number(litresToUsGallons(100).toFixed(2)), 26.42);
assert.equal(Number(usGallonsToLitres(26.42).toFixed(1)), 100.0);
assert.equal(Number(convertTemperature(25, "C", "F").toFixed(1)), 77);
assert.equal(Number(convertVolume(100, "L", "US_GAL").toFixed(2)), 26.42);
assert.equal(Number(centimetresToInches(2.54).toFixed(2)), 1);
assert.equal(Number(inchesToCentimetres(1).toFixed(2)), 2.54);
console.log("Domain validation tests passed.");

const neonTetraProfile = getFishById("paracheirodon-innesi")?.profile;
assert.equal(getFishById("paracheirodon-innesi")?.profileStatus, "partial");
assert.ok(neonTetraProfile?.foodOptions?.value.prepared.includes("Quality small dried food"));
assert.ok(neonTetraProfile?.foodOptions?.value.frozen.includes("Daphnia"));
assert.ok(neonTetraProfile?.naturalHabitat?.value.includes("Forest streams"));
assert.ok(neonTetraProfile?.unknownFields.length > 0);
for (const fact of [neonTetraProfile?.naturalHabitat, neonTetraProfile?.temperatureC, neonTetraProfile?.ph, neonTetraProfile?.foodOptions]) {
  assert.ok(fact?.sourceIds.includes("seriouslyfish-neon-tetra"), "Neon tetra profile facts must retain their species-specific source.");
}
const cherryBarbProfile = getFishById("puntius-titteya")?.profile;
assert.equal(getFishById("puntius-titteya")?.profileStatus, "partial");
assert.ok(cherryBarbProfile?.foodOptions?.value.prepared.includes("Quality dried flakes"));
assert.ok(cherryBarbProfile?.foodOptions?.value.frozen.includes("Daphnia"));
assert.ok(cherryBarbProfile?.foodOptions?.sourceIds.includes("seriouslyfish-cherry-barb"));
assert.ok(cherryBarbProfile?.unknownFields.length > 0);
assert.ok(getFishById("trigonostigma-espei")?.profile?.foodOptions?.note?.includes("Group-level"));
assert.ok(getFishById("devario-aequipinnatus")?.profile?.foodOptions?.note?.includes("Group-level"));
assert.ok(getFishById("hemigrammus-erythrozonus")?.profile?.socialNeeds?.note?.includes("group guidance"));

const gouramiProfile = getFishById("trichopodus-microlepis")?.profile;
assert.ok(gouramiProfile?.foodOptions?.value.prepared.includes("Quality tropical flakes"));
assert.ok(gouramiProfile?.foodOptions?.note?.includes("Group-level"));
const rainbowfishProfile = getFishById("melanotaenia-splendida")?.profile;
assert.ok(rainbowfishProfile?.foodOptions?.value.prepared.includes("Quality flakes"));
assert.ok(rainbowfishProfile?.foodOptions?.note?.includes("Group-level"));

const killifishProfile = getFishById("epiplatys-annulatus")?.profile;
assert.ok(killifishProfile?.naturalHabitat?.value.includes("small pools"));
assert.ok(killifishProfile?.temperatureC?.note?.includes("General group guidance"));
assert.ok(killifishProfile?.socialNeeds?.value.includes("at least three"));
assert.ok(killifishProfile?.foodOptions?.note?.includes("Group-level"));
assert.equal(getFishById("aphanius-mento")?.profileStatus, "partial");
assert.ok(getFishById("aphanius-mento")?.profile?.foodOptions?.note?.includes("Group-level"));
const otocinclusProfile = getFishById("otocinclus-affinis")?.profile;
assert.ok(otocinclusProfile?.foodOptions?.value.prepared.includes("Species-appropriate sinking foods"));
assert.ok(otocinclusProfile?.diet?.value.includes("Diet varies widely"));
assert.ok(otocinclusProfile?.aquariumSetup?.value.includes("sand or fine gravel"));
assert.ok(otocinclusProfile?.unknownFields.length > 0);
assert.ok(fishSources.some((source) => source.id === "oata-tetra-pencilfish"));
assert.ok(fishSources.some((source) => source.id === "oata-barbs"));
assert.ok(fishSources.some((source) => source.id === "oata-freshwater-catfish"));

assert.equal(openDataSources.length, 3);
assert.ok(openDataSources.every((source) => source.id && source.url.startsWith("https://") && source.attribution && source.permittedScope && source.restrictions));
const gbifTaxonomy = openDataSources.find((source) => source.id === "gbif-backbone-taxonomy");
assert.equal(gbifTaxonomy?.license, "CC-BY-4.0");
assert.equal(isCommerciallyUsableOpenDataSource(gbifTaxonomy), true);
assert.match(gbifTaxonomy?.restrictions ?? "", /does not establish aquarium suitability/i);
const fishBaseReference = openDataSources.find((source) => source.id === "fishbase-reference");
assert.equal(fishBaseReference?.license, "CC-BY-NC-4.0");
assert.equal(isCommerciallyUsableOpenDataSource(fishBaseReference), false);
const iNaturalistSource = openDataSources.find((source) => source.id === "inaturalist-observations");
assert.equal(iNaturalistSource?.commercialReuseAllowed, null);
assert.equal(isCommerciallyUsableOpenDataSource(iNaturalistSource), false);

const cc0Candidate = { ...gbifTaxonomy, id: "cc0-test", license: "CC0-1.0" };
assert.equal(isCommerciallyUsableOpenDataSource(cc0Candidate), true);
assert.match(gbifTaxonomy?.restrictions ?? "", /legacy checklist last updated in 2023/i);


// Tank overview and water trend calculations are deliberately descriptive,
// tank-scoped and never convert an unrecorded measurement into zero.
const insightsNow = Date.parse("2026-12-12T12:00:00.000Z");
const insightTests = [
  { id: "w-old", tankId: "tank-a", testedAt: "2026-12-01T10:00:00.000Z", ph: 6.8, nitrateMgL: 10, createdAt: "2026-12-01T10:00:00.000Z" },
  { id: "w-new", tankId: "tank-a", testedAt: "2026-12-11T10:00:00.000Z", ph: 7.1, ammoniaMgL: 0, createdAt: "2026-12-11T10:00:00.000Z" },
  { id: "w-other", tankId: "tank-b", testedAt: "2026-12-12T09:00:00.000Z", ph: 8, createdAt: "2026-12-12T09:00:00.000Z" },
  { id: "w-future", tankId: "tank-a", testedAt: "2026-12-13T10:00:00.000Z", ph: 9, createdAt: "2026-12-13T10:00:00.000Z" },
  { id: "w-invalid", tankId: "tank-a", testedAt: "not-a-date", ph: 9, createdAt: "2026-12-11T10:00:00.000Z" }
];
const insightTasks = [
  { id: "t-overdue", tankId: "tank-a", title: "Test water", category: "testing", dueAt: "2026-12-10T00:00:00.000Z" },
  { id: "t-open", tankId: "tank-a", title: "Trim plants", category: "plant_trim", dueAt: "2026-12-12T00:00:00.000Z" },
  { id: "t-done", tankId: "tank-a", title: "Clean glass", category: "glass_clean", dueAt: "2026-12-01T00:00:00.000Z", completedAt: "2026-12-02T00:00:00.000Z" },
  { id: "t-other", tankId: "tank-b", title: "Other tank task", category: "other", dueAt: "2026-12-01T00:00:00.000Z" }
];
const insightInventory = [
  { id: "i-fish", tankId: "tank-a", kind: "livestock", name: "Tetra", quantity: 6, createdAt: "2026-12-01T00:00:00.000Z" },
  { id: "i-plant", tankId: "tank-a", kind: "plant", name: "Anubias", quantity: 3, createdAt: "2026-12-01T00:00:00.000Z" },
  { id: "i-other", tankId: "tank-b", kind: "livestock", name: "Guppy", quantity: 4, createdAt: "2026-12-01T00:00:00.000Z" }
];
const overview = buildTankOverviewMetrics("tank-a", insightTests, insightTasks, insightInventory, insightsNow);
assert.equal(overview.waterTestCount, 2);
assert.equal(overview.latestTest?.id, "w-new");
assert.equal(overview.recordedMeasurements, 2);
assert.equal(overview.openTaskCount, 2);
assert.equal(overview.overdueTaskCount, 1);
assert.equal(overview.completedTaskCount, 1);
assert.equal(overview.livestockUnits, 6);
assert.equal(overview.plantUnits, 3);
assert.equal(overview.inventoryEntryCount, 2);
assert.equal(overview.latestTestAgeDays, 1);
const emptyOverview = buildTankOverviewMetrics("missing", insightTests, insightTasks, insightInventory, insightsNow);
assert.equal(emptyOverview.latestTest, null);
assert.equal(emptyOverview.latestTestAgeDays, null);
assert.equal(emptyOverview.recordedMeasurements, 0);

const tankATests = insightTests.filter((test) => test.tankId === "tank-a");
const sevenDayTrend = buildWaterTrendPoints(tankATests, "ph", 7, insightsNow, 10);
assert.deepEqual(sevenDayTrend.map((point) => point.id), ["w-new"]);
const allTrend = buildWaterTrendPoints(tankATests, "ph", null, insightsNow, 10);
assert.deepEqual(allTrend.map((point) => point.id), ["w-old", "w-new"]);
assert.deepEqual(buildWaterTrendPoints(tankATests, "nitrateMgL", null, insightsNow).map((point) => point.value), [10]);
assert.deepEqual(buildWaterTrendPoints(tankATests, "ph", null, insightsNow, 1, (value) => value * 2).map((point) => point.value), [14.2]);
assert.deepEqual(buildWaterTrendPoints(tankATests, "salinityPpt", null, insightsNow), []);
