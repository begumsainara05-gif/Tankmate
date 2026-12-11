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
assert.throws(() => assertTankReferenceExists("missing-tank", [{ id: "tank-1" }]), /aquarium that no longer exists/i);
for (const type of ["freshwater", "planted", "brackish", "marine"]) assert.equal(validateTankDraft({ ...tank, type, setupDate: "2026-02-28" }).length, 0);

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
assert.ok(getFishById("betta-splendens")?.profile?.foodOptions?.value.prepared.includes("Specialist Betta pellets"));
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
