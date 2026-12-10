import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Tank } from "@/domain/types";

const STORAGE_KEY = "@tankmate/tanks";
const STORAGE_VERSION = 1;

type StoredTankCollection = {
  version: number;
  items: Tank[];
};

export class StorageDataError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "StorageDataError";
  }
}

async function readCollection(): Promise<StoredTankCollection> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (raw === null) return { version: STORAGE_VERSION, items: [] };

  try {
    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed !== "object" ||
      parsed === null ||
      !("version" in parsed) ||
      !("items" in parsed) ||
      !Array.isArray(parsed.items)
    ) {
      throw new Error("Unexpected storage shape");
    }

    const collection = parsed as StoredTankCollection;
    if (collection.version !== STORAGE_VERSION) {
      throw new StorageDataError(
        "Tank data needs a storage migration before it can be opened."
      );
    }
    return collection;
  } catch (error) {
    if (error instanceof StorageDataError) throw error;
    throw new StorageDataError(
      "Tank data could not be read. It has been preserved; do not clear app storage."
    );
  }
}

async function writeCollection(collection: StoredTankCollection): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(collection));
  } catch {
    throw new StorageDataError(
      "Tank data could not be saved. Check device storage and try again."
    );
  }
}

export const tankRepository = {
  async list(): Promise<Tank[]> {
    const collection = await readCollection();
    return collection.items.filter((tank) => !tank.archivedAt);
  },

  async listArchived(): Promise<Tank[]> {
    const collection = await readCollection();
    return collection.items.filter((tank) => !!tank.archivedAt);
  },

  async restore(id: string, restoredAt: string): Promise<void> {
    const collection = await readCollection();
    const exists = collection.items.some((tank) => tank.id === id && !!tank.archivedAt);
    if (!exists) throw new StorageDataError("This archived tank could not be found.");
    await writeCollection({
      ...collection,
      items: collection.items.map((tank) =>
        tank.id === id ? { ...tank, archivedAt: undefined, updatedAt: restoredAt } : tank
      )
    });
  },

  async getById(id: string): Promise<Tank | null> {
    const collection = await readCollection();
    return collection.items.find((tank) => tank.id === id) ?? null;
  },

  async create(tank: Tank): Promise<void> {
    const collection = await readCollection();
    if (collection.items.some((item) => item.id === tank.id)) {
      throw new StorageDataError("A tank with this identifier already exists.");
    }
    await writeCollection({
      ...collection,
      items: [...collection.items, tank]
    });
  },

  async update(updatedTank: Tank): Promise<void> {
    const collection = await readCollection();
    const exists = collection.items.some((tank) => tank.id === updatedTank.id);
    if (!exists) throw new StorageDataError("This tank could not be found.");
    await writeCollection({
      ...collection,
      items: collection.items.map((tank) =>
        tank.id === updatedTank.id ? updatedTank : tank
      )
    });
  },

  async archive(id: string, archivedAt: string): Promise<void> {
    const collection = await readCollection();
    const exists = collection.items.some((tank) => tank.id === id);
    if (!exists) throw new StorageDataError("This tank could not be found.");
    await writeCollection({
      ...collection,
      items: collection.items.map((tank) =>
        tank.id === id ? { ...tank, archivedAt, updatedAt: archivedAt } : tank
      )
    });
  }
};