import { withStorageLock } from "../domain/storageLock.ts";

export type VersionedCollection<T> = {
  version: number;
  items: T[];
};

export type KeyValueStorage = {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
};

/**
 * Parse and validate a versioned local collection without mutating storage.
 * Invalid or future-version data is rejected and left untouched.
 */
export function parseVersionedCollection<T extends { id: string }>(
  raw: string | null,
  expectedVersion: number,
  isValidItem: (value: unknown) => value is T,
  label: string,
  maxItems = 20_000
): VersionedCollection<T> {
  if (raw === null) return { version: expectedVersion, items: [] };

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error(`Your saved ${label} data is not valid JSON. The original data has been left untouched.`);
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed) ||
      !("version" in parsed) || !("items" in parsed) ||
      Object.keys(parsed).some((key) => key !== "version" && key !== "items") ||
      typeof parsed.version !== "number" || !Array.isArray(parsed.items)) {
    throw new Error(`Your saved ${label} data has an unsupported format. The original data has been left untouched.`);
  }
  if (parsed.version !== expectedVersion) {
    throw new Error(`Your saved ${label} data needs a migration before it can be opened. The original data has been left untouched.`);
  }
  if (parsed.items.length > maxItems) {
    throw new Error(`Your saved ${label} data exceeds the supported record limit. The original data has been left untouched.`);
  }

  const items: unknown[] = parsed.items;
  const ids = items.map((item) =>
    typeof item === "object" && item !== null && "id" in item ? item.id : undefined
  );
  if (ids.some((id) => typeof id !== "string" || id.length === 0) ||
      new Set(ids).size !== ids.length || !items.every(isValidItem)) {
    throw new Error(`Your saved ${label} data contains invalid or duplicate records. The original data has been left untouched.`);
  }

  return parsed as VersionedCollection<T>;
}

export function readVersionedCollection<T extends { id: string }>(
  storage: KeyValueStorage,
  key: string,
  expectedVersion: number,
  isValidItem: (value: unknown) => value is T,
  label: string,
  maxItems = 20_000
): Promise<VersionedCollection<T>> {
  return withStorageLock(async () => parseVersionedCollection(
    await storage.getItem(key), expectedVersion, isValidItem, label, maxItems
  ));
}

export async function writeVersionedCollection<T>(
  storage: KeyValueStorage,
  key: string,
  collection: VersionedCollection<T>,
  label: string
): Promise<void> {
  const serialized = JSON.stringify(collection);
  try {
    await storage.setItem(key, serialized);
    // A resolved storage promise is not proof that the expected value was persisted.
    // Read back the exact payload so silent no-op/partial adapters cannot report success.
    const persisted = await storage.getItem(key);
    if (persisted !== serialized) throw new Error("Storage read-back did not match the saved collection.");
  } catch {
    throw new Error(`Your ${label} could not be saved and verified. Check available device storage and try again.`);
  }
}


/** Serialized read, validation, mutation and write for one local collection. */
export function updateVersionedCollection<T extends { id: string }>(
  storage: KeyValueStorage,
  key: string,
  expectedVersion: number,
  isValidItem: (value: unknown) => value is T,
  label: string,
  update: (collection: VersionedCollection<T>) => VersionedCollection<T>,
  maxItems = 20_000
): Promise<void> {
  return withStorageLock(async () => {
    const collection = parseVersionedCollection(
      await storage.getItem(key), expectedVersion, isValidItem, label, maxItems
    );
    const nextCollection = update(collection);
    if (!nextCollection || nextCollection.version !== expectedVersion || !Array.isArray(nextCollection.items) || nextCollection.items.length > maxItems || Object.keys(nextCollection).some((field) => field !== "version" && field !== "items")) {
      throw new Error(`Your ${label} update produced an unsupported collection format.`);
    }
    const ids = nextCollection.items.map((item) =>
      typeof item === "object" && item !== null && "id" in item ? item.id : undefined
    );
    if (ids.some((id) => typeof id !== "string" || id.length === 0) ||
        new Set(ids).size !== ids.length || !nextCollection.items.every(isValidItem)) {
      throw new Error(`Your ${label} update contains invalid or duplicate records; nothing was saved.`);
    }
    await writeVersionedCollection(storage, key, nextCollection, label);
  });
}
