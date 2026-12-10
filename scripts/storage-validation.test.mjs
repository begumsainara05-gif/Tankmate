import assert from "node:assert/strict";
import { parseVersionedCollection, writeVersionedCollection } from "../src/data/versionedCollection.ts";
import {
  isValidTankRecord, isValidWaterTestRecord,
  isValidMaintenanceTaskRecord, isValidInventoryRecord
} from "../src/domain/backupValidation.ts";

const tank = {
  id: "tank-1", name: "Living room", volumeValue: 60, volumeUnit: "L",
  type: "planted", setupDate: "2026-01-01", createdAt: "2026-01-01T10:00:00.000Z",
  updatedAt: "2026-12-01T10:00:00.000Z"
};
const waterTest = {
  id: "test-1", tankId: "tank-1", testedAt: "2026-12-10T10:00:00.000Z",
  ph: 7, ammoniaMgL: 0, createdAt: "2026-12-10T10:00:00.000Z"
};
const task = {
  id: "task-1", tankId: "tank-1", title: "Check filter", category: "filter",
  dueAt: "2026-12-12T12:00:00.000Z"
};
const inventory = {
  id: "life-1", tankId: "tank-1", kind: "plant", name: "Java fern",
  quantity: 2, createdAt: "2026-12-01T10:00:00.000Z"
};

assert.equal(isValidTankRecord(tank), true);
assert.equal(isValidWaterTestRecord(waterTest), true);
assert.equal(isValidMaintenanceTaskRecord(task), true);
assert.equal(isValidInventoryRecord(inventory), true);
assert.deepEqual(parseVersionedCollection(null, 1, isValidTankRecord, "tank"), { version: 1, items: [] });
assert.deepEqual(parseVersionedCollection(JSON.stringify({ version: 1, items: [tank] }), 1, isValidTankRecord, "tank").items, [tank]);

assert.throws(() => parseVersionedCollection("{broken", 1, isValidTankRecord, "tank"), /not valid JSON/i);
assert.throws(() => parseVersionedCollection(JSON.stringify({ version: 2, items: [tank] }), 1, isValidTankRecord, "tank"), /needs a migration/i);
assert.throws(() => parseVersionedCollection(JSON.stringify({ version: 1, items: [{ ...tank, volumeValue: -1 }] }), 1, isValidTankRecord, "tank"), /invalid or duplicate records/i);
assert.throws(() => parseVersionedCollection(JSON.stringify({ version: 1, items: [tank, tank] }), 1, isValidTankRecord, "tank"), /invalid or duplicate records/i);
assert.throws(() => parseVersionedCollection(JSON.stringify({ version: 1, items: "not-an-array" }), 1, isValidTankRecord, "tank"), /unsupported format/i);

const saved = new Map();
const storage = {
  setItem: async (key, value) => saved.set(key, value),
  getItem: async (key) => saved.get(key) ?? null
};
await writeVersionedCollection(storage, "tanks", { version: 1, items: [tank] }, "tank data");
assert.deepEqual(JSON.parse(saved.get("tanks")), { version: 1, items: [tank] });
await assert.rejects(
  () => writeVersionedCollection({ setItem: async () => { throw new Error("disk full"); }, getItem: async () => null }, "tanks", { version: 1, items: [tank] }, "tank data"),
  /could not be saved/i
);

console.log("Local collection integrity tests passed.");
