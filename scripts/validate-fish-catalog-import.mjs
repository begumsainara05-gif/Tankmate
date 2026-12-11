import { readFile } from "node:fs/promises";

const inputPath = process.argv[2];
const releaseReady = process.argv.includes("--release-ready");
const target = 1000;
const allowedLicenses = new Set(["CC0-1.0", "CC-BY-4.0"]);
const fail = (message) => { console.error("Fish catalog import rejected: " + message); process.exitCode = 1; };

if (!inputPath) {
  console.error("Usage: npm run validate:fish-import -- <path-to-import.json> [--release-ready]");
  console.error("Use --release-ready to require 1,000 unique accepted species and sourced food guidance for every species.");
  process.exit(2);
}

let document;
try {
  document = JSON.parse(await readFile(inputPath, "utf8"));
} catch (error) {
  fail("Could not read valid JSON from " + inputPath + ".");
  process.exit(1);
}

const sources = Array.isArray(document?.sources) ? document.sources : [];
const species = Array.isArray(document?.species) ? document.species : [];
if (!sources.length || !species.length) fail("The document must contain non-empty sources and species arrays.");

const sourceById = new Map();
for (const source of sources) {
  if (!source || typeof source.id !== "string" || !source.id.trim() ||
      typeof source.publisher !== "string" || !source.publisher.trim() ||
      typeof source.title !== "string" || !source.title.trim() ||
      typeof source.url !== "string" || !source.url.startsWith("https://") ||
      !allowedLicenses.has(source.license) ||
      typeof source.scope !== "string" || !source.scope.trim()) {
    fail("Every source needs an ID, publisher, title, HTTPS URL, scope and a reuse-permitting CC0-1.0 or CC-BY-4.0 license.");
    continue;
  }
  if (sourceById.has(source.id)) fail("Duplicate source ID: " + source.id);
  sourceById.set(source.id, source);
}

const ids = new Set();
const scientificNames = new Set();
let foodGuides = 0;
let invalid = 0;
for (const fish of species) {
  const requiredText = ["id", "commonName", "scientificName", "group", "taxonomySourceId"];
  if (!fish || requiredText.some((key) => typeof fish[key] !== "string" || !fish[key].trim())) {
    fail("A species row is missing a required identity or taxonomy field.");
    invalid++;
    continue;
  }
  const id = fish.id.toLowerCase();
  const scientific = fish.scientificName.trim().toLowerCase();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) fail("Invalid canonical slug: " + fish.id);
  if (ids.has(id)) fail("Duplicate species ID: " + fish.id);
  if (scientificNames.has(scientific)) fail("Duplicate scientific name or unmerged synonym: " + fish.scientificName);
  ids.add(id);
  scientificNames.add(scientific);

  if (!Array.isArray(fish.aliases) || fish.aliases.some((alias) => typeof alias !== "string" || !alias.trim())) {
    fail("Aliases must be an array of non-empty strings: " + fish.scientificName);
  }
  if (!["freshwater", "brackish", "marine", "variable"].includes(fish.waterType)) {
    fail("Invalid water type for " + fish.scientificName);
  }
  if (fish.taxonomyStatus !== "accepted") {
    fail("Only accepted scientific names can be imported: " + fish.scientificName);
  }
  if (!sourceById.has(fish.taxonomySourceId)) {
    fail("Missing taxonomy source " + fish.taxonomySourceId + " for " + fish.scientificName);
  }

  if (fish.foodOptions) {
    const foods = fish.foodOptions;
    const lists = ["prepared", "frozen", "live", "plantFoods", "notes"];
    if (lists.some((key) => foods[key] !== undefined &&
        (!Array.isArray(foods[key]) || foods[key].some((item) => typeof item !== "string" || !item.trim())))) {
      fail("Food options must use arrays of clear, non-empty food names/notes: " + fish.scientificName);
    }
    if (!Array.isArray(foods.sourceIds) || foods.sourceIds.length === 0 ||
        foods.sourceIds.some((id) => !sourceById.has(id) || !/food|diet|feeding/i.test(sourceById.get(id).scope))) {
      fail("Every food guide needs at least one source whose declared scope explicitly covers food, diet or feeding: " + fish.scientificName);
    } else {
      foodGuides++;
    }
  } else if (releaseReady) {
    fail("Release-ready imports require sourced market-food guidance for " + fish.scientificName);
  }
}
if (species.length < target && releaseReady) fail("Release-ready catalog needs at least " + target + " unique species; found " + species.length + ".");
if (invalid) fail(invalid + " species rows have invalid identity data.");

console.log(JSON.stringify({
  speciesRows: species.length,
  uniqueScientificNames: scientificNames.size,
  foodGuides,
  target,
  releaseReadyChecks: releaseReady,
  status: process.exitCode ? "rejected" : "passed"
}, null, 2));
