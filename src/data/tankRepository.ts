import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Tank } from "@/domain/types";
import { isValidTankRecord } from "@/domain/backupValidation";
import { parseVersionedCollection, writeVersionedCollection, type VersionedCollection } from "@/data/versionedCollection";

const STORAGE_KEY = "@tankmate/tanks";
const STORAGE_VERSION = 1;
type StoredTankCollection = VersionedCollection<Tank>;

export class StorageDataError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "StorageDataError";
  }
}

async function readCollection(): Promise<StoredTankCollection> {
  try {
    return parseVersionedCollection(
      await AsyncStorage.getItem(STORAGE_KEY), STORAGE_VERSION, isValidTankRecord, "tank"
    );
  } catch (error) {
    throw new StorageDataError(error instanceof Error ? error.message : "Tank data could not be read.");
  }
}

async function writeCollection(collection: StoredTankCollection): Promise<void> {
  try {
    await writeVersionedCollection(AsyncStorage, STORAGE_KEY, collection, "tank data");
  } catch (error) {
    throw new StorageDataError(error instanceof Error ? error.message : "Tank data could not be saved.");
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
    await writeCollection({ ...collection, items: collection.items.map((tank) =>
      tank.id === id ? { ...tank, archivedAt: undefined, updatedAt: restoredAt } : tank
    ) });
  },
  async getById(id: string): Promise<Tank | null> {
    const collection = await readCollection();
    return collection.items.find((tank) => tank.id === id) ?? null;
  },
  async create(tank: Tank): Promise<void> {
    const collection = await readCollection();
    if (collection.items.some((item) => item.id === tank.id)) throw new StorageDataError("A tank with this identifier already exists.");
    await writeCollection({ ...collection, items: [...collection.items, tank] });
  },
  async update(updatedTank: Tank): Promise<void> {
    const collection = await readCollection();
    if (!collection.items.some((tank) => tank.id === updatedTank.id)) throw new StorageDataError("This tank could not be found.");
    await writeCollection({ ...collection, items: collection.items.map((tank) => tank.id === updatedTank.id ? updatedTank : tank) });
  },
  async archive(id: string, archivedAt: string): Promise<void> {
    const collection = await readCollection();
    if (!collection.items.some((tank) => tank.id === id)) throw new StorageDataError("This tank could not be found.");
    await writeCollection({ ...collection, items: collection.items.map((tank) =>
      tank.id === id ? { ...tank, archivedAt, updatedAt: archivedAt } : tank
    ) });
  }
};
