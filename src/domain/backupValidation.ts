import type { MaintenanceTask, Tank, TankLifeEntry, WaterTest } from "./types";

export type TankmateBackup = {
  format: "tankmate-local-backup";
  schemaVersion: 1;
  exportedAt: string;
  appData: {
    tanks: Tank[];
    waterTests: WaterTest[];
    careTasks: MaintenanceTask[];
    inventory: TankLifeEntry[];
  };
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const isText = (value: unknown, max = 5000): value is string =>
  typeof value === "string" && value.trim().length > 0 && value.length <= max;
const isOptionalText = (value: unknown, max = 5000) =>
  value === undefined || (typeof value === "string" && value.length <= max);
const isDate = (value: unknown): value is string => {
  if (typeof value !== "string" || value.length === 0 || !Number.isFinite(Date.parse(value))) return false;
  // Date-only values must be real calendar dates; Date.parse alone normalizes
  // impossible dates such as February 30 into a date in the following month.
  const dateOnly = /^(\\d{4})-(\\d{2})-(\\d{2})$/.exec(value);
  if (!dateOnly) return /^\\d{4}-\\d{2}-\\d{2}T/.test(value);
  const year = Number(dateOnly[1]);
  const month = Number(dateOnly[2]);
  const day = Number(dateOnly[3]);
  const normalized = new Date(Date.UTC(year, month - 1, day));
  return normalized.getUTCFullYear() === year &&
    normalized.getUTCMonth() === month - 1 &&
    normalized.getUTCDate() === day;
};
const isPositiveNumber = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value) && value > 0;
const hasIdAndTank = (value: unknown): value is Record<string, unknown> =>
  isRecord(value) && isText(value.id, 160) && isText(value.tankId, 160);
const uniqueIds = (items: unknown[]) => {
  const ids = items.map((item) => isRecord(item) ? item.id : undefined);
  return ids.every((id) => typeof id === "string") && new Set(ids).size === ids.length;
};

function validTank(value: unknown): value is Tank {
  if (!isRecord(value)) return false;
  return isText(value.id, 160) && isText(value.name, 60) &&
    isPositiveNumber(value.volumeValue) &&
    (value.volumeUnit === "L" || value.volumeUnit === "US_GAL") &&
    (value.type === "freshwater" || value.type === "planted") &&
    isDate(value.setupDate) && isDate(value.createdAt) && isDate(value.updatedAt) &&
    (value.archivedAt === undefined || isDate(value.archivedAt)) &&
    isOptionalText(value.notes, 5000);
}

function validWaterTest(value: unknown): value is WaterTest {
  if (!hasIdAndTank(value)) return false;
  const numeric = ["ph", "ammoniaMgL", "nitriteMgL", "nitrateMgL", "temperatureC"] as const;
  if (!isDate(value.testedAt) || !isDate(value.createdAt) || !isOptionalText(value.notes, 5000)) return false;
  for (const field of numeric) {
    const number = value[field];
    if (number !== undefined && (typeof number !== "number" || !Number.isFinite(number) || number < 0)) return false;
  }
  return (value.ph === undefined || (typeof value.ph === "number" && value.ph <= 14)) &&
    (value.temperatureC === undefined || (typeof value.temperatureC === "number" && value.temperatureC >= -5));
}

function validTask(value: unknown): value is MaintenanceTask {
  return hasIdAndTank(value) && isText(value.title, 120) &&
    ["water_change", "filter", "fertilizer", "testing", "other"].includes(String(value.category)) &&
    isDate(value.dueAt) && (value.completedAt === undefined || isDate(value.completedAt)) &&
    isOptionalText(value.notes, 5000);
}

function validInventory(value: unknown): value is TankLifeEntry {
  return hasIdAndTank(value) && (value.kind === "livestock" || value.kind === "plant") &&
    isText(value.name, 120) && Number.isInteger(value.quantity) &&
    typeof value.quantity === "number" && value.quantity > 0 &&
    isDate(value.createdAt) && isOptionalText(value.notes, 5000);
}

/**
 * Validates the complete backup before any storage write is attempted.
 * This function is intentionally pure so malformed input cannot partially
 * overwrite a keeper's existing local records.
 */
export function validateTankmateBackup(input: unknown): TankmateBackup {
  if (!isRecord(input) || input.format !== "tankmate-local-backup" ||
      input.schemaVersion !== 1 || !isDate(input.exportedAt) || !isRecord(input.appData)) {
    throw new Error("This is not a supported Tankmate backup file.");
  }

  const { tanks, waterTests, careTasks, inventory } = input.appData;
  if (!Array.isArray(tanks) || !Array.isArray(waterTests) ||
      !Array.isArray(careTasks) || !Array.isArray(inventory)) {
    throw new Error("The backup is incomplete. It must contain all four record collections.");
  }

  if (tanks.length > 500 || waterTests.length > 20000 ||
      careTasks.length > 10000 || inventory.length > 10000) {
    throw new Error("This backup exceeds the supported record limits.");
  }

  if (!uniqueIds(tanks) || !uniqueIds(waterTests) ||
      !uniqueIds(careTasks) || !uniqueIds(inventory)) {
    throw new Error("The backup contains duplicate or invalid record identifiers.");
  }

  if (!tanks.every(validTank) || !waterTests.every(validWaterTest) ||
      !careTasks.every(validTask) || !inventory.every(validInventory)) {
    throw new Error("Some backup records are invalid or incomplete. No data has been changed.");
  }

  const tankIds = new Set(tanks.map((tank) => tank.id));
  const allRelated = [...waterTests, ...careTasks, ...inventory];
  if (allRelated.some((record) => !tankIds.has(record.tankId as string))) {
    throw new Error("Some journal, care, or inventory entries refer to a tank that is missing from this backup.");
  }

  return input as unknown as TankmateBackup;
}

export function parseTankmateBackup(json: string): TankmateBackup {
  if (typeof json !== "string" || json.length > 10_000_000) {
    throw new Error("The backup text is empty or larger than the 10 MB safety limit.");
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(json);
  } catch {
    throw new Error("The backup text is not valid JSON.");
  }
  return validateTankmateBackup(parsed);
}
