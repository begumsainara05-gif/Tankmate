import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const dir = await mkdtemp(join(tmpdir(), "tankmate-csv-import-"));
try {
  const input = join(dir, "fish.csv");
  const output = join(dir, "review.json");
  const headers = "id,common_name,scientific_name,family,water_type,origin,habitat,adult_size_cm,min_tank_liters,temp_min_c,temp_max_c,ph_min,ph_max,gh_min_dgh,gh_max_dgh,diet_type,foods,feeds_per_day,temperament,care_level,lifespan_years,schooling_min,tank_level,flow,breeding_difficulty,notes";
  const rows = [
    '1,Neon Tetra,Paracheirodon innesi,Characidae,Freshwater,"Amazon basin, Peru",Blackwater streams,3,40,20,26,6,7,1,8,Omnivore,"Micro-pellets, flakes, frozen bloodworm",2,Peaceful,Easy,5,6,Middle,Low,Moderate,"Keep in groups of 6+"',
    '2,Mudskipper,Periophthalmus sp.,Gobiidae,Brackish,Indo-Pacific,Mudflats,10,80,24,28,7,8.5,10,25,Carnivore,"Insects, frozen food",2,Semi-aggressive,Advanced,5,1,Surface,Low,Difficult,"Needs land area"'
  ];
  await writeFile(input, headers + "\n" + rows.join("\n") + "\n");
  const result = spawnSync(process.execPath, ["scripts/normalize-fish-care-csv.mjs", input, "--output=" + output], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  const document = JSON.parse(await readFile(output, "utf8"));
  assert.equal(document.counts.importedRows, 2);
  assert.equal(document.counts.productionEligibleRows, 0);
  assert.equal(document.species[0].submittedValues.foods, "Micro-pellets, flakes, frozen bloodworm");
  assert.equal(document.species[0].submittedValues.temp_min_c, 20);
  assert.equal(document.species[0].provenance.commercialReuseStatus, "permission_unverified");
  assert.equal(document.species[0].allowedForTankRecommendations, false);
  assert.equal(document.species[1].scientificName, "Periophthalmus sp.");
  assert.ok(document.species.every((fish) => fish.reviewStatus === "needs_review"));
  console.log("Fish CSV import tests passed: quoted commas, numeric parsing, source preservation and review-only safety gates.");
} finally {
  await rm(dir, { recursive: true, force: true });
}
