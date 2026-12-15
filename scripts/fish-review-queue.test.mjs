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
  const coverage = spawnSync(process.execPath, ["--experimental-strip-types", "scripts/report-catalog-coverage.mjs"], { encoding: "utf8" });
  assert.equal(coverage.status, 0, coverage.stderr);
  const report = JSON.parse(coverage.stdout);
  assert.ok(report.fish.indexed > 0);
  assert.equal(report.fish.uniqueScientificNames, report.fish.indexed);
  assert.equal(report.fish.uniqueIds, report.fish.indexed);
  assert.deepEqual(report.fish.duplicateScientificNames, []);
  assert.deepEqual(report.fish.duplicateIds, []);
  assert.equal(report.fish.unresolvedSourceReferences.length, 0);
  assert.equal(report.releaseReadiness.fishNamesUnique, true);
  assert.equal(report.releaseReadiness.fishIdsUnique, true);
  assert.ok(report.fish.remainingToTarget >= 0);
  assert.ok(report.plants.freshwaterEntries >= 20);
  assert.ok(report.plants.sourceLinkedEntries > 0);
  assert.equal(report.plants.reviewStatuses.source_linked + report.plants.reviewStatuses.needs_review, report.plants.freshwaterEntries);
  assert.deepEqual(report.plants.duplicateNames, []);
  assert.equal(report.plants.unresolvedSourceReferences.length, 0);
  assert.equal(report.releaseReadiness.plantNamesUnique, true);
  assert.equal(report.releaseReadiness.plantSourceReferencesResolved, true);
  assert.equal(report.fish.sourceReuseStatus.confirmed, 0);
  assert.ok(report.fish.sourceReuseStatus.review_required > 0);
  assert.equal(report.plants.sourceReuseStatus.confirmed, 0);
  assert.ok(report.plants.sourceReuseStatus.review_required > 0);
  assert.equal(report.fish.sourceReuseStatus.confirmed + report.fish.sourceReuseStatus.review_required, report.fish.sourceRecords);
  assert.equal(report.plants.sourceReuseStatus.confirmed + report.plants.sourceReuseStatus.review_required, report.plants.sourceReferences);
  assert.equal(report.plants.sourceReferences, 5);
  assert.equal(report.releaseReadiness.allFishSourceRightsConfirmed, false);
  assert.equal(report.releaseReadiness.allPlantSourceRightsConfirmed, false);
  assert.ok(report.plants.fieldEvidenceCoverage.lighting > 0);
  assert.ok(report.plants.fieldEvidenceCoverage.placement > 0);
  console.log("Fish taxonomy review queue and catalog coverage tests passed.");
} finally {
  await rm(directory, { recursive: true, force: true });
}
