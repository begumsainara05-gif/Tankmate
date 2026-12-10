import AsyncStorage from "@react-native-async-storage/async-storage";
import type { WaterTest } from "@/domain/types";
import { isValidWaterTestRecord } from "@/domain/backupValidation";
import { parseVersionedCollection, writeVersionedCollection, type VersionedCollection } from "@/data/versionedCollection";

const KEY = "@tankmate/water-tests";
const VERSION = 1;
type Collection = VersionedCollection<WaterTest>;

async function read(): Promise<Collection> {
  return parseVersionedCollection(await AsyncStorage.getItem(KEY), VERSION, isValidWaterTestRecord, "water journal");
}
async function write(collection: Collection): Promise<void> {
  await writeVersionedCollection(AsyncStorage, KEY, collection, "water journal");
}

export const waterTestRepository = {
  async listForTank(tankId: string): Promise<WaterTest[]> {
    const collection = await read();
    return collection.items.filter((item) => item.tankId === tankId).sort((a, b) => b.testedAt.localeCompare(a.testedAt));
  },
  async create(test: WaterTest): Promise<void> {
    const collection = await read();
    if (collection.items.some((item) => item.id === test.id)) throw new Error("This test entry already exists.");
    await write({ ...collection, items: [...collection.items, test] });
  },
  async update(test: WaterTest): Promise<void> {
    const collection = await read();
    if (!collection.items.some((item) => item.id === test.id)) throw new Error("This test entry could not be found.");
    await write({ ...collection, items: collection.items.map((item) => item.id === test.id ? test : item) });
  },
  async remove(id: string): Promise<void> {
    const collection = await read();
    await write({ ...collection, items: collection.items.filter((item) => item.id !== id) });
  }
};
