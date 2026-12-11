import assert from "node:assert/strict";
import { freshwaterPlantCareGuidance } from "../src/domain/plantCareGuidance.ts";
import { plantReferences } from "../src/domain/plantSources.ts";

const sourceById = new Map(plantReferences.map((source) => [source.id, source]));
const facts = Object.entries(freshwaterPlantCareGuidance).flatMap(([section, values]) =>
  Object.entries(values).map(([key, fact]) => ({ section, key, fact }))
);
assert.ok(facts.length >= 10, "Plant care reference layer should cover the main care domains.");
for (const { section, key, fact } of facts) {
  assert.equal(fact.scope, "general_freshwater_guidance", `${section}.${key} must remain general guidance`);
  assert.ok(fact.limitation.trim().length > 20, `${section}.${key} must disclose its limits`);
  assert.ok(fact.sourceIds.length > 0, `${section}.${key} needs field-level sources`);
  for (const sourceId of fact.sourceIds) {
    assert.ok(sourceById.has(sourceId), `${section}.${key} references unknown source ${sourceId}`);
  }
}
const aqueon = sourceById.get("aqueon-aquatic-plant-basics");
assert.ok(aqueon, "General plant care source must exist.");
assert.equal(aqueon.commercialReuseStatus, "review_required", "A citation is not commercial reuse permission.");
assert.ok(freshwaterPlantCareGuidance.water.ghPpm, "GH must retain the source's ppm unit.");
assert.equal(freshwaterPlantCareGuidance.water.ghPpm.value.min, 50);
assert.ok(!("ghDgh" in freshwaterPlantCareGuidance.water), "Do not silently convert ppm to dGH.");
assert.ok(freshwaterPlantCareGuidance.carbon.supplementalCo2.limitation.toLowerCase().includes("livestock"));
console.log(`Plant care guidance checks passed: ${facts.length} sourced, scoped facts; reuse rights remain explicit.`);
