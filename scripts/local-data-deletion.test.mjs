import assert from "node:assert/strict";
import { deleteTankmateLocalData, TANKMATE_STORAGE_KEYS } from "../src/domain/localDataDeletion.ts";

const store = new Map(TANKMATE_STORAGE_KEYS.map((key) => [key, "saved"]));
store.set("@another-app/data", "keep");

const adapter = {
  async multiRemove(keys) {
    for (const key of keys) store.delete(key);
  },
  async multiGet(keys) {
    return keys.map((key) => [key, store.get(key) ?? null]);
  }
};

await deleteTankmateLocalData(adapter);
assert.deepEqual([...store.keys()], ["@another-app/data"], "only Tankmate-owned keys should be removed");

const partialStore = new Map(TANKMATE_STORAGE_KEYS.map((key) => [key, "saved"]));
const partialAdapter = {
  async multiRemove(keys) {
    for (const key of keys.slice(0, 2)) partialStore.delete(key);
  },
  async multiGet(keys) {
    return keys.map((key) => [key, partialStore.get(key) ?? null]);
  }
};
await assert.rejects(
  deleteTankmateLocalData(partialAdapter),
  /Some Tankmate records could not be deleted/
);

// A failed operation must not poison the shared storage queue.
const goodStore = new Map(TANKMATE_STORAGE_KEYS.map((key) => [key, "saved"]));
const goodAdapter = {
  async multiRemove(keys) { for (const key of keys) goodStore.delete(key); },
  async multiGet(keys) { return keys.map((key) => [key, goodStore.get(key) ?? null]); }
};
await deleteTankmateLocalData(goodAdapter);
assert.equal(goodStore.size, 0);

console.log("Local data deletion tests passed.");
