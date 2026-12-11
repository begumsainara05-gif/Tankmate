import { readFile, writeFile } from "node:fs/promises";
import { basename, resolve } from "node:path";

const args = process.argv.slice(2);
const inputArg = args.find((arg) => !arg.startsWith("--"));
const outputArg = args.find((arg) => arg.startsWith("--output="))?.slice("--output=".length);
if (!inputArg || !outputArg) {
  console.error("Usage: node scripts/normalize-fish-care-csv.mjs <input.csv> --output=<review-queue.json>");
  process.exit(2);
}

const requiredHeaders = [
  "id","common_name","scientific_name","family","water_type","origin","habitat",
  "adult_size_cm","min_tank_liters","temp_min_c","temp_max_c","ph_min","ph_max",
  "gh_min_dgh","gh_max_dgh","diet_type","foods","feeds_per_day","temperament",
  "care_level","lifespan_years","schooling_min","tank_level","flow","breeding_difficulty","notes"
];

function parseCsv(text) {
  const rows = [];
  let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (quoted) {
      if (char === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (char === '"') quoted = false;
      else field += char;
    } else if (char === '"' && field.length === 0) quoted = true;
    else if (char === ",") { row.push(field); field = ""; }
    else if (char === "\n") { row.push(field.replace(/\r$/, "")); rows.push(row); row = []; field = ""; }
    else field += char;
  }
  if (quoted) throw new Error("CSV ends inside a quoted field.");
  if (field.length || row.length) { row.push(field.replace(/\r$/, "")); rows.push(row); }
  return rows.filter((cells) => cells.some((cell) => cell.trim() !== ""));
}

const csv = await readFile(resolve(inputArg), "utf8");
const rows = parseCsv(csv.replace(/^\uFEFF/, ""));
if (rows.length < 2) throw new Error("CSV must contain a header and at least one fish record.");
const headers = rows[0].map((header) => header.trim());
const missing = requiredHeaders.filter((header) => !headers.includes(header));
if (missing.length) throw new Error("Missing required CSV columns: " + missing.join(", "));
const index = new Map(headers.map((header, i) => [header, i]));
const text = (cells, key) => (cells[index.get(key)] ?? "").trim();
const numeric = (cells, key) => {
  const raw = text(cells, key);
  if (!raw) return null;
  const value = Number(raw);
  return Number.isFinite(value) ? value : Number.NaN;
};
const slug = (value) => value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const species = [];
const errors = [];
const warnings = [];
const seenIds = new Set();
const seenNames = new Set();
for (let line = 2; line <= rows.length; line++) {
  const cells = rows[line - 1];
  if (cells.length !== headers.length) {
    errors.push({ line, message: "Column count mismatch", expected: headers.length, actual: cells.length });
    continue;
  }
  const scientificName = text(cells, "scientific_name");
  const commonName = text(cells, "common_name");
  const sourceId = text(cells, "id");
  const key = scientificName.toLocaleLowerCase();
  const recordWarnings = [];
  if (!commonName) recordWarnings.push("missing_common_name");
  if (!/^[A-Z][a-z-]+\s+[a-z][a-z-]+(?:\s+[a-z][a-z-]+)?$/.test(scientificName)) recordWarnings.push("scientific_name_not_species_binomial_or_trinomial");
  if (seenNames.has(key)) recordWarnings.push("duplicate_scientific_name");
  seenNames.add(key);
  const id = slug(scientificName || commonName || ("record-" + line));
  if (seenIds.has(id)) recordWarnings.push("duplicate_generated_slug");
  seenIds.add(id);

  const values = {};
  for (const key of requiredHeaders) {
    if (["id","common_name","scientific_name","family","water_type","origin","habitat","diet_type","foods","temperament","care_level","tank_level","flow","breeding_difficulty","notes"].includes(key)) {
      values[key] = text(cells, key) || null;
    } else {
      const value = numeric(cells, key);
      values[key] = Number.isNaN(value) ? null : value;
      if (Number.isNaN(value)) recordWarnings.push("invalid_numeric:" + key);
    }
  }
  if (!["Freshwater","Brackish","Marine","Variable"].includes(values.water_type)) recordWarnings.push("unrecognized_water_type");
  for (const [minKey, maxKey] of [["temp_min_c","temp_max_c"],["ph_min","ph_max"],["gh_min_dgh","gh_max_dgh"]]) {
    const min = values[minKey], max = values[maxKey];
    if (min !== null && max !== null && min > max) recordWarnings.push("reversed_range:" + minKey + "/" + maxKey);
  }
  if (values.ph_min !== null && (values.ph_min < 0 || values.ph_min > 14)) recordWarnings.push("ph_min_out_of_range");
  if (values.ph_max !== null && (values.ph_max < 0 || values.ph_max > 14)) recordWarnings.push("ph_max_out_of_range");
  if (values.min_tank_liters !== null && values.min_tank_liters <= 0) recordWarnings.push("invalid_minimum_tank_volume");
  if (values.schooling_min !== null && values.schooling_min < 1) recordWarnings.push("invalid_schooling_minimum");
  if (values.feeds_per_day !== null && values.feeds_per_day < 1) recordWarnings.push("feeding_frequency_requires_review");
  if (recordWarnings.length) warnings.push({ line, id: sourceId || null, scientificName, warnings: recordWarnings });

  species.push({
    id,
    sourceRecordId: sourceId || null,
    commonName,
    scientificName,
    family: values.family,
    waterType: values.water_type?.toLowerCase() ?? "unclassified",
    submittedValues: values,
    provenance: {
      sourceType: "user_supplied_dataset",
      sourceRecordId: sourceId || null,
      sourceUrl: null,
      authorOrPublisher: "Not supplied",
      license: "not_supplied",
      commercialReuseStatus: "permission_unverified",
      fieldLevelCitations: "not_supplied"
    },
    reviewStatus: "needs_review",
    careProfileStatus: "needs_review",
    allowedForTankRecommendations: false,
    reviewWarnings: recordWarnings
  });
}
const duplicateCount = warnings.filter((item) => item.warnings.includes("duplicate_scientific_name")).length;
const output = {
  schemaVersion: 1,
  generatedAt: new Date().toISOString(),
  inputFile: basename(inputArg),
  policy: "Review queue only. User-supplied values are preserved but are not verified care advice, are not commercially cleared, and must not drive stocking or compatibility recommendations.",
  counts: {
    inputRows: rows.length - 1,
    importedRows: species.length,
    rejectedRows: errors.length,
    rowsWithWarnings: warnings.length,
    duplicateScientificNames: duplicateCount,
    productionEligibleRows: 0
  },
  errors,
  warnings,
  species
};
await writeFile(resolve(outputArg), JSON.stringify(output, null, 2) + "\n");
console.log(JSON.stringify(output.counts, null, 2));
if (errors.length) process.exitCode = 1;
