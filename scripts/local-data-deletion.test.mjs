import assert from "node:assert/strict";
import { deleteTankmateLocalData, TANKMATE_STORAGE_KEYS } from "../src/domain/localDataDeletion.ts";
import { withStorageLock } from "../src/domain/storageLock.ts";

function createAdapter(store) {
  return {
    async multiRemove(keys) {
      for (const key of keys) store.delete(key);
    },
    async multiGet(keys) {
      return keys.map((key) => [key, store.get(key) ?? null]);
    }
  };
}

// Success removes only Tankmate-owned keys and preserves unrelated app data.
const store = new Map(TANKMATE_STORAGE_KEYS.map((key) => [key, "saved"]));
store.set("@another-app/data", "keep");
await deleteTankmateLocalData(createAdapter(store));
assert.deepEqual([...store.keys()], ["@another-app/data"]);

// A partial remove must be detected.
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
  /could not be verified as deleted/
);

// Missing verification results are not silently treated as successful deletion.
const incompleteResultAdapter = {
  async multiRemove() {},
  async multiGet(keys) {
    return keys.slice(0, -1).map((key) => [key, null]);
  }
};
await assert.rejects(
  deleteTankmateLocalData(incompleteResultAdapter),
  /could not be verified as deleted/
);

// A storage error is surfaced and must not poison the shared operation queue.
const failingAdapter = {
  async multiRemove() { throw new Error("simulated storage failure"); },
  async multiGet(keys) { return keys.map((key) => [key, null]); }
};
await assert.rejects(deleteTankmateLocalData(failingAdapter), /simulated storage failure/);

const recoveryStore = new Map(TANKMATE_STORAGE_KEYS.map((key) => [key, "saved"]));
await deleteTankmateLocalData(createAdapter(recoveryStore));
assert.equal(recoveryStore.size, 0);


// Deletion must wait behind a previously queued collection operation.
const orderedStore = new Map(TANKMATE_STORAGE_KEYS.map((key) => [key, "saved"]));
const order = [];
let releaseQueuedWrite;
const queuedWriteGate = new Promise((resolve) => { releaseQueuedWrite = resolve; });
const queuedWrite = withStorageLock(async () => {
  order.push("write-start");
  await queuedWriteGate;
  order.push("write-finish");
});
const queuedDeletion = deleteTankmateLocalData(createAdapter(orderedStore)).then(() => {
  order.push("delete-finish");
});
await Promise.resolve();
assert.deepEqual(order, ["write-start"]);
releaseQueuedWrite();
await Promise.all([queuedWrite, queuedDeletion]);
assert.deepEqual(order, ["write-start", "write-finish", "delete-finish"]);
assert.equal(orderedStore.size, 0);

console.log("Local data deletion tests passed.");
