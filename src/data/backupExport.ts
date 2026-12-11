import { parseTankmateBackup, isValidTankRecord, isValidWaterTestRecord, isValidMaintenanceTaskRecord, isValidInventoryRecord } from "../domain/backupValidation.ts";
import { BACKUP_STORAGE_KEYS } from "../domain/backupRestore.ts";
import { withStorageLock } from "../domain/storageLock.ts";
import { parseVersionedCollection } from "./versionedCollection.ts";

export type BackupExportStorage = {
  getItem(key: string): Promise<string | null>;
};

/** Build one consistent snapshot while blocking saves and restores in this runtime. */
export async function exportTankmateBackupFromStorage(
  storage: BackupExportStorage,
  exportedAt = new Date().toISOString()
): Promise<string> {
  return withStorageLock(async () => {
    const [tanksRaw, testsRaw, tasksRaw, inventoryRaw] = await Promise.all(
      BACKUP_STORAGE_KEYS.map((key) => storage.getItem(key))
    );
    const tanks = parseVersionedCollection(tanksRaw, 1, isValidTankRecord, "tank data", 500).items;
    const waterTests = parseVersionedCollection(testsRaw, 1, isValidWaterTestRecord, "water journal", 20_000).items;
    const careTasks = parseVersionedCollection(tasksRaw, 1, isValidMaintenanceTaskRecord, "care schedule", 10_000).items;
    const inventory = parseVersionedCollection(inventoryRaw, 1, isValidInventoryRecord, "livestock and plant records", 10_000).items;
    const payload = JSON.stringify({
      format: "tankmate-local-backup",
      schemaVersion: 1,
      exportedAt,
      appData: { tanks, waterTests, careTasks, inventory }
    }, null, 2);
    parseTankmateBackup(payload);
    return payload;
  });
}
