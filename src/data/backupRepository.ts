import AsyncStorage from "@react-native-async-storage/async-storage";
import { restoreBackupCollections } from "@/domain/backupRestore";

export type { BackupRestoreSummary } from "@/domain/backupRestore";

/** Call only after the UI warns that restore replaces the current local collections. */
export async function restoreTankmateBackup(json: string) {
  return restoreBackupCollections(json, AsyncStorage);
}
