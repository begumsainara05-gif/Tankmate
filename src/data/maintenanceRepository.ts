import AsyncStorage from "@react-native-async-storage/async-storage";
import type { MaintenanceTask } from "@/domain/types";

const KEY = "@tankmate/maintenance";
const VERSION = 1;
type Collection = { version: number; items: MaintenanceTask[] };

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
    throw new Error("Your saved care schedule could not be read. The original data has been left untouched.");
  }
}

export const maintenanceRepository = {
  async listForTank(tankId: string): Promise<MaintenanceTask[]> {
    const collection = await read();
    return collection.items.filter((task) => task.tankId === tankId).sort((a,b) => a.dueAt.localeCompare(b.dueAt));
  },
  async create(task: MaintenanceTask): Promise<void> {
    const collection = await read();
    if (collection.items.some((item) => item.id === task.id)) throw new Error("This task already exists.");
    await AsyncStorage.setItem(KEY, JSON.stringify({ ...collection, items: [...collection.items, task] }));
  },
  async update(task: MaintenanceTask): Promise<void> {
    const collection = await read();
    if (!collection.items.some((item) => item.id === task.id)) throw new Error("This task could not be found.");
    await AsyncStorage.setItem(KEY, JSON.stringify({ ...collection, items: collection.items.map((item) => item.id === task.id ? task : item) }));
  },
  async remove(id: string): Promise<void> {
    const collection = await read();
    await AsyncStorage.setItem(KEY, JSON.stringify({ ...collection, items: collection.items.filter((item) => item.id !== id) }));
  }
};