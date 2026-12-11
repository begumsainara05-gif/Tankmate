import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

export const GBIF_BACKBONE_KEY = "d7dddbf4-2cf0-4f39-9b2a-bb099caae36c";
export const GBIF_BACKBONE_URL = "https://www.gbif.org/dataset/d7dddbf4-2cf0-4f39-9b2a-bb099caae36c";
export const GBIF_API = "https://api.gbif.org/v1";
export const FISH_CLASSES = ["Actinopterygii", "Chondrichthyes", "Myxini", "Petromyzonti"];

const sleep = (ms) => new Promise((resolvePromise) => setTimeout(resolvePromise, ms));

export function normalizeGbifTaxon(row, className) {
  const key = row?.key;
  const scientificName = String(row?.canonicalName ?? row?.scientificName ?? "").trim();
  const rank = String(row?.rank ?? "").toUpperCase();
  const status = String(row?.taxonomicStatus ?? row?.status ?? "").toUpperCase();
  if (!key || !scientificName || rank !== "SPECIES" || status !== "ACCEPTED") return null;
  const classification = [row.kingdom, row.phylum, row.class, row.order, row.family, row.genus]
    .filter((value) => typeof value === "string" && value.trim());
  if (!classification.includes(className)) classification.push(className);
  return {
    id: String(key),
    key: String(key),
    rank: "SPECIES",
    status: "accepted",
    scientificName,
    class: className,
    classification,
    datasetKey: GBIF_BACKBONE_KEY,
    datasetName: "GBIF Backbone Taxonomy",
    source: "GBIF Backbone Taxonomy",
    sourceUrl: `https://www.gbif.org/species/${encodeURIComponent(String(key))}`,
    url: `https://www.gbif.org/species/${encodeURIComponent(String(key))}`,
    license: "CC BY 4.0",
    authority: String(row.authorship ?? "").trim()
  };
}

async function requestJson(url, fetchImpl, wait) {
  let lastError;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const response = await fetchImpl(url, {
        headers: { Accept: "application/json", "User-Agent": "Tankmate-taxonomy-review-import/1.0" }
      });
      if (response.ok) return await response.json();
      const error = new Error(`GBIF request failed (${response.status}) for ${url}`);
      if (response.status !== 429 && response.status < 500) throw error;
      lastError = error;
    } catch (error) {
      lastError = error;
      if (/request failed \(4\d\d\)/.test(String(error?.message))) throw error;
    }
    if (attempt < 3) await wait(500 * (2 ** attempt));
  }
  throw lastError ?? new Error("GBIF request failed after retries.");
}

export async function fetchFishTaxonomy({
  fetchImpl = fetch,
  maxPerClass = 100000,
  pageSize = 1000,
  pauseMs = 200,
  wait = sleep
} = {}) {
  if (!Number.isInteger(maxPerClass) || maxPerClass < 1 || maxPerClass > 100000) {
    throw new Error("maxPerClass must be an integer from 1 to 100000.");
  }
  if (!Number.isInteger(pageSize) || pageSize < 1 || pageSize > 1000) {
    throw new Error("pageSize must be an integer from 1 to 1000.");
  }
  const results = [];
  const seen = new Set();
  const classCounts = {};
  for (const className of FISH_CLASSES) {
    const matchUrl = new URL(`${GBIF_API}/species/match`);
    matchUrl.searchParams.set("name", className);
    matchUrl.searchParams.set("rank", "CLASS");
    matchUrl.searchParams.set("checklistKey", GBIF_BACKBONE_KEY);
    const match = await requestJson(matchUrl, fetchImpl, wait);
    const classKey = match?.usageKey ?? match?.key;
    if (!classKey || String(match?.rank ?? "").toUpperCase() !== "CLASS") {
      throw new Error(`Could not resolve GBIF fish class ${className} in the selected checklist.`);
    }
    let offset = 0;
    let classCount = 0;
    while (offset < maxPerClass && offset < 100000) {
      const url = new URL(`${GBIF_API}/species/search`);
      url.searchParams.set("rank", "SPECIES");
      url.searchParams.set("status", "ACCEPTED");
      url.searchParams.set("higherTaxonKey", String(classKey));
      url.searchParams.set("checklistKey", GBIF_BACKBONE_KEY);
      url.searchParams.set("limit", String(Math.min(pageSize, maxPerClass - offset)));
      url.searchParams.set("offset", String(offset));
      const page = await requestJson(url, fetchImpl, wait);
      const rows = Array.isArray(page?.results) ? page.results : [];
      if (!rows.length) break;
      for (const row of rows) {
        if (row.isExtinct === true) continue;
        const normalized = normalizeGbifTaxon(row, className);
        if (!normalized) continue;
        const identity = normalized.scientificName.toLocaleLowerCase();
        if (seen.has(identity)) continue;
        seen.add(identity);
        results.push(normalized);
        classCount++;
      }
      offset += rows.length;
      if (page.endOfRecords === true || offset >= Number(page.count ?? 0)) break;
      if (pauseMs > 0) await wait(pauseMs);
    }
    classCounts[className] = classCount;
  }
  return {
    release: "GBIF Backbone Taxonomy (legacy checklist; not updated since 2023)",
    dataset: "GBIF Backbone Taxonomy",
    datasetKey: GBIF_BACKBONE_KEY,
    datasetUrl: GBIF_BACKBONE_URL,
    datasetLicense: "CC BY 4.0",
    citation: "GBIF Secretariat (2023). GBIF Backbone Taxonomy. Checklist dataset. DOI: 10.15468/39omei.",
    retrievedAt: new Date().toISOString(),
    policy: "Taxonomy review candidates only. This export contains no aquarium-care advice and is NOT a production stocking catalogue.",
    classCounts,
    count: results.length,
    results
  };
}

async function main() {
  const args = process.argv.slice(2);
  const maxArg = args.find((arg) => arg.startsWith("--max-per-class="));
  const outputArg = args.find((arg) => arg.startsWith("--output="));
  const maxPerClass = maxArg ? Number(maxArg.split("=")[1]) : 100000;
  const outputPath = resolve(outputArg ? outputArg.slice("--output=".length) : "data/imports/gbif-fish-taxonomy-review.json");
  const document = await fetchFishTaxonomy({ maxPerClass });
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, JSON.stringify(document, null, 2) + "\n");
  console.log(JSON.stringify({ outputPath, count: document.count, classCounts: document.classCounts, nextStep: "Run npm run build:fish-review-queue -- <input> <output> and review all candidates before any production import." }, null, 2));
}

if (process.argv[1] && import.meta.url === new URL(`file://${resolve(process.argv[1])}`).href) {
  main().catch((error) => { console.error(error); process.exitCode = 1; });
}