import AsyncStorage from "@react-native-async-storage/async-storage";
import type { WaterTest } from "@/domain/types";
import { tankRepository } from "@/data/tankRepository";
import { assertTankReferenceExists } from "@/domain/tankReferences";
import { validateWaterTestForTank } from "@/domain/measurements";
import { isValidWaterTestRecord } from "@/domain/backupValidation";
import { readVersionedCollection, updateVersionedCollection, type VersionedCollection } from "@/data/versionedCollection";

const KEY = "@tankmate/water-tests";
const VERSION = 1;
type Collection = VersionedCollection<WaterTest>;

async function read(): Promise<Collection> {
  return readVersionedCollection(AsyncStorage, KEY, VERSION, isValidWaterTestRecord, "water journal", 20000);
}
function updateCollection(update: (collection: Collection) => Collection): Promise<void> {
  return updateVersionedCollection(AsyncStorage, KEY, VERSION, isValidWaterTestRecord, "water journal", update, 20000);
}

export const waterTestRepository = {
  async listForTank(tankId: string): Promise<WaterTest[]> {
    const collection = await read();
    return collection.items.filter((item) => item.tankId === tankId).sort((a, b) => b.testedAt.localeCompare(a.testedAt));
  },
  async create(test: WaterTest): Promise<void> {
    const tank = await tankRepository.getById(test.tankId);
    assertTankReferenceExists(test.tankId, tank ? [tank] : []);
    const measurementIssues = validateWaterTestForTank(test, tank.type);
    if (measurementIssues.length) throw new Error(measurementIssues[0].message);
    await updateCollection((collection) => {
      if (collection.items.some((item) => item.id === test.id)) throw new Error("This test entry already exists.");
      return { ...collection, items: [...collection.items, test] };
    });
  },
  async update(test: WaterTest): Promise<void> {
    assertTankReferenceExists(test.tankId, [await tankRepository.getById(test.tankId)].filter((tank): tank is NonNullable<typeof tank> => tank !== null));
    await updateCollection((collection) => {
      if (!collection.items.some((item) => item.id === test.id)) throw new Error("This test entry could not be found.");
      return { ...collection, items: collection.items.map((item) => item.id === test.id ? test : item) };
    });
  },
  async remove(id: string): Promise<void> {
    await updateCollection((collection) => ({ ...collection, items: collection.items.filter((item) => item.id !== id) }));
  }
};
