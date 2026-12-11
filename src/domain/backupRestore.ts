import { parseTankmateBackup } from "./backupValidation.ts";
import { withStorageLock } from "./storageLock.ts";

export const BACKUP_STORAGE_KEYS = [
  "@tankmate/tanks",
  "@tankmate/water-tests",
  "@tankmate/maintenance",
  "@tankmate/tank-life"
] as const;

export type BackupStorage = {
  getItem(key: string): Promise<string | null>;
  multiSet(values: [string, string][]): Promise<void>;
  multiRemove(keys: string[]): Promise<void>;
};

export type BackupRestoreSummary = {
  tanks: number;
  waterTests: number;
  careTasks: number;
  inventory: number;
};

/** AsyncStorage has no multi-key transaction; rollback is best-effort and read-back verified. */
export async function restoreBackupCollections(json: string, storage: BackupStorage): Promise<BackupRestoreSummary> {
  return withStorageLock(async () => {
    const backup = parseTankmateBackup(json);
    const previous = await Promise.all(BACKUP_STORAGE_KEYS.map((key) => storage.getItem(key)));
    const nextValues: [string, string][] = [
      [BACKUP_STORAGE_KEYS[0], JSON.stringify({ version: 1, items: backup.appData.tanks })],
      [BACKUP_STORAGE_KEYS[1], JSON.stringify({ version: 1, items: backup.appData.waterTests })],
      [BACKUP_STORAGE_KEYS[2], JSON.stringify({ version: 1, items: backup.appData.careTasks })],
      [BACKUP_STORAGE_KEYS[3], JSON.stringify({ version: 1, items: backup.appData.inventory })]
    ];

    try {
      await storage.multiSet(nextValues);

      // AsyncStorage multiSet is not a transaction. Verify every collection before
      // reporting success so a silent/partial write follows the same rollback path.
      const writtenValues = await Promise.all(
        BACKUP_STORAGE_KEYS.map((key) => storage.getItem(key))
      );
      const writeVerified = nextValues.every(([key, expected]) => {
        const index = BACKUP_STORAGE_KEYS.indexOf(key as typeof BACKUP_STORAGE_KEYS[number]);
        return writtenValues[index] === expected;
      });
      if (!writeVerified) throw new Error("Restore write read-back did not match the backup.");
    } catch {
      try {
        const restoreValues: [string, string][] = [];
        const removeKeys: string[] = [];
        previous.forEach((value, index) => {
          if (value === null) removeKeys.push(BACKUP_STORAGE_KEYS[index]);
          else restoreValues.push([BACKUP_STORAGE_KEYS[index], value]);
        });
        if (restoreValues.length) await storage.multiSet(restoreValues);
        if (removeKeys.length) await storage.multiRemove(removeKeys);

        const restoredValues = await Promise.all(BACKUP_STORAGE_KEYS.map((key) => storage.getItem(key)));
        const rollbackVerified = previous.every((value, index) => restoredValues[index] === value);
        if (!rollbackVerified) throw new Error("Rollback read-back did not match the original snapshot.");
      } catch {
        throw new Error("Restore could not be completed, and automatic rollback could not be verified. Keep the original backup file and do not clear app storage.");
      }
      throw new Error("Restore could not be completed. Your previous local records were restored and verified.");
    }

    return {
      tanks: backup.appData.tanks.length,
      waterTests: backup.appData.waterTests.length,
      careTasks: backup.appData.careTasks.length,
      inventory: backup.appData.inventory.length
    };
  });
}