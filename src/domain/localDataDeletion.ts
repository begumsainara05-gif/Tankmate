import { withStorageLock } from "./storageLock.ts";

export const TANKMATE_STORAGE_KEYS = [
  "@tankmate/tanks",
  "@tankmate/water-tests",
  "@tankmate/maintenance",
  "@tankmate/tank-life"
] as const;

export interface LocalDataStorage {
  multiRemove(keys: string[]): Promise<void>;
  multiGet(keys: string[]): Promise<ReadonlyArray<readonly [string, string | null]>>;
}

/**
 * Permanently removes only Tankmate's four documented local collections.
 * The operation shares the app's storage queue and verifies the keys are absent.
 */
export function deleteTankmateLocalData(storage: LocalDataStorage): Promise<void> {
  return withStorageLock(async () => {
    await storage.multiRemove([...TANKMATE_STORAGE_KEYS]);
    const remaining = await storage.multiGet([...TANKMATE_STORAGE_KEYS]);
    const remainingKeys = remaining.filter(([, value]) => value !== null).map(([key]) => key);
    if (remainingKeys.length > 0) {
      throw new Error("Some Tankmate records could not be deleted. Please retry and verify your backup before uninstalling.");
    }
  });
}
