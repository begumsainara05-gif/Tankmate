import AsyncStorage from "@react-native-async-storage/async-storage";
import type { TankLifeEntry } from "@/domain/types";

const KEY = "@tankmate/tank-life";
const VERSION = 1;
type Collection = { version: number; items: TankLifeEntry[] };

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
    throw new Error("Your livestock and plant records could not be read. The original data has been left untouched.");
  }
}

export const inventoryRepository = {
  async listForTank(tankId: string): Promise<TankLifeEntry[]> {
    const collection = await read();
    return collection.items.filter((entry) => entry.tankId === tankId);
  },
  async create(entry: TankLifeEntry): Promise<void> {
    const collection = await read();
    if (collection.items.some((item) => item.id === entry.id)) throw new Error("This inventory entry already exists.");
    await AsyncStorage.setItem(KEY, JSON.stringify({ ...collection, items: [...collection.items, entry] }));
  },
  async update(entry: TankLifeEntry): Promise<void> {
    const collection = await read();
    if (!collection.items.some((item) => item.id === entry.id)) throw new Error("This inventory entry could not be found.");
    await AsyncStorage.setItem(KEY, JSON.stringify({ ...collection, items: collection.items.map((item) => item.id === entry.id ? entry : item) }));
  },
  async remove(id: string): Promise<void> {
    const collection = await read();
    await AsyncStorage.setItem(KEY, JSON.stringify({ ...collection, items: collection.items.filter((item) => item.id !== id) }));
  }
};
