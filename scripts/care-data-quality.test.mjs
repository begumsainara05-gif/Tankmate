import assert from "node:assert/strict";
import { petFishCatalog, fishSources } from "../src/domain/fishCatalog.ts";
import { filterPlantCatalog, freshwaterPlantCatalog, isPlantFieldSourceLinked } from "../src/domain/plantCatalog.ts";
import { plantReferences } from "../src/domain/plantSources.ts";

const validDate = (value) => {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
};
const sourceMap = (sources, label) => {
  const ids = new Set();
  for (const source of sources) {
    assert.ok(source.id?.trim(), `${label} source ID is required`);
    assert.ok(!ids.has(source.id), `Duplicate ${label} source ID: ${source.id}`);
    ids.add(source.id);
    assert.ok(source.publisher?.trim() && source.title?.trim() && source.scope?.trim(), `${label} source metadata is incomplete: ${source.id}`);
    assert.ok(["review_required", "confirmed"].includes(source.commercialReuseStatus), `${label} source reuse status must be explicit: ${source.id}`);
    assert.ok(typeof source.url === "string" && /^https:\/\//.test(source.url), `${label} source must use HTTPS: ${source.id}`);
    let parsedUrl;
    try { parsedUrl = new URL(source.url); } catch { assert.fail(`${label} source URL is malformed: ${source.id}`); }
    assert.equal(parsedUrl.protocol, "https:", `${label} source protocol must be HTTPS: ${source.id}`);
    assert.ok(parsedUrl.hostname && !parsedUrl.username && !parsedUrl.password, `${label} source URL must have a hostname and no embedded credentials: ${source.id}`);
    assert.ok(validDate(source.accessedOn), `${label} source has invalid access date: ${source.id}`);
  }
  return ids;
};
const fishSourceIds = sourceMap(fishSources, "Fish");
const plantSourceIds = sourceMap(plantReferences, "Plant");

const seenFishIds = new Set();
const seenScientificNames = new Set();
const range = (value, path, { min = 0, max = Number.POSITIVE_INFINITY, allowZero = false } = {}) => {
  assert.equal(typeof value, "number", `${path} must be numeric`);
  assert.ok(Number.isFinite(value), `${path} must be finite`);
  assert.ok(allowZero ? value >= min : value > min, `${path} is below the allowed minimum`);
  assert.ok(value <= max, `${path} is above the allowed maximum`);
};

for (const fish of petFishCatalog) {
  assert.ok(fish.id?.trim() && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(fish.id), `Invalid fish ID: ${fish.id}`);
  assert.ok(!seenFishIds.has(fish.id), `Duplicate fish ID: ${fish.id}`);
  seenFishIds.add(fish.id);
  const scientific = fish.scientificName.trim().toLocaleLowerCase();
  assert.ok(scientific, `Missing scientific name for ${fish.id}`);
  assert.ok(!seenScientificNames.has(scientific), `Duplicate scientific name: ${fish.scientificName}`);
  seenScientificNames.add(scientific);
  assert.ok(fish.commonName?.trim() && fish.group && fish.waterType, `Incomplete identity: ${fish.id}`);
  assert.ok(Array.isArray(fish.aliases) && fish.aliases.every((alias) => alias.trim()), `Invalid aliases: ${fish.id}`);
  assert.ok(["verified", "partial", "needs_review"].includes(fish.profileStatus), `Invalid review status: ${fish.id}`);

  if (!fish.profile) {
    assert.notEqual(fish.profileStatus, "verified", `Verified fish must have a care profile: ${fish.id}`);
    continue;
  }
  assert.ok(Array.isArray(fish.profile.unknownFields), `unknownFields must be explicit: ${fish.id}`);
  for (const [field, fact] of Object.entries(fish.profile)) {
    if (field === "unknownFields") continue;
    assert.ok(fact && typeof fact === "object", `Malformed ${field} fact on ${fish.id}`);
    assert.ok(Array.isArray(fact.sourceIds) && fact.sourceIds.length > 0, `${fish.id} ${field} must cite at least one source`);
    for (const id of fact.sourceIds) assert.ok(fishSourceIds.has(id), `Unknown fish source ${id} on ${fish.id} ${field}`);
    if (fact.value && typeof fact.value === "object" && "min" in fact.value && "max" in fact.value) {
      range(fact.value.min, `${fish.id} ${field}.min`, { min: 0, max: field === "ph" ? 14 : field === "temperatureC" ? 45 : 500, allowZero: field === "ph" || field === "temperatureC" || field === "ghDgh" || field === "khDkh" });
      range(fact.value.max, `${fish.id} ${field}.max`, { min: 0, max: field === "ph" ? 14 : field === "temperatureC" ? 45 : 500, allowZero: field === "ph" || field === "temperatureC" || field === "ghDgh" || field === "khDkh" });
      assert.ok(fact.value.min <= fact.value.max, `Reversed ${field} range on ${fish.id}`);
    }
    if (field === "minimumTankLitres") range(fact.value?.value, `${fish.id} minimumTankLitres.value`, { min: 0, max: 100000 });
    if (field === "ghDgh" || field === "khDkh") {
      for (const bound of ["min", "max"]) if (fact.value?.[bound] !== undefined) range(fact.value[bound], `${fish.id} ${field}.${bound}`, { min: 0, max: 100, allowZero: true });
      if (fact.value?.min !== undefined && fact.value?.max !== undefined) assert.ok(fact.value.min <= fact.value.max, `Reversed ${field} range on ${fish.id}`);
    }
  }
  if (fish.profileStatus === "verified") assert.equal(fish.profile.unknownFields.length, 0, `Verified profile still has unknown fields: ${fish.id}`);
  if (fish.profileStatus === "partial") assert.ok(fish.profile.unknownFields.length > 0, `Partial profile must disclose unknown fields: ${fish.id}`);
}

const speciesCareExpectations = [
  ["betta-splendens", "seriouslyfish-betta-splendens"],
  ["poecilia-reticulata", "seriouslyfish-guppy"],
  ["paracheirodon-innesi", "seriouslyfish-neon-tetra"],
  ["paracheirodon-simulans", "seriouslyfish-green-neon"],
  ["paracheirodon-axelrodi", "seriouslyfish-cardinal-tetra"],
  ["danio-rerio", "seriouslyfish-zebra-danio"],
  ["trigonostigma-heteromorpha", "seriouslyfish-harlequin-rasbora"],
  ["corydoras-paleatus", "seriouslyfish-pepper-cory"],
  ["xiphophorus-maculatus", "seriouslyfish-platy"],
  ["xiphophorus-hellerii", "seriouslyfish-swordtail"],
  ["poecilia-sphenops", "seriouslyfish-molly"],
  ["puntius-titteya", "seriouslyfish-cherry-barb"],
  ["trichogaster-lalius", "seriouslyfish-dwarf-gourami"]
];
for (const [id, sourceId] of speciesCareExpectations) {
  const fish = petFishCatalog.find((entry) => entry.id === id);
  assert.ok(fish, `Expected species care profile is missing: ${id}`);
  assert.equal(fish.profileStatus, "partial", `${id} must remain partial until its full review is complete`);
  assert.ok(fish.profile?.temperatureC?.sourceIds.includes(sourceId), `${id} temperature must cite its species source`);
  assert.ok(fish.profile?.ph?.sourceIds.includes(sourceId), `${id} pH must cite its species source`);
  assert.ok(fish.profile?.unknownFields.length > 0, `${id} must disclose remaining unknown fields`);
  assert.equal(fishSources.find((source) => source.id === sourceId)?.commercialReuseStatus, "review_required", `${id} source rights must not be assumed`);
}
const greenNeon = petFishCatalog.find((entry) => entry.id === "paracheirodon-simulans");
assert.deepEqual(greenNeon.profile?.temperatureC?.value, { min: 24, max: 27 });
assert.deepEqual(greenNeon.profile?.ghDgh?.value, { min: 1, max: 8 });

assert.ok(freshwaterPlantCatalog.length >= 50, "Freshwater plant identity coverage should include the expanded starter set.");
for (const name of ["Alternanthera reineckii 'Mini'", "Anubias gracilis", "Bacopa caroliniana", "Hygrophila difformis", "Microsorum pteropus 'Narrow'"]) {
  assert.ok(freshwaterPlantCatalog.some((plant) => plant.name === name), `Expanded plant identity missing: ${name}`);
}
assert.ok(plantReferences.some((source) => source.id === "tropica-layout-60" && source.scope.includes("layout 60")));
assert.ok(plantReferences.filter((source) => source.id.startsWith("tropica-")).every((source) => source.commercialReuseStatus === "review_required"), "Tropica reuse must remain pending legal review.");

const seenPlants = new Set();
for (const plant of freshwaterPlantCatalog) {
  const key = plant.name.trim().toLocaleLowerCase();
  assert.ok(key && !seenPlants.has(key), `Duplicate/blank plant name: ${plant.name}`);
  seenPlants.add(key);
  assert.equal(plant.waterType, "freshwater", `Non-freshwater plant slipped into freshwater-only index: ${plant.name}`);
  assert.ok(plant.sourceIds.every((id) => plantSourceIds.has(id)), `Unknown plant source on ${plant.name}`);
  assert.ok(Array.isArray(plant.sourceLinkedFields) && plant.sourceLinkedFields.every((field) => typeof field === "string" && field.trim()), `Invalid field evidence metadata: ${plant.name}`);
  if (plant.reviewStatus === "source_linked") {
    assert.ok(isPlantFieldSourceLinked(plant, "identity"), `Source-linked plant identity must be explicitly evidenced: ${plant.name}`);
  } else {
    for (const field of ["identity", "growth form", "placement", "lighting", "beginner difficulty"]) {
      assert.equal(isPlantFieldSourceLinked(plant, field), false, `Unreviewed plant cannot claim sourced ${field}: ${plant.name}`);
    }
  }
  if (plant.reviewStatus === "source_linked") {
    assert.ok(plant.sourceIds.length > 0 && plant.sourceLinkedFields.length > 0, `Source-linked plant needs scoped evidence: ${plant.name}`);
  } else {
    assert.equal(plant.reviewStatus, "needs_review", `Unknown plant review state: ${plant.name}`);
    assert.equal(plant.sourceLinkedFields.length, 0, `Unreviewed plant must not claim sourced fields: ${plant.name}`);
  }
}

const speciesSpecificPlantProfiles = freshwaterPlantCatalog.filter((plant) => !!plant.careProfile);
assert.ok(speciesSpecificPlantProfiles.length >= 14, "At least fourteen plant species need exact-source care profiles.");
for (const name of ["Anubias nana", "Anubias barteri 'Petite'", "Java fern", "Cryptocoryne parva", "Cryptocoryne wendtii 'Green'", "Bacopa caroliniana", "Sagittaria subulata", "Staurogyne repens", "Eleocharis acicularis", "Alternanthera reineckii 'Mini'", "Rotala rotundifolia", "Hygrophila polysperma", "Hygrophila difformis", "Cryptocoryne undulata 'Broad Leaf'"]) {
  assert.ok(speciesSpecificPlantProfiles.some((plant) => plant.name === name), `Expected species-specific plant care profile: ${name}`);
}
for (const plant of speciesSpecificPlantProfiles) {
  assert.ok(plant.careProfile?.unknownFields.length > 0, `${plant.name} must disclose unresearched care fields.`);
  const factLabels = new Set();
  for (const fact of plant.careProfile?.facts ?? []) {
    assert.ok(fact.label.trim() && fact.value.trim(), `${plant.name} care facts need labels and values.`);
    assert.ok(!factLabels.has(fact.label), `${plant.name} has duplicate care fact label: ${fact.label}`);
    factLabels.add(fact.label);
    assert.ok(fact.sourceIds.length > 0, `${plant.name} ${fact.label} needs a source.`);
    for (const sourceId of fact.sourceIds) assert.ok(plantSourceIds.has(sourceId), `Unknown plant care source ${sourceId} on ${plant.name}.`);
  }
}
const evidenceBackedBeginnerSuggestions = filterPlantCatalog(freshwaterPlantCatalog, { beginnerFriendlyOnly: true });
assert.ok(evidenceBackedBeginnerSuggestions.length > 0, "At least some beginner suggestions should have explicit evidence.");
assert.ok(evidenceBackedBeginnerSuggestions.every((plant) => plant.beginnerFriendly && isPlantFieldSourceLinked(plant, "beginner difficulty")), "Beginner-only suggestions must never include plants whose beginner rating lacks explicit field evidence.");
const sourcedGrowthForms = freshwaterPlantCatalog.filter((plant) => isPlantFieldSourceLinked(plant, "growth form")).length;
const sourcedPlacements = freshwaterPlantCatalog.filter((plant) => isPlantFieldSourceLinked(plant, "placement")).length;
const sourcedLighting = freshwaterPlantCatalog.filter((plant) => isPlantFieldSourceLinked(plant, "lighting")).length;
const sourcedBeginnerDifficulty = freshwaterPlantCatalog.filter((plant) => isPlantFieldSourceLinked(plant, "beginner difficulty")).length;
assert.ok(sourcedGrowthForms > 0, "Explicit growth-form evidence should be counted");
assert.ok(sourcedPlacements > 0, "Explicit placement evidence should be counted");
assert.ok(sourcedLighting > 0, "Explicit light/shade evidence should be counted");
assert.ok(sourcedBeginnerDifficulty > 0, "Explicit beginner-difficulty evidence should be counted");
console.log(`Plant evidence audit: ${freshwaterPlantCatalog.filter((plant) => isPlantFieldSourceLinked(plant, "identity")).length} identities, ${sourcedGrowthForms} growth forms, ${sourcedPlacements} placements, ${sourcedLighting} lighting facts, ${sourcedBeginnerDifficulty} beginner-difficulty facts have explicit field evidence.`);
console.log(`Care-data quality checks passed: ${petFishCatalog.length} fish identities, ${freshwaterPlantCatalog.length} freshwater plant entries (${speciesSpecificPlantProfiles.length} species-specific profiles), ${fishSources.length + plantReferences.length} source records.`);
