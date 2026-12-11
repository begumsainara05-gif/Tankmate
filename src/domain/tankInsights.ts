import type { MaintenanceTask, TankLifeEntry, WaterTest } from "./types.ts";

export type TankOverviewMetrics = {
  waterTestCount: number;
  latestTest: WaterTest | null;
  recordedMeasurements: number;
  openTaskCount: number;
  overdueTaskCount: number;
  completedTaskCount: number;
  livestockUnits: number;
  plantUnits: number;
  inventoryEntryCount: number;
  latestTestAgeDays: number | null;
};

/**
 * Derive a neutral, tank-scoped snapshot from saved records.
 * This intentionally reports records and reminders, never an aquarium-health score.
 */
export function buildTankOverviewMetrics(
  tankId: string,
  tests: readonly WaterTest[],
  tasks: readonly MaintenanceTask[],
  inventory: readonly TankLifeEntry[],
  now = Date.now()
): TankOverviewMetrics {
  const tankTests = tests
    .filter((test) => {
      const timestamp = Date.parse(test.testedAt);
      return test.tankId === tankId && Number.isFinite(timestamp) && timestamp <= now;
    })
    .sort((a, b) => Date.parse(b.testedAt) - Date.parse(a.testedAt));
  const tankTasks = tasks.filter((task) => task.tankId === tankId);
  const tankInventory = inventory.filter((entry) => entry.tankId === tankId);
  const latestTest = tankTests[0] ?? null;
  const latestValues = latestTest ? [
    latestTest.ph, latestTest.ammoniaMgL, latestTest.nitriteMgL,
    latestTest.nitrateMgL, latestTest.temperatureC, latestTest.ghDgh,
    latestTest.khDkh, latestTest.chlorineMgL, latestTest.salinityPpt,
    latestTest.specificGravity
  ] : [];
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  const openTasks = tankTasks.filter((task) => !task.completedAt);
  const overdueTaskCount = openTasks.filter((task) => {
    const due = Date.parse(task.dueAt);
    return Number.isFinite(due) && due < today.getTime();
  }).length;
  const latestTime = latestTest ? Date.parse(latestTest.testedAt) : Number.NaN;

  return {
    waterTestCount: tankTests.length,
    latestTest,
    recordedMeasurements: latestValues.filter((value) => value !== undefined).length,
    openTaskCount: openTasks.length,
    overdueTaskCount,
    completedTaskCount: tankTasks.length - openTasks.length,
    livestockUnits: tankInventory.filter((entry) => entry.kind === "livestock").reduce((sum, entry) => sum + entry.quantity, 0),
    plantUnits: tankInventory.filter((entry) => entry.kind === "plant").reduce((sum, entry) => sum + entry.quantity, 0),
    inventoryEntryCount: tankInventory.length,
    latestTestAgeDays: Number.isFinite(latestTime)
      ? Math.max(0, Math.floor((now - latestTime) / 86_400_000))
      : null
  };
}

export type WaterMetricKey =
  | "ph" | "ammoniaMgL" | "nitriteMgL" | "nitrateMgL"
  | "temperatureC" | "ghDgh" | "khDkh" | "chlorineMgL"
  | "salinityPpt" | "specificGravity";

export type WaterTrendPoint = { id: string; date: string; value: number };

/**
 * Build chronological points for one metric. Missing readings are omitted (never
 * converted to zero); invalid dates and non-finite values are ignored.
 */
export function buildWaterTrendPoints(
  tests: readonly WaterTest[],
  metric: WaterMetricKey,
  rangeDays: 7 | 30 | null,
  now = Date.now(),
  limit = 30,
  transform: (value: number) => number = (value) => value
): WaterTrendPoint[] {
  const rangeStart = rangeDays === null ? Number.NEGATIVE_INFINITY : now - rangeDays * 86_400_000;
  return tests
    .filter((test) => {
      const timestamp = Date.parse(test.testedAt);
      const value = test[metric];
      return Number.isFinite(timestamp) && timestamp <= now &&
        timestamp >= rangeStart && typeof value === "number" && Number.isFinite(value);
    })
    .sort((a, b) => Date.parse(a.testedAt) - Date.parse(b.testedAt))
    .slice(-Math.max(1, Math.floor(limit)))
    .map((test) => ({
      id: test.id,
      date: test.testedAt,
      value: transform(test[metric] as number)
    }))
    .filter((point) => Number.isFinite(point.value));
}
