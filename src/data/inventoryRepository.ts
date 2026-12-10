import AsyncStorage from "@react-native-async-storage/async-storage";
import type { TankLifeEntry } from "@/domain/types";
import { isValidInventoryRecord } from "@/domain/backupValidation";
import { parseVersionedCollection, writeVersionedCollection, type VersionedCollection } from "@/data/versionedCollection";

const KEY = "@tankmate/tank-life";
const VERSION = 1;
type Collection = VersionedCollection<TankLifeEntry>;

async function read(): Promise<Collection> {
  return parseVersionedCollection(await AsyncStorage.getItem(KEY), VERSION, isValidInventoryRecord, "livestock and plant records");
}
async function write(collection: Collection): Promise<void> {
  await writeVersionedCollection(AsyncStorage, KEY, collection, "livestock and plant records");
}

export const inventoryRepository = {
  async listForTank(tankId: string): Promise<TankLifeEntry[]> {
    const collection = await read();
    return collection.items.filter((entry) => entry.tankId === tankId);
  },
  async create(entry: TankLifeEntry): Promise<void> {
    const collection = await read();
    if (collection.items.some((item) => item.id === entry.id)) throw new Error("This inventory entry already exists.");
    await write({ ...collection, items: [...collection.items, entry] });
  },
  async update(entry: TankLifeEntry): Promise<void> {
    const collection = await read();
    if (!collection.items.some((item) => item.id === entry.id)) throw new Error("This inventory entry could not be found.");
    await write({ ...collection, items: collection.items.map((item) => item.id === entry.id ? entry : item) });
  },
  async remove(id: string): Promise<void> {
    const collection = await read();
    await write({ ...collection, items: collection.items.filter((item) => item.id !== id) });
  }
};
