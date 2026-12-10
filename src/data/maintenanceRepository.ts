import AsyncStorage from "@react-native-async-storage/async-storage";
import type { MaintenanceTask } from "@/domain/types";
import { isValidMaintenanceTaskRecord } from "@/domain/backupValidation";
import { parseVersionedCollection, writeVersionedCollection, type VersionedCollection } from "@/data/versionedCollection";

const KEY = "@tankmate/maintenance";
const VERSION = 1;
type Collection = VersionedCollection<MaintenanceTask>;

async function read(): Promise<Collection> {
  return parseVersionedCollection(await AsyncStorage.getItem(KEY), VERSION, isValidMaintenanceTaskRecord, "care schedule");
}
async function write(collection: Collection): Promise<void> {
  await writeVersionedCollection(AsyncStorage, KEY, collection, "care schedule");
}

export const maintenanceRepository = {
  async listForTank(tankId: string): Promise<MaintenanceTask[]> {
    const collection = await read();
    return collection.items.filter((task) => task.tankId === tankId).sort((a, b) => a.dueAt.localeCompare(b.dueAt));
  },
  async create(task: MaintenanceTask): Promise<void> {
    const collection = await read();
    if (collection.items.some((item) => item.id === task.id)) throw new Error("This task already exists.");
    await write({ ...collection, items: [...collection.items, task] });
  },
  async update(task: MaintenanceTask): Promise<void> {
    const collection = await read();
    if (!collection.items.some((item) => item.id === task.id)) throw new Error("This task could not be found.");
    await write({ ...collection, items: collection.items.map((item) => item.id === task.id ? task : item) });
  },
  async remove(id: string): Promise<void> {
    const collection = await read();
    await write({ ...collection, items: collection.items.filter((item) => item.id !== id) });
  }
};
