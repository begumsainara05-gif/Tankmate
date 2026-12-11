import assert from "node:assert/strict";
import { isValidDateOnly, isValidIsoDateTime, isValidDateOrDateTime } from "../src/domain/dateValidation.ts";
import { validateTankDraft } from "../src/domain/tankValidation.ts";
import { validateWaterTest } from "../src/domain/measurements.ts";
import { filterPlantCatalog, freshwaterPlantCatalog } from "../src/domain/plantCatalog.ts";
import { addLocalDays, dateInputValue, formatLocalDate, localDateKey, parseLocalDateOnly } from "../src/domain/dateUtils.ts";

assert.equal(isValidDateOnly("2026-02-28"), true);
assert.equal(isValidDateOnly("2026-02-30"), false);
assert.equal(isValidDateOnly("2024-02-29"), true);
assert.equal(isValidDateOnly("2025-02-29"), false);
assert.equal(isValidDateOnly("2026-13-01"), false);
assert.equal(isValidDateOnly("2026-1-01"), false);
assert.equal(isValidIsoDateTime("2026-12-11T10:00:00.000Z"), true);
assert.equal(isValidIsoDateTime("2026-02-30T10:00:00.000Z"), false);
assert.equal(isValidDateOrDateTime("2026-12-11"), true);

const tank = { name: "Tank", volumeValue: 60, volumeUnit: "L", type: "planted", setupDate: "2026-02-30" };
assert.ok(validateTankDraft(tank).some((issue) => issue.field === "setupDate"));
assert.equal(validateTankDraft({ ...tank, setupDate: "2026-02-28" }).length, 0);

assert.ok(validateWaterTest({ testedAt: "not-a-date", ph: 7 }).some((issue) => issue.field === "testedAt"));
assert.ok(validateWaterTest({ testedAt: "2026-12-11T10:00:00.000Z", ph: 15 }).some((issue) => issue.field === "ph"));
assert.equal(validateWaterTest({ testedAt: "2026-12-11T10:00:00.000Z", ph: 7 }).length, 0);
assert.equal(validateWaterTest({ testedAt: "2026-12-11T10:00:00.000Z", ghDgh: 8, khDkh: 4, chlorineMgL: 0 }).length, 0);
assert.ok(validateWaterTest({ testedAt: "2026-12-11T10:00:00.000Z", chlorineMgL: -0.1 }).some((issue) => issue.field === "chlorineMgL"));


const fixedDate = new Date(2026, 11, 11, 8, 30, 0);
assert.equal(localDateKey(fixedDate), "2026-12-11");
const localMidday = new Date(2026, 11, 11, 12, 0, 0);
assert.equal(dateInputValue(localMidday.toISOString()), "2026-12-11");
assert.equal(dateInputValue("2026-12-11"), "2026-12-11");
assert.equal(formatLocalDate("2026-12-11"), new Date(2026, 11, 11, 12).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }));
assert.equal(parseLocalDateOnly("2026-02-30"), null);
assert.equal(parseLocalDateOnly("2024-02-29")?.getDate(), 29);
assert.equal(dateInputValue(addLocalDays(fixedDate, 1)), "2026-12-12");

assert.ok(freshwaterPlantCatalog.length >= 10);
assert.ok(freshwaterPlantCatalog.every((plant) => plant.name && plant.group && plant.placement && plant.lightLevel));
assert.ok(freshwaterPlantCatalog.some((plant) => plant.beginnerFriendly));
assert.deepEqual(new Set(freshwaterPlantCatalog.map((plant) => plant.group)), new Set(["Rhizome", "Rosette", "Stem", "Moss", "Carpet"]));
assert.ok(freshwaterPlantCatalog.every((plant) => ["Low", "Low–medium", "Medium", "Medium–high"].includes(plant.lightLevel)));
assert.ok(freshwaterPlantCatalog.some((plant) => plant.placement === "Floating"));
assert.ok(filterPlantCatalog(freshwaterPlantCatalog, { placement: "Floating" }).every((plant) => plant.placement === "Floating"));
assert.ok(filterPlantCatalog(freshwaterPlantCatalog, { group: "Rhizome" }).every((plant) => plant.group === "Rhizome"));
assert.ok(filterPlantCatalog(freshwaterPlantCatalog, { beginnerFriendlyOnly: true }).every((plant) => plant.beginnerFriendly));
assert.deepEqual(filterPlantCatalog(freshwaterPlantCatalog, { group: "Carpet", placement: "Floating" }), []);
assert.equal(filterPlantCatalog(freshwaterPlantCatalog, { beginnerFriendlyOnly: true }).length > 0, true);

console.log("Domain validation tests passed.");
