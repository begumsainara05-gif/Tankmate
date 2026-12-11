import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Tank } from "@/domain/types";
import { assertTankCanBeEdited, assertTankCanBeArchived, assertTankCanBeRestored } from "@/domain/tankLifecycle";
import { isValidTankRecord } from "@/domain/backupValidation";
import { readVersionedCollection, updateVersionedCollection, type VersionedCollection } from "@/data/versionedCollection";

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
    return await readVersionedCollection(
      AsyncStorage, STORAGE_KEY, STORAGE_VERSION, isValidTankRecord, "tank", 500
    );
  } catch (error) {
    throw new StorageDataError(error instanceof Error ? error.message : "Tank data could not be read.");
  }
}

function updateCollection(update: (collection: StoredTankCollection) => StoredTankCollection): Promise<void> {
  return updateVersionedCollection(
    AsyncStorage, STORAGE_KEY, STORAGE_VERSION, isValidTankRecord, "tank data", update, 500
  ).catch((error) => {
    throw new StorageDataError(error instanceof Error ? error.message : "Tank data could not be saved.");
  });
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
    await updateCollection((collection) => {
      const target = collection.items.find((tank) => tank.id === id) ?? null;
      assertTankCanBeRestored(target);
      return { ...collection, items: collection.items.map((tank) =>
        tank.id === id ? { ...tank, archivedAt: undefined, updatedAt: restoredAt } : tank
      ) };
    });
  },
  async getById(id: string): Promise<Tank | null> {
    const collection = await readCollection();
    return collection.items.find((tank) => tank.id === id) ?? null;
  },
  async create(tank: Tank): Promise<void> {
    await updateCollection((collection) => {
      if (collection.items.some((item) => item.id === tank.id)) throw new StorageDataError("A tank with this identifier already exists.");
      return { ...collection, items: [...collection.items, tank] };
    });
  },
  async update(updatedTank: Tank): Promise<void> {
    await updateCollection((collection) => {
      const target = collection.items.find((tank) => tank.id === updatedTank.id) ?? null;
      assertTankCanBeEdited(target);
      return { ...collection, items: collection.items.map((tank) => tank.id === updatedTank.id ? updatedTank : tank) };
    });
  },
  async archive(id: string, archivedAt: string): Promise<void> {
    await updateCollection((collection) => {
      const target = collection.items.find((tank) => tank.id === id) ?? null;
      assertTankCanBeArchived(target);
      return { ...collection, items: collection.items.map((tank) =>
        tank.id === id ? { ...tank, archivedAt, updatedAt: archivedAt } : tank
      ) };
    });
  }
};
