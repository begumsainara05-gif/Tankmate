import assert from "node:assert/strict";
import { buildCareReminderPlan } from "../src/domain/careReminders.ts";

const tank = (id, name, archivedAt) => ({
  id, name, volumeValue: 60, volumeUnit: "L", type: "freshwater",
  setupDate: "2026-01-01", createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z", archivedAt
});
const task = (id, tankId, dueAt, completedAt) => ({
  id, tankId, title: "Check filter", category: "filter", dueAt, completedAt
});

const now = new Date("2026-12-12T07:00:00.000Z");
const tomorrow = new Date(now);
tomorrow.setDate(tomorrow.getDate() + 1);
const yesterday = new Date(now);
yesterday.setDate(yesterday.getDate() - 1);

const plan = buildCareReminderPlan([
  task("tomorrow", "tank-a", tomorrow.toISOString()),
  task("today-past", "tank-a", yesterday.toISOString()),
  task("completed", "tank-a", tomorrow.toISOString(), now.toISOString()),
  task("archived-tank", "tank-archived", tomorrow.toISOString()),
  task("unknown-tank", "missing", tomorrow.toISOString()),
  task("invalid-date", "tank-a", "not-a-date")
], [tank("tank-a", "Living room"), tank("tank-archived", "Old tank", now.toISOString())], now);

assert.equal(plan.length, 1);
assert.equal(plan[0].taskId, "tomorrow");
assert.equal(plan[0].tankName, "Living room");
assert.equal(plan[0].triggerAt.getHours(), 9);
assert.equal(plan[0].triggerAt.getMinutes(), 0);
assert.ok(plan[0].triggerAt.getTime() > now.getTime());

const manyTasks = Array.from({ length: 70 }, (_, index) =>
  task("task-" + index, "tank-a", new Date(now.getTime() + (index + 1) * 86400000).toISOString())
);
assert.equal(buildCareReminderPlan(manyTasks, [tank("tank-a", "Living room")], now).length, 50);
assert.deepEqual(buildCareReminderPlan([], [tank("tank-a", "Living room")], now), []);
console.log("Care reminder planning tests passed.");
