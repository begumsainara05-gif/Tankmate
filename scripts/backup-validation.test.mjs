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
      ph: 7, ammoniaMgL: 0, createdAt: "2026-12-10T10:00:00.000Z"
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
assert.equal(parseTankmateBackup(JSON.stringify(validBackup())).appData.inventory.length, 1);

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

console.log("Backup validation tests passed (10 checks).");
