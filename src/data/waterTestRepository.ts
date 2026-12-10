import AsyncStorage from "@react-native-async-storage/async-storage";
import type { WaterTest } from "@/domain/types";

const KEY = "@tankmate/water-tests";
const VERSION = 1;
type Collection = { version: number; items: WaterTest[] };

async function read(): Promise<Collection> {
  const raw = await AsyncStorage.getItem(KEY);
  if (raw === null) return { version: VERSION, items: [] };
  try {
    const value: unknown = JSON.parse(raw);
    if (typeof value !== "object" || value === null || !("version" in value) || !("items" in value) || !Array.isArray(value.items)) throw new Error("Invalid data");
    const collection = value as Collection;
    if (collection.version !== VERSION) throw new Error("Unsupported version");
    return collection;
  } catch {
    throw new Error("Your saved water journal could not be read. The original data has been left untouched.");
  }
}

export const waterTestRepository = {
  async listForTank(tankId: string): Promise<WaterTest[]> {
    const collection = await read();
    return collection.items.filter((item) => item.tankId === tankId).sort((a,b) => b.testedAt.localeCompare(a.testedAt));
  },
  async create(test: WaterTest): Promise<void> {
    const collection = await read();
    if (collection.items.some((item) => item.id === test.id)) throw new Error("This test entry already exists.");
    await AsyncStorage.setItem(KEY, JSON.stringify({ ...collection, items: [...collection.items, test] }));
  },
  async update(test: WaterTest): Promise<void> {
    const collection = await read();
    if (!collection.items.some((item) => item.id === test.id)) throw new Error("This test entry could not be found.");
    await AsyncStorage.setItem(KEY, JSON.stringify({ ...collection, items: collection.items.map((item) => item.id === test.id ? test : item) }));
  },
  async remove(id: string): Promise<void> {
    const collection = await read();
    await AsyncStorage.setItem(KEY, JSON.stringify({ ...collection, items: collection.items.filter((item) => item.id !== id) }));
  }
};