import AsyncStorage from "@react-native-async-storage/async-storage";
import type { TankLifeEntry } from "@/domain/types";
import { tankRepository } from "@/data/tankRepository";
import { assertTankReferenceExists } from "@/domain/tankReferences";
import { isValidInventoryRecord } from "@/domain/backupValidation";
import { readVersionedCollection, updateVersionedCollection, type VersionedCollection } from "@/data/versionedCollection";

const KEY = "@tankmate/tank-life";
const VERSION = 1;
type Collection = VersionedCollection<TankLifeEntry>;

async function read(): Promise<Collection> {
  return readVersionedCollection(AsyncStorage, KEY, VERSION, isValidInventoryRecord, "livestock and plant records", 10000);
}
function updateCollection(update: (collection: Collection) => Collection): Promise<void> {
  return updateVersionedCollection(AsyncStorage, KEY, VERSION, isValidInventoryRecord, "livestock and plant records", update, 10000);
}

export const inventoryRepository = {
  async listForTank(tankId: string): Promise<TankLifeEntry[]> {
    const collection = await read();
    return collection.items.filter((entry) => entry.tankId === tankId);
  },
  async create(entry: TankLifeEntry): Promise<void> {
    assertTankReferenceExists(entry.tankId, [await tankRepository.getById(entry.tankId)].filter((tank): tank is NonNullable<typeof tank> => tank !== null));
    await updateCollection((collection) => {
      if (collection.items.some((item) => item.id === entry.id)) throw new Error("This inventory entry already exists.");
      return { ...collection, items: [...collection.items, entry] };
    });
  },
  async update(entry: TankLifeEntry): Promise<void> {
    assertTankReferenceExists(entry.tankId, [await tankRepository.getById(entry.tankId)].filter((tank): tank is NonNullable<typeof tank> => tank !== null));
    await updateCollection((collection) => {
      if (!collection.items.some((item) => item.id === entry.id)) throw new Error("This inventory entry could not be found.");
      return { ...collection, items: collection.items.map((item) => item.id === entry.id ? entry : item) };
    });
  },
  async remove(id: string): Promise<void> {
    await updateCollection((collection) => ({ ...collection, items: collection.items.filter((item) => item.id !== id) }));
  }
};
