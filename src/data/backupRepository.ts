import AsyncStorage from "@react-native-async-storage/async-storage";
import { parseTankmateBackup } from "@/domain/backupValidation";

const STORAGE_KEYS = [
  "@tankmate/tanks",
  "@tankmate/water-tests",
  "@tankmate/maintenance",
  "@tankmate/tank-life"
] as const;

export type BackupRestoreSummary = {
  tanks: number;
  waterTests: number;
  careTasks: number;
  inventory: number;
};

/**
 * Replaces the four local collections from a fully validated backup.
 * The previous values are captured first and restored if a write fails.
 * Call this only after the UI has explicitly warned the user that restore
 * replaces the current local collection.
 */
export async function restoreTankmateBackup(json: string): Promise<BackupRestoreSummary> {
  const backup = parseTankmateBackup(json);
  const previous = await Promise.all(STORAGE_KEYS.map((key) => AsyncStorage.getItem(key)));

  const nextValues: [string, string][] = [
    [STORAGE_KEYS[0], JSON.stringify({ version: 1, items: backup.appData.tanks })],
    [STORAGE_KEYS[1], JSON.stringify({ version: 1, items: backup.appData.waterTests })],
    [STORAGE_KEYS[2], JSON.stringify({ version: 1, items: backup.appData.careTasks })],
    [STORAGE_KEYS[3], JSON.stringify({ version: 1, items: backup.appData.inventory })]
  ];

  try {
    await AsyncStorage.multiSet(nextValues);
  } catch {
    try {
      const restoreValues: [string, string][] = [];
      const removeKeys: string[] = [];
      previous.forEach((value, index) => {
        if (value === null) removeKeys.push(STORAGE_KEYS[index]);
        else restoreValues.push([STORAGE_KEYS[index], value]);
      });
      if (restoreValues.length) await AsyncStorage.multiSet(restoreValues);
      if (removeKeys.length) await AsyncStorage.multiRemove(removeKeys);
    } catch {
      throw new Error("Restore could not be completed, and automatic rollback also failed. Keep the original backup file and do not clear app storage.");
    }
    throw new Error("Restore could not be completed. Your previous local records were restored.");
  }

  return {
    tanks: backup.appData.tanks.length,
    waterTests: backup.appData.waterTests.length,
    careTasks: backup.appData.careTasks.length,
    inventory: backup.appData.inventory.length
  };
}
