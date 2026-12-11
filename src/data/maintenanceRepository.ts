import AsyncStorage from "@react-native-async-storage/async-storage";
import type { MaintenanceTask } from "@/domain/types";
import { tankRepository } from "@/data/tankRepository";
import { assertTankReferenceExists } from "@/domain/tankReferences";
import { isValidMaintenanceTaskRecord } from "@/domain/backupValidation";
import { readVersionedCollection, updateVersionedCollection, type VersionedCollection } from "@/data/versionedCollection";

const KEY = "@tankmate/maintenance";
const VERSION = 1;
type Collection = VersionedCollection<MaintenanceTask>;

async function read(): Promise<Collection> {
  return readVersionedCollection(AsyncStorage, KEY, VERSION, isValidMaintenanceTaskRecord, "care schedule", 10000);
}
function updateCollection(update: (collection: Collection) => Collection): Promise<void> {
  return updateVersionedCollection(AsyncStorage, KEY, VERSION, isValidMaintenanceTaskRecord, "care schedule", update, 10000);
}

export const maintenanceRepository = {
  async listForTank(tankId: string): Promise<MaintenanceTask[]> {
    const collection = await read();
    return collection.items.filter((task) => task.tankId === tankId).sort((a, b) => a.dueAt.localeCompare(b.dueAt));
  },
  async create(task: MaintenanceTask): Promise<void> {
    assertTankReferenceExists(task.tankId, [await tankRepository.getById(task.tankId)].filter((tank): tank is NonNullable<typeof tank> => tank !== null));
    await updateCollection((collection) => {
      if (collection.items.some((item) => item.id === task.id)) throw new Error("This task already exists.");
      return { ...collection, items: [...collection.items, task] };
    });
  },
  async update(task: MaintenanceTask): Promise<void> {
    assertTankReferenceExists(task.tankId, [await tankRepository.getById(task.tankId)].filter((tank): tank is NonNullable<typeof tank> => tank !== null));
    await updateCollection((collection) => {
      if (!collection.items.some((item) => item.id === task.id)) throw new Error("This task could not be found.");
      return { ...collection, items: collection.items.map((item) => item.id === task.id ? task : item) };
    });
  },
  async remove(id: string): Promise<void> {
    await updateCollection((collection) => ({ ...collection, items: collection.items.filter((item) => item.id !== id) }));
  }
};
