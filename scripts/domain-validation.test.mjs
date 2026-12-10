import assert from "node:assert/strict";
import { isValidDateOnly, isValidIsoDateTime, isValidDateOrDateTime } from "../src/domain/dateValidation.ts";
import { validateTankDraft } from "../src/domain/tankValidation.ts";
import { validateWaterTest } from "../src/domain/measurements.ts";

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

console.log("Domain validation tests passed.");
