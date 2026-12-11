import assert from "node:assert/strict";
import { parseVersionedCollection, readVersionedCollection, writeVersionedCollection, updateVersionedCollection } from "../src/data/versionedCollection.ts";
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
const completeFishProfile = {
  id: "fish-1", tankId: "tank-1", kind: "livestock", name: "Neon tetra", quantity: 6,
  species: "Paracheirodon innesi", food: "Species-appropriate prepared and frozen foods",
  habitat: "Soft, planted freshwater habitat", feedingFrequency: "Keeper-verified schedule",
  adultSize: "Keeper-entered adult size", temperament: "Peaceful shoaling fish",
  tankZone: "Middle", waterTemperature: "Keeper-verified range", phRange: "Keeper-verified range",
  minimumTankVolume: "See cited care source", createdAt: "2026-12-01T10:00:00.000Z"
};
assert.equal(isValidInventoryRecord(completeFishProfile), true);
assert.equal(isValidInventoryRecord({ ...completeFishProfile, quantity: 0 }), false);
assert.equal(isValidInventoryRecord({ ...completeFishProfile, food: "x".repeat(1001) }), false);
assert.equal(isValidInventoryRecord({ ...inventory, kind: "coral" }), false);

assert.deepEqual(parseVersionedCollection(null, 1, isValidTankRecord, "tank"), { version: 1, items: [] });
assert.deepEqual(parseVersionedCollection(JSON.stringify({ version: 1, items: [tank] }), 1, isValidTankRecord, "tank").items, [tank]);

assert.throws(() => parseVersionedCollection("{broken", 1, isValidTankRecord, "tank"), /not valid JSON/i);
assert.throws(() => parseVersionedCollection(JSON.stringify({ version: 2, items: [tank] }), 1, isValidTankRecord, "tank"), /needs a migration/i);
assert.throws(() => parseVersionedCollection(JSON.stringify({ version: 1, items: [{ ...tank, volumeValue: -1 }] }), 1, isValidTankRecord, "tank"), /invalid or duplicate records/i);
assert.throws(() => parseVersionedCollection(JSON.stringify({ version: 1, items: [tank, tank] }), 1, isValidTankRecord, "tank"), /invalid or duplicate records/i);
assert.throws(() => parseVersionedCollection(JSON.stringify({ version: 1, items: [tank, { ...tank, id: "tank-2" }] }), 1, isValidTankRecord, "tank", 1), /exceeds the supported record limit/i);
assert.throws(() => parseVersionedCollection(JSON.stringify({ version: 1, items: "not-an-array" }), 1, isValidTankRecord, "tank"), /unsupported format/i);
assert.throws(() => parseVersionedCollection(JSON.stringify({ version: 1, items: [tank], hiddenMetadata: "not-supported" }), 1, isValidTankRecord, "tank"), /unsupported format/i);

const saved = new Map();
const storage = {
  setItem: async (key, value) => saved.set(key, value),
  getItem: async (key) => saved.get(key) ?? null
};
await writeVersionedCollection(storage, "tanks", { version: 1, items: [tank] }, "tank data");
assert.deepEqual(JSON.parse(saved.get("tanks")), { version: 1, items: [tank] });

const silentNoOpStorage = {
  setItem: async () => {},
  getItem: async () => null
};
await assert.rejects(
  () => writeVersionedCollection(silentNoOpStorage, "tanks", { version: 1, items: [tank] }, "tank data"),
  /could not be saved and verified/i
);
const wrongValueStorage = {
  setItem: async () => {},
  getItem: async () => JSON.stringify({ version: 1, items: [] })
};
await assert.rejects(
  () => writeVersionedCollection(wrongValueStorage, "tanks", { version: 1, items: [tank] }, "tank data"),
  /could not be saved and verified/i
);
await assert.rejects(
  () => writeVersionedCollection({ setItem: async () => { throw new Error("disk full"); }, getItem: async () => null }, "tanks", { version: 1, items: [tank] }, "tank data"),
  /could not be saved/i
);


const concurrentStorage = new Map();
const concurrentAdapter = {
  getItem: async (key) => concurrentStorage.get(key) ?? null,
  setItem: async (key, value) => {
    // Yield to expose read-modify-write races if the queue is not used.
    await new Promise((resolve) => setTimeout(resolve, 2));
    concurrentStorage.set(key, value);
  }
};
const addTank = (record) => updateVersionedCollection(
  concurrentAdapter, "tanks", 1, isValidTankRecord, "tank data",
  (collection) => ({ ...collection, items: [...collection.items, record] })
);
const secondTank = { ...tank, id: "tank-2", name: "Bedroom" };
const thirdTank = { ...tank, id: "tank-3", name: "Office" };
await Promise.all([addTank(tank), addTank(secondTank), addTank(thirdTank)]);
assert.deepEqual(
  JSON.parse(concurrentStorage.get("tanks")).items.map((item) => item.id).sort(),
  ["tank-1", "tank-2", "tank-3"]
);

// A rejected mutation must not poison the queue; a later save still succeeds.
await assert.rejects(() => updateVersionedCollection(
  concurrentAdapter, "tanks", 1, isValidTankRecord, "tank data",
  () => { throw new Error("simulated mutation failure"); }
), /simulated mutation failure/);
const beforeInvalidMutation = concurrentStorage.get("tanks");
await assert.rejects(() => updateVersionedCollection(
  concurrentAdapter, "tanks", 1, isValidTankRecord, "tank data",
  (collection) => ({ ...collection, items: [...collection.items, { ...tank, id: "invalid-tank", volumeValue: -5 }] })
), /invalid or duplicate records/i);
assert.equal(concurrentStorage.get("tanks"), beforeInvalidMutation, "Invalid repository mutations must not reach storage");
await assert.rejects(() => updateVersionedCollection(
  concurrentAdapter, "tanks", 1, isValidTankRecord, "tank data",
  (collection) => ({ ...collection, items: [...collection.items, collection.items[0]] })
), /invalid or duplicate records/i);
assert.equal(concurrentStorage.get("tanks"), beforeInvalidMutation, "Duplicate IDs must not reach storage");
await assert.rejects(() => updateVersionedCollection(
  concurrentAdapter, "tanks", 1, isValidTankRecord, "tank data",
  (collection) => ({ ...collection, unexpectedMetadata: true })
), /unsupported collection format/i);
assert.equal(concurrentStorage.get("tanks"), beforeInvalidMutation, "Unknown mutation envelope fields must not reach storage");
await addTank({ ...tank, id: "tank-4", name: "Office 2" });
assert.equal(JSON.parse(concurrentStorage.get("tanks")).items.length, 4);

// A read queued during a write must see the completed collection, not a partial restore/save.
const pendingWrite = updateVersionedCollection(
  concurrentAdapter, "tanks", 1, isValidTankRecord, "tank data",
  (collection) => ({ ...collection, items: [...collection.items, { ...tank, id: "tank-5", name: "Queued" }] })
);
const queuedRead = readVersionedCollection(concurrentAdapter, "tanks", 1, isValidTankRecord, "tank data");
await pendingWrite;
assert.equal((await queuedRead).items.length, 5);

console.log("Local collection integrity and concurrent-write tests passed.");

