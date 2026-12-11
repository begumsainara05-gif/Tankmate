import AsyncStorage from "@react-native-async-storage/async-storage";
import { restoreBackupCollections } from "@/domain/backupRestore";
import { parseTankmateBackup, isValidTankRecord, isValidWaterTestRecord, isValidMaintenanceTaskRecord, isValidInventoryRecord } from "@/domain/backupValidation";
import { BACKUP_STORAGE_KEYS } from "@/domain/backupRestore";
import { withStorageLock } from "@/domain/storageLock";
import { parseVersionedCollection } from "@/data/versionedCollection";

export type { BackupRestoreSummary } from "@/domain/backupRestore";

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
    const tanks = parseVersionedCollection(tanksRaw, 1, isValidTankRecord, "tank data").items;
    const waterTests = parseVersionedCollection(testsRaw, 1, isValidWaterTestRecord, "water journal").items;
    const careTasks = parseVersionedCollection(tasksRaw, 1, isValidMaintenanceTaskRecord, "care schedule").items;
    const inventory = parseVersionedCollection(inventoryRaw, 1, isValidInventoryRecord, "livestock and plant records").items;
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

export async function exportTankmateBackup(): Promise<string> {
  return exportTankmateBackupFromStorage(AsyncStorage);
}

/** Call only after the UI warns that restore replaces the current local collections. */
export async function restoreTankmateBackup(json: string) {
  return restoreBackupCollections(json, AsyncStorage);
}
