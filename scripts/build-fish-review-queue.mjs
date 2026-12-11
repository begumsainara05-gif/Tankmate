import { readFile, writeFile } from "node:fs/promises";
import { basename, resolve } from "node:path";

const [inputArg, outputArg] = process.argv.slice(2);
if (!inputArg || !outputArg) {
  console.error("Usage: node scripts/build-fish-review-queue.mjs <normalized-col-fish.json> <review-queue.json>");
  process.exit(2);
}
const inputPath = resolve(inputArg);
const outputPath = resolve(outputArg);
const raw = JSON.parse(await readFile(inputPath, "utf8"));
const rows = Array.isArray(raw) ? raw : Array.isArray(raw.results) ? raw.results : Array.isArray(raw.species) ? raw.species : [];
if (!rows.length) throw new Error("Input must be a non-empty array, or contain results/species.");

const clean = (value) => typeof value === "string" ? value.trim() : "";
const lineageNames = (row) => {
  const lineage = Array.isArray(row.classification) ? row.classification : [];
  return lineage.map((item) => clean(typeof item === "string" ? item : item.name ?? item.scientificName)).filter(Boolean);
};
const fishClasses = new Set(["Actinopterygii", "Chondrichthyes", "Myxini", "Petromyzonti", "Cephalaspidomorphi", "Holocephali", "Elasmobranchii"]);
const isFish = (row) => {
  const lineage = lineageNames(row);
  const rank = clean(row.rank ?? row.taxonRank).toUpperCase();
  return rank === "SPECIES" && (lineage.some((name) => fishClasses.has(name)) || fishClasses.has(clean(row.class ?? row.className)));
};
const canonical = (row) => clean(row.scientificName ?? row.name ?? row.canonicalName);
const idFor = (name) => name.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const licenseFor = (row) => clean(row.license ?? row.licenseName ?? row.rights);
const sourceFor = (row) => clean(row.source ?? row.datasetName ?? row.datasetTitle ?? row.datasetKey);
const seen = new Map();
const queue = [];
let rejected = 0;
let nonAccepted = 0;
for (const row of rows) {
  if (!isFish(row)) { rejected++; continue; }
  const status = clean(row.status ?? row.taxonomicStatus).toLowerCase();
  if (status !== "accepted" && status !== "valid") { nonAccepted++; continue; }
  const scientificName = canonical(row);
  if (!scientificName || !/^[A-Z][a-z-]+\s+[a-z][a-z-]+/.test(scientificName)) { rejected++; continue; }
  const key = scientificName.toLowerCase();
  if (seen.has(key)) { seen.get(key).duplicateCandidates.push(row.key ?? row.id ?? null); continue; }
  const recordLicense = licenseFor(row);
  const normalizedLicense = recordLicense.toLowerCase().replace(/\s+/g, "-");
  const licenseCandidate = ["cc0","cc0-1.0","cc-by-4.0","cc-by"].includes(normalizedLicense);
  const sourceName = sourceFor(row);
  const entry = {
    id: idFor(scientificName),
    commonName: clean(row.vernacularName ?? row.commonName) || scientificName,
    scientificName,
    aliases: Array.isArray(row.synonyms) ? row.synonyms.map((item) => clean(typeof item === "string" ? item : item.name)).filter(Boolean) : [],
    rank: "SPECIES",
    taxonomicStatus: "accepted",
    taxonomyAuthority: clean(row.authority ?? row.publishedIn ?? row.datasetTitle) || "Source record authority not supplied",
    taxonomyRecordId: clean(row.id ?? row.key ?? row.taxonID) || null,
    sourceDataset: sourceName || "Unspecified source dataset",
    sourceDatasetKey: row.datasetKey ?? null,
    sourceUrl: clean(row.url ?? row.sourceUrl) || null,
    recordLicense: recordLicense || "not supplied",
    reviewStatus: licenseCandidate ? "license_candidate" : "license_review_required",
    waterType: "unclassified",
    appGroup: "unclassified",
    careProfileStatus: "needs_review",
    foodGuide: null,
    reviewerNotes: [
      "Confirm accepted name and synonym handling against the named authority.",
      "Verify source-dataset license and record-level terms for commercial redistribution.",
      "Classify freshwater/brackish/marine/variable from an authoritative ecological source.",
      "Assign Tankmate group and add care facts only with sources whose scope supports each fact."
    ],
    duplicateCandidates: []
  };
  seen.set(key, entry);
  queue.push(entry);
}
queue.sort((a,b) => a.scientificName.localeCompare(b.scientificName));
const output = {
  schemaVersion: 1,
  generatedAt: new Date().toISOString(),
  inputFile: basename(inputPath),
  sourceRelease: raw.release ?? raw.version ?? "not supplied",
  sourceDataset: raw.dataset ?? raw.datasetName ?? "not supplied",
  policy: "Review queue only. These rows are NOT production catalog entries and must not be used for tank recommendations.",
  counts: {
    inputRows: rows.length,
    candidateFishSpecies: queue.length,
    rejectedOrNonFishRows: rejected,
    nonAcceptedTaxaExcluded: nonAccepted,
    duplicateScientificNamesMerged: queue.reduce((sum,row)=>sum+row.duplicateCandidates.length,0),
    licenseCandidate: queue.filter(row=>row.reviewStatus==="license_candidate").length,
    licenseReviewRequired: queue.filter(row=>row.reviewStatus==="license_review_required").length
  },
  species: queue
};
await writeFile(outputPath, JSON.stringify(output, null, 2) + "\n");
console.log(JSON.stringify(output.counts, null, 2));
