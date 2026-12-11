import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const directory = await mkdtemp(join(tmpdir(), "tankmate-taxonomy-"));
try {
  const input = join(directory, "input.json");
  const output = join(directory, "review-queue.json");
  const fixture = {
    release: "COL test fixture",
    dataset: "Synthetic test only",
    results: [
      { id: "1", rank: "SPECIES", status: "accepted", scientificName: "Danio rerio", commonName: "Zebra danio", classification: ["Animalia", "Chordata", "Actinopterygii"], license: "CC BY 4.0", datasetName: "Test fish checklist" },
      { id: "2", rank: "SPECIES", status: "accepted", scientificName: "Danio rerio", commonName: "Zebra fish", classification: ["Animalia", "Chordata", "Actinopterygii"], license: "CC BY 4.0", datasetName: "Test fish checklist" },
      { id: "3", rank: "SPECIES", status: "synonym", scientificName: "Brachydanio rerio", classification: ["Animalia", "Chordata", "Actinopterygii"], license: "CC BY 4.0", datasetName: "Test fish checklist" },
      { id: "4", rank: "SPECIES", status: "accepted", scientificName: "Panthera leo", classification: ["Animalia", "Chordata", "Mammalia"], license: "CC0-1.0", datasetName: "Test mammals" },
      { id: "5", rank: "GENUS", status: "accepted", scientificName: "Danio", classification: ["Animalia", "Chordata", "Actinopterygii"], license: "CC BY 4.0", datasetName: "Test fish checklist" },
      { id: "6", rank: "SPECIES", status: "accepted", scientificName: "Poecilia reticulata", commonName: "Guppy", classification: ["Animalia", "Chordata", "Actinopterygii"], license: "CC BY-NC 4.0", datasetName: "Non-commercial fish list" }
    ]
  };
  await writeFile(input, JSON.stringify(fixture));
  const result = spawnSync(process.execPath, ["scripts/build-fish-review-queue.mjs", input, output], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  const queue = JSON.parse(await readFile(output, "utf8"));
  assert.equal(queue.counts.candidateFishSpecies, 2);
  assert.equal(queue.counts.duplicateScientificNamesMerged, 1);
  assert.equal(queue.counts.nonAcceptedTaxaExcluded, 1);
  assert.equal(queue.counts.rejectedOrNonFishRows, 2);
  const danio = queue.species.find((row) => row.scientificName === "Danio rerio");
  assert.ok(danio);
  assert.equal(danio.waterType, "unclassified");
  assert.equal(danio.careProfileStatus, "needs_review");
  assert.equal(danio.reviewStatus, "license_candidate");
  assert.equal(danio.duplicateCandidates.length, 1);
  const guppy = queue.species.find((row) => row.scientificName === "Poecilia reticulata");
  assert.equal(guppy.reviewStatus, "license_review_required");
  assert.equal(guppy.foodGuide, null);
  assert.match(queue.policy, /NOT production catalog entries/);
  console.log("Fish taxonomy review queue tests passed.");
} finally {
  await rm(directory, { recursive: true, force: true });
}
