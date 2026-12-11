import assert from "node:assert/strict";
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

console.log("GBIF fish taxonomy fetcher tests passed.");