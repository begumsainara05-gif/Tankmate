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
 * The operation shares the app's storage queue and verifies every requested key.
 */
export function deleteTankmateLocalData(storage: LocalDataStorage): Promise<void> {
  return withStorageLock(async () => {
    const keys = [...TANKMATE_STORAGE_KEYS];
    await storage.multiRemove(keys);
    const results = await storage.multiGet(keys);
    const valuesByKey = new Map(results);
    const unresolvedKeys = keys.filter(
      (key) => !valuesByKey.has(key) || valuesByKey.get(key) !== null
    );

    if (unresolvedKeys.length > 0) {
      throw new Error(
        "Some Tankmate records could not be verified as deleted. Please retry and verify your backup before uninstalling."
      );
    }
  });
}
