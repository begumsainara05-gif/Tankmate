import assert from "node:assert/strict";
import { parseTankmateBackup, validateTankmateBackup } from "../src/domain/backupValidation.ts";

const validBackup = () => ({
  format: "tankmate-local-backup",
  schemaVersion: 1,
  exportedAt: "2026-12-11T10:00:00.000Z",
  appData: {
    tanks: [{
      id: "tank-1", name: "Living room", volumeValue: 60, volumeUnit: "L",
      type: "planted", setupDate: "2026-01-01", createdAt: "2026-01-01T10:00:00.000Z",
      updatedAt: "2026-12-01T10:00:00.000Z"
    }],
    waterTests: [{
      id: "test-1", tankId: "tank-1", testedAt: "2026-12-10T10:00:00.000Z",
      ph: 7, ammoniaMgL: 0, ghDgh: 8, khDkh: 4, chlorineMgL: 0, createdAt: "2026-12-10T10:00:00.000Z"
    }],
    careTasks: [{
      id: "task-1", tankId: "tank-1", title: "Check filter", category: "filter",
      dueAt: "2026-12-12T12:00:00.000Z"
    }],
    inventory: [{
      id: "life-1", tankId: "tank-1", kind: "plant", name: "Java fern",
      quantity: 2, createdAt: "2026-12-01T10:00:00.000Z"
    }]
  }
});

assert.equal(validateTankmateBackup(validBackup()).appData.tanks.length, 1);
const unknownRootField = validBackup();
unknownRootField.remoteSyncToken = "must-not-be-imported";
assert.throws(() => validateTankmateBackup(unknownRootField), /not a supported Tankmate backup/i);
const unknownCollectionField = validBackup();
unknownCollectionField.appData.untrustedCollection = [];
assert.throws(() => validateTankmateBackup(unknownCollectionField), /not a supported Tankmate backup/i);
const unknownTankField = validBackup();
unknownTankField.appData.tanks[0].adminOverride = true;
assert.throws(() => validateTankmateBackup(unknownTankField), /invalid or incomplete/i);
const unknownWaterTestField = validBackup();
unknownWaterTestField.appData.waterTests[0].rawHtml = "<script>";
assert.throws(() => validateTankmateBackup(unknownWaterTestField), /invalid or incomplete/i);
const unknownTaskField = validBackup();
unknownTaskField.appData.careTasks[0].externalCommand = "unexpected";
assert.throws(() => validateTankmateBackup(unknownTaskField), /invalid or incomplete/i);
const unknownInventoryField = validBackup();
unknownInventoryField.appData.inventory[0].sourceOverride = "untrusted";
assert.throws(() => validateTankmateBackup(unknownInventoryField), /invalid or incomplete/i);

const marineBackup = validBackup();
marineBackup.appData.tanks[0].type = "marine";
marineBackup.appData.waterTests[0].salinityPpt = 35;
marineBackup.appData.waterTests[0].specificGravity = 1.025;
assert.equal(validateTankmateBackup(marineBackup).appData.tanks[0].type, "marine");
assert.equal(validateTankmateBackup(marineBackup).appData.waterTests[0].salinityPpt, 35);
const brackishBackup = validBackup();
brackishBackup.appData.tanks[0].type = "brackish";
assert.equal(validateTankmateBackup(brackishBackup).appData.tanks[0].type, "brackish");
const freshwaterWithSalinity = validBackup();
freshwaterWithSalinity.appData.waterTests[0].salinityPpt = 0.2;
assert.throws(() => validateTankmateBackup(freshwaterWithSalinity), /salinity.*attached to a freshwater tank/i);
const freshwaterWithSpecificGravity = validBackup();
freshwaterWithSpecificGravity.appData.waterTests[0].specificGravity = 1.001;
assert.throws(() => validateTankmateBackup(freshwaterWithSpecificGravity), /specific-gravity reading.*freshwater tank/i);
const marineWithSpecificGravity = validBackup();
marineWithSpecificGravity.appData.tanks[0].type = "marine";
marineWithSpecificGravity.appData.waterTests[0].specificGravity = 1.025;
assert.doesNotThrow(() => validateTankmateBackup(marineWithSpecificGravity));
assert.equal(parseTankmateBackup(JSON.stringify(validBackup())).appData.inventory.length, 1);
const fishProfile = validBackup();
fishProfile.appData.inventory[0] = {
  id: "fish-1", tankId: "tank-1", kind: "livestock", name: "Neon tetra", quantity: 6,
  speciesId: "poecilia-reticulata", species: "Poecilia reticulata", food: "Species-appropriate prepared and frozen foods",
  habitat: "Soft, planted freshwater habitat", feedingFrequency: "Keeper-verified schedule",
  adultSize: "Keeper-entered adult size", temperament: "Peaceful shoaling fish",
  tankZone: "Middle", waterTemperature: "Keeper-verified range", phRange: "Keeper-verified range",
  minimumTankVolume: "See cited care source", createdAt: "2026-12-01T10:00:00.000Z"
};
fishProfile.appData.careTasks[0].category = "livestock_check";
assert.equal(validateTankmateBackup(fishProfile).appData.inventory[0].food, "Species-appropriate prepared and frozen foods");
assert.equal(validateTankmateBackup(fishProfile).appData.inventory[0].speciesId, "poecilia-reticulata");
const plantWithLivestockMetadata = validBackup();
plantWithLivestockMetadata.appData.inventory[0].food = "Unexpected fish-only field";
assert.throws(() => validateTankmateBackup(plantWithLivestockMetadata), /invalid or incomplete/i);
const livestockWithPlantMetadata = structuredClone(fishProfile);
livestockWithPlantMetadata.appData.inventory[0].placement = "Foreground";
assert.throws(() => validateTankmateBackup(livestockWithPlantMetadata), /invalid or incomplete/i);
const invalidSpeciesId = validBackup();
invalidSpeciesId.appData.inventory[0].speciesId = "Neon Tetra!";
assert.throws(() => validateTankmateBackup(invalidSpeciesId), /invalid or incomplete/i);

const duplicate = validBackup();
duplicate.appData.tanks.push({ ...duplicate.appData.tanks[0] });
assert.throws(() => validateTankmateBackup(duplicate), /duplicate|invalid record identifiers/i);

const orphan = validBackup();
orphan.appData.waterTests[0].tankId = "missing-tank";
assert.throws(() => validateTankmateBackup(orphan), /refer to a tank that is missing/i);

const invalidMeasurement = validBackup();
invalidMeasurement.appData.waterTests[0].ph = 15;
assert.throws(() => validateTankmateBackup(invalidMeasurement), /invalid or incomplete/i);

const invalidTask = validBackup();
invalidTask.appData.careTasks[0].category = "chemical-treatment";
assert.throws(() => validateTankmateBackup(invalidTask), /invalid or incomplete/i);

assert.throws(() => parseTankmateBackup("{not json"), /not valid JSON/i);
const impossibleDate = validBackup();
impossibleDate.appData.tanks[0].setupDate = "2026-02-30";
assert.throws(() => validateTankmateBackup(impossibleDate), /invalid or incomplete/i);
const malformedTimestamp = validBackup();
malformedTimestamp.appData.tanks[0].createdAt = "not-a-date";
assert.throws(() => validateTankmateBackup(malformedTimestamp), /invalid or incomplete/i);
assert.throws(() => parseTankmateBackup(JSON.stringify({ ...validBackup(), schemaVersion: 99 })), /not a supported Tankmate backup/i);
assert.throws(() => parseTankmateBackup("x".repeat(10_000_001)), /10 MB safety limit/i);

const { restoreBackupCollections, BACKUP_STORAGE_KEYS } = await import("../src/domain/backupRestore.ts");
const { exportTankmateBackupFromStorage } = await import("../src/data/backupExport.ts");
const exportData = new Map([
  [BACKUP_STORAGE_KEYS[0], JSON.stringify({ version: 1, items: validBackup().appData.tanks })],
  [BACKUP_STORAGE_KEYS[1], JSON.stringify({ version: 1, items: validBackup().appData.waterTests })],
  [BACKUP_STORAGE_KEYS[2], JSON.stringify({ version: 1, items: validBackup().appData.careTasks })],
  [BACKUP_STORAGE_KEYS[3], JSON.stringify({ version: 1, items: fishProfile.appData.inventory })]
]);
const exportedJson = await exportTankmateBackupFromStorage(
  { getItem: async (key) => exportData.get(key) ?? null },
  "2026-12-11T10:00:00.000Z"
);
const exportedBackup = parseTankmateBackup(exportedJson);
assert.equal(exportedBackup.appData.tanks.length, 1);
assert.equal(exportedBackup.appData.waterTests.length, 1);
assert.equal(exportedBackup.appData.careTasks.length, 1);
assert.equal(exportedBackup.appData.inventory.length, 1);
assert.equal(exportedBackup.appData.inventory[0].food, fishProfile.appData.inventory[0].food);
assert.equal(exportedBackup.appData.inventory[0].habitat, fishProfile.appData.inventory[0].habitat);
assert.equal(exportedBackup.appData.inventory[0].minimumTankVolume, fishProfile.appData.inventory[0].minimumTankVolume);
assert.equal(exportedBackup.appData.inventory[0].speciesId, "poecilia-reticulata");
assert.equal(exportedBackup.appData.inventory[0].speciesId, fishProfile.appData.inventory[0].speciesId);
assert.equal(exportedBackup.exportedAt, "2026-12-11T10:00:00.000Z");

const corruptExportData = new Map(exportData);
corruptExportData.set(BACKUP_STORAGE_KEYS[0], "{broken");
await assert.rejects(
  () => exportTankmateBackupFromStorage({ getItem: async (key) => corruptExportData.get(key) ?? null }),
  /not valid JSON/i
);

const makeStorage = (initial = {}) => {
  const data = new Map(Object.entries(initial));
  let failNextWrite = false;
  let silentlySkipRollbackKey = null;
  let silentlySkipNextWriteKey = null;
  return {
    data,
    getItem: async (key) => data.has(key) ? data.get(key) : null,
    multiSet: async (values) => {
      if (failNextWrite) {
        for (const [key, value] of values) data.set(key, value);
        failNextWrite = false;
        throw new Error("simulated partial write");
      }
      for (const [key, value] of values) {
        if (key !== silentlySkipRollbackKey && key !== silentlySkipNextWriteKey) data.set(key, value);
      }
      silentlySkipRollbackKey = null;
      silentlySkipNextWriteKey = null;
    },
    multiRemove: async (keys) => { for (const key of keys) data.delete(key); },
    failWrite: () => { failNextWrite = true; },
    skipRollbackKey: (key) => { silentlySkipRollbackKey = key; },
    skipNextWriteKey: (key) => { silentlySkipNextWriteKey = key; }
  };
};
const seed = Object.fromEntries(BACKUP_STORAGE_KEYS.map((key, i) => [key, JSON.stringify({ version: 1, items: [{ id: "old-" + i }] })]));
const storage = makeStorage(seed);
const restored = await restoreBackupCollections(JSON.stringify(validBackup()), storage);
assert.deepEqual(restored, { tanks: 1, waterTests: 1, careTasks: 1, inventory: 1 });
assert.equal(JSON.parse(storage.data.get(BACKUP_STORAGE_KEYS[0])).items[0].id, "tank-1");
assert.equal(JSON.parse(storage.data.get(BACKUP_STORAGE_KEYS[1])).items[0].id, "test-1");

// A storage adapter may resolve multiSet while silently omitting one key.
const silentPartialStorage = makeStorage(seed);
silentPartialStorage.skipNextWriteKey(BACKUP_STORAGE_KEYS[2]);
await assert.rejects(
  () => restoreBackupCollections(JSON.stringify(validBackup()), silentPartialStorage),
  /previous local records were restored and verified/i
);
assert.deepEqual(Object.fromEntries(silentPartialStorage.data), seed);

const rollbackStorage = makeStorage(seed);
rollbackStorage.failWrite();
await assert.rejects(() => restoreBackupCollections(JSON.stringify(validBackup()), rollbackStorage), /previous local records were restored and verified/i);
assert.deepEqual(Object.fromEntries(rollbackStorage.data), seed);

const failedRollbackStorage = makeStorage(seed);
failedRollbackStorage.failWrite();
failedRollbackStorage.skipRollbackKey(BACKUP_STORAGE_KEYS[0]);
await assert.rejects(() => restoreBackupCollections(JSON.stringify(validBackup()), failedRollbackStorage), /automatic rollback could not be verified/i);
assert.notDeepEqual(Object.fromEntries(failedRollbackStorage.data), seed);

const invalidStorage = makeStorage(seed);
await assert.rejects(() => restoreBackupCollections("{broken", invalidStorage), /not valid JSON/i);
assert.deepEqual(Object.fromEntries(invalidStorage.data), seed);
const emptyStorage = makeStorage();
const emptyRestore = await restoreBackupCollections(JSON.stringify(validBackup()), emptyStorage);
assert.equal(emptyRestore.tanks, 1);
assert.equal(emptyStorage.data.size, 4);

const emptyRollbackStorage = makeStorage();
emptyRollbackStorage.failWrite();
await assert.rejects(() => restoreBackupCollections(JSON.stringify(validBackup()), emptyRollbackStorage), /previous local records were restored and verified/i);
assert.equal(emptyRollbackStorage.data.size, 0);

console.log("Backup export, restore, and fault-injection tests passed.");
