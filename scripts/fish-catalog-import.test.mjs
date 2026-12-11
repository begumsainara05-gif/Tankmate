import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const directory = await mkdtemp(join(tmpdir(), "tankmate-fish-import-"));
const input = join(directory, "import.json");
const run = async (document, args = []) => {
  await writeFile(input, JSON.stringify(document));
  return spawnSync(process.execPath, ["scripts/validate-fish-catalog-import.mjs", input, ...args], { encoding: "utf8" });
};
const base = () => ({
  sources: [
    { id: "taxonomy", publisher: "Test Authority", title: "Accepted fish checklist", url: "https://example.org/taxonomy", license: "CC-BY-4.0", scope: "taxonomy and accepted scientific names" },
    { id: "feeding", publisher: "Test Aquarium Group", title: "Fish feeding guide", url: "https://example.org/feeding", license: "CC-BY-4.0", scope: "food, diet and feeding guidance" }
  ],
  species: [{
    id: "danio-rerio", commonName: "Zebra danio", scientificName: "Danio rerio",
    group: "Danios", taxonomySourceId: "taxonomy", aliases: ["Zebra fish"],
    waterType: "freshwater", taxonomyStatus: "accepted",
    foodOptions: { prepared: ["quality micro-pellets"], frozen: ["small frozen foods"], live: [], notes: ["Offer varied, appropriately sized foods"], sourceIds: ["feeding"] }
  }]
});

try {
  let result = await run(base());
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /"status": "passed"/);

  const invalidCases = [
    ["duplicate source IDs", (doc) => doc.sources.push({ ...doc.sources[0] })],
    ["non-HTTPS source", (doc) => { doc.sources[0].url = "http://example.org/taxonomy"; }],
    ["malformed HTTPS URL", (doc) => { doc.sources[0].url = "https://"; }],
    ["taxonomy source with unrelated scope", (doc) => { doc.sources[0].scope = "aquarium decoration photography"; }],
    ["unlicensed source", (doc) => { doc.sources[0].license = "CC-BY-NC-4.0"; }],
    ["unknown taxonomy source", (doc) => { doc.species[0].taxonomySourceId = "missing"; }],
    ["non-accepted taxon", (doc) => { doc.species[0].taxonomyStatus = "synonym"; }],
    ["food source with wrong scope", (doc) => { doc.sources[1].scope = "taxonomy only"; }],
    ["empty food evidence", (doc) => { doc.species[0].foodOptions.sourceIds = []; }],
    ["food guide with no actual food items", (doc) => { doc.species[0].foodOptions.prepared = []; doc.species[0].foodOptions.frozen = []; }],
    ["duplicate scientific name", (doc) => { doc.species.push({ ...doc.species[0], id: "danio-rerio-duplicate" }); }]
  ];
  for (const [label, mutate] of invalidCases) {
    const document = base();
    mutate(document);
    result = await run(document);
    assert.notEqual(result.status, 0, `Import validator accepted invalid case: ${label}`);
    assert.match(result.stderr, /Fish catalog import rejected/);
  }

  const noFood = base();
  delete noFood.species[0].foodOptions;
  result = await run(noFood, ["--release-ready"]);
  assert.notEqual(result.status, 0, "Release-ready validation must reject missing sourced food guidance");
  assert.match(result.stderr, /food guidance/);

  const belowTarget = base();
  result = await run(belowTarget, ["--release-ready"]);
  assert.notEqual(result.status, 0, "Release-ready validation must enforce the 1,000-species target");
  assert.match(result.stderr, /1,000 unique species/);

  console.log("Fish import policy tests passed: source licensing, taxonomy, duplicate identity, scoped feeding evidence and release gates.");
} finally {
  await rm(directory, { recursive: true, force: true });
}
