import assert from "node:assert/strict";
import { createAsyncOperationQueue } from "../src/domain/asyncOperationQueue.ts";

const queue = createAsyncOperationQueue();
const order = [];
let releaseFirst;
const firstGate = new Promise((resolve) => { releaseFirst = resolve; });
const first = queue.run(async () => {
  order.push("first-start");
  await firstGate;
  order.push("first-end");
  return 1;
});
const second = queue.run(async () => {
  order.push("second");
  return 2;
});
await Promise.resolve();
assert.deepEqual(order, ["first-start"], "A later operation must wait for the active operation");
releaseFirst();
assert.deepEqual(await Promise.all([first, second]), [1, 2]);
assert.deepEqual(order, ["first-start", "first-end", "second"], "Operations must preserve invocation order");

const failure = queue.run(async () => { throw new Error("expected failure"); });
const recovery = queue.run(async () => "recovered");
await assert.rejects(failure, /expected failure/);
assert.equal(await recovery, "recovered", "A rejected operation must not poison future queue work");
console.log("Async operation queue ordering and failure recovery tests passed.");
