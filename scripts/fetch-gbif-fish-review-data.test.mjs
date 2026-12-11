import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { fetchFishTaxonomy, normalizeGbifTaxon, FISH_CLASSES, GBIF_BACKBONE_KEY } from "./fetch-gbif-fish-review-data.mjs";

const normalized = normalizeGbifTaxon({
  key: 123, canonicalName: "Danio rerio", scientificName: "Danio rerio (Hamilton, 1822)",
  rank: "SPECIES", taxonomicStatus: "ACCEPTED", authorship: "(Hamilton, 1822)",
  kingdom: "Animalia", phylum: "Chordata", class: "Actinopterygii", order: "Cypriniformes", family: "Danionidae", genus: "Danio"
}, "Actinopterygii");
assert.equal(normalized.scientificName, "Danio rerio");
assert.equal(normalized.status, "accepted");
assert.equal(normalized.datasetKey, GBIF_BACKBONE_KEY);
assert.equal(normalized.license, "CC BY 4.0");
assert.ok(normalized.classification.includes("Actinopterygii"));
assert.equal(normalizeGbifTaxon({ key: 2, canonicalName: "Danio", rank: "GENUS", taxonomicStatus: "ACCEPTED" }, "Actinopterygii"), null);
assert.equal(normalizeGbifTaxon({ key: 3, canonicalName: "Danio rerio", rank: "SPECIES", taxonomicStatus: "SYNONYM" }, "Actinopterygii"), null);

const calls = [];
const fakeFetch = async (input) => {
  const url = new URL(String(input));
  calls.push(url);
  if (url.pathname.endsWith("/species/match")) {
    const name = url.searchParams.get("name");
    return { ok: true, json: async () => ({ usageKey: FISH_CLASSES.indexOf(name) + 100, rank: "CLASS" }) };
  }
  const classKey = Number(url.searchParams.get("higherTaxonKey"));
  const className = FISH_CLASSES[classKey - 100];
  const rows = classKey === 100 ? [{ key: 1001, canonicalName: "Danio rerio", rank: "SPECIES", taxonomicStatus: "ACCEPTED", class: className, isExtinct: false }] : [];
  return { ok: true, json: async () => ({ count: rows.length, endOfRecords: true, results: rows }) };
};
const result = await fetchFishTaxonomy({ fetchImpl: fakeFetch, maxPerClass: 10, pageSize: 10, pauseMs: 0 });
assert.equal(result.count, 1);
assert.equal(result.classCounts.Actinopterygii, 1);
assert.equal(result.datasetLicense, "CC BY 4.0");
assert.equal(result.results[0].scientificName, "Danio rerio");
assert.ok(calls.some((url) => url.pathname.endsWith("/species/search") && url.searchParams.get("status") === "ACCEPTED"));
assert.equal(FISH_CLASSES.length, 4);
assert.equal(result.results[0].foodOptions, undefined);
assert.equal(result.results[0].waterType, undefined);

const directory = await mkdtemp(join(tmpdir(), "tankmate-gbif-queue-"));
try {
  const input = join(directory, "gbif.json");
  const output = join(directory, "review-queue.json");
  await writeFile(input, JSON.stringify(result));
  const built = spawnSync(process.execPath, ["scripts/build-fish-review-queue.mjs", input, output], { encoding: "utf8" });
  assert.equal(built.status, 0, built.stderr);
  const queue = JSON.parse(await readFile(output, "utf8"));
  assert.equal(queue.counts.candidateFishSpecies, 1);
  const candidate = queue.species[0];
  assert.equal(candidate.scientificName, "Danio rerio");
  assert.equal(candidate.reviewStatus, "license_candidate");
  assert.equal(candidate.waterType, "unclassified");
  assert.equal(candidate.careProfileStatus, "needs_review");
  assert.equal(candidate.foodGuide, null);
  assert.match(queue.policy, /NOT production catalog entries/);
} finally {
  await rm(directory, { recursive: true, force: true });
}

console.log("GBIF fish taxonomy fetcher and review-queue integration tests passed.");