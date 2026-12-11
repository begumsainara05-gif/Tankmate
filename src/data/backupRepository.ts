import AsyncStorage from "@react-native-async-storage/async-storage";
import { restoreBackupCollections } from "@/domain/backupRestore";
import { exportTankmateBackupFromStorage } from "@/data/backupExport";

export type { BackupRestoreSummary } from "@/domain/backupRestore";
export { exportTankmateBackupFromStorage } from "@/data/backupExport";

export async function exportTankmateBackup(): Promise<string> {
  return exportTankmateBackupFromStorage(AsyncStorage);
}

/** Call only after the UI warns that restore replaces the current local collections. */
export async function restoreTankmateBackup(json: string) {
  return restoreBackupCollections(json, AsyncStorage);
}
