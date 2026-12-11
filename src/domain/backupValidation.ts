import type { MaintenanceTask, Tank, TankLifeEntry, WaterTest } from "./types";
import { isValidDateOrDateTime } from "./dateValidation.ts";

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
const hasOnlyKeys = (value: Record<string, unknown>, allowed: readonly string[]) =>
  Object.keys(value).every((key) => allowed.includes(key));
const isText = (value: unknown, max = 5000): value is string =>
  typeof value === "string" && value.trim().length > 0 && value.length <= max;
const isOptionalText = (value: unknown, max = 5000) =>
  value === undefined || (typeof value === "string" && value.length <= max);
const isDate = isValidDateOrDateTime;
const isPositiveNumber = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value) && value > 0;
const hasIdAndTank = (value: unknown): value is Record<string, unknown> =>
  isRecord(value) && isText(value.id, 160) && isText(value.tankId, 160);
const uniqueIds = (items: unknown[]) => {
  const ids = items.map((item) => isRecord(item) ? item.id : undefined);
  return ids.every((id) => typeof id === "string") && new Set(ids).size === ids.length;
};

export function isValidTankRecord(value: unknown): value is Tank {
  if (!isRecord(value) || !hasOnlyKeys(value, ["id", "name", "volumeValue", "volumeUnit", "type", "setupDate", "notes", "createdAt", "updatedAt", "archivedAt"])) return false;
  return isText(value.id, 160) && isText(value.name, 60) &&
    isPositiveNumber(value.volumeValue) &&
    (value.volumeUnit === "L" || value.volumeUnit === "US_GAL") &&
    (["freshwater", "planted", "brackish", "marine"].includes(String(value.type))) &&
    isDate(value.setupDate) && isDate(value.createdAt) && isDate(value.updatedAt) &&
    (value.archivedAt === undefined || isDate(value.archivedAt)) &&
    isOptionalText(value.notes, 5000);
}

export function isValidWaterTestRecord(value: unknown): value is WaterTest {
  if (!hasIdAndTank(value) || !hasOnlyKeys(value, ["id", "tankId", "testedAt", "ph", "ammoniaMgL", "nitriteMgL", "nitrateMgL", "temperatureC", "ghDgh", "khDkh", "chlorineMgL", "salinityPpt", "specificGravity", "notes", "createdAt"])) return false;
  const numeric = ["ph", "ammoniaMgL", "nitriteMgL", "nitrateMgL", "temperatureC", "ghDgh", "khDkh", "chlorineMgL", "salinityPpt", "specificGravity"] as const;
  if (!isDate(value.testedAt) || !isDate(value.createdAt) || !isOptionalText(value.notes, 5000)) return false;
  for (const field of numeric) {
    const number = value[field];
    if (number !== undefined && (typeof number !== "number" || !Number.isFinite(number) || number < 0)) return false;
  }
  return (value.ph === undefined || (typeof value.ph === "number" && value.ph <= 14)) &&
    (value.temperatureC === undefined || (typeof value.temperatureC === "number" && value.temperatureC >= -5)) &&
    (value.salinityPpt === undefined || (typeof value.salinityPpt === "number" && value.salinityPpt <= 50)) &&
    (value.specificGravity === undefined || (typeof value.specificGravity === "number" && value.specificGravity >= 0.9 && value.specificGravity <= 1.1));
}

export function isValidMaintenanceTaskRecord(value: unknown): value is MaintenanceTask {
  return hasIdAndTank(value) && hasOnlyKeys(value, ["id", "tankId", "title", "category", "dueAt", "completedAt", "notes"]) && isText(value.title, 120) &&
    ["water_change", "filter", "fertilizer", "testing", "feeding", "lighting", "plant_trim", "livestock_check", "glass_clean", "substrate_clean", "equipment_check", "other"].includes(String(value.category)) &&
    isDate(value.dueAt) && (value.completedAt === undefined || isDate(value.completedAt)) &&
    isOptionalText(value.notes, 5000);
}

export function isValidInventoryRecord(value: unknown): value is TankLifeEntry {
  if (!hasIdAndTank(value) || !hasOnlyKeys(value, ["id", "tankId", "kind", "name", "quantity", "notes", "speciesId", "species", "food", "habitat", "feedingFrequency", "adultSize", "temperament", "tankZone", "waterTemperature", "phRange", "minimumTankVolume", "plantGroup", "placement", "lightLevel", "createdAt"])) return false;
  if (value.kind !== "livestock" && value.kind !== "plant") return false;

  // Keep livestock-only and plant-only metadata attached to the correct record
  // type. This prevents malformed imports from silently mixing unrelated fields.
  const livestockFields = ["speciesId", "species", "food", "habitat", "feedingFrequency", "adultSize", "temperament", "tankZone", "waterTemperature", "phRange", "minimumTankVolume"];
  const plantFields = ["plantGroup", "placement", "lightLevel"];
  const hasLivestockFields = livestockFields.some((field) => value[field] !== undefined);
  const hasPlantFields = plantFields.some((field) => value[field] !== undefined);
  if ((value.kind === "livestock" && hasPlantFields) || (value.kind === "plant" && hasLivestockFields)) return false;

  return isText(value.name, 120) && Number.isInteger(value.quantity) &&
    typeof value.quantity === "number" && value.quantity > 0 &&
    isDate(value.createdAt) && isOptionalText(value.notes, 5000) &&
    (value.speciesId === undefined || (typeof value.speciesId === "string" && (/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value.speciesId) || /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.speciesId)))) &&
    isOptionalText(value.species, 160) && isOptionalText(value.food, 1000) &&
    isOptionalText(value.habitat, 1000) && isOptionalText(value.feedingFrequency, 300) &&
    isOptionalText(value.adultSize, 160) && isOptionalText(value.temperament, 160) &&
    isOptionalText(value.tankZone, 160) && isOptionalText(value.waterTemperature, 160) &&
    isOptionalText(value.phRange, 160) && isOptionalText(value.minimumTankVolume, 160) &&
    isOptionalText(value.plantGroup, 120) && isOptionalText(value.placement, 120) &&
    isOptionalText(value.lightLevel, 120);
}

/**
 * Validates the complete backup before any storage write is attempted.
 * This function is intentionally pure so malformed input cannot partially
 * overwrite a keeper's existing local records.
 */
export function validateTankmateBackup(input: unknown): TankmateBackup {
  if (!isRecord(input) || !hasOnlyKeys(input, ["format", "schemaVersion", "exportedAt", "appData"]) || input.format !== "tankmate-local-backup" ||
      input.schemaVersion !== 1 || !isDate(input.exportedAt) || !isRecord(input.appData) ||
      !hasOnlyKeys(input.appData, ["tanks", "waterTests", "careTasks", "inventory"])) {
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

  if (!tanks.every(isValidTankRecord) || !waterTests.every(isValidWaterTestRecord) ||
      !careTasks.every(isValidMaintenanceTaskRecord) || !inventory.every(isValidInventoryRecord)) {
    throw new Error("Some backup records are invalid or incomplete. No data has been changed.");
  }

  const tanksById = new Map(tanks.map((tank) => [tank.id, tank]));
  const allRelated = [...waterTests, ...careTasks, ...inventory];
  if (allRelated.some((record) => !tanksById.has(record.tankId as string))) {
    throw new Error("Some journal, care, or inventory entries refer to a tank that is missing from this backup.");
  }

  // Salinity and specific gravity are meaningful for brackish/marine systems;
  // don't let a backup silently attach those readings to a freshwater tank.
  const incompatibleSalinityTest = waterTests.some((test) => {
    const hasSalinity = test.salinityPpt !== undefined || test.specificGravity !== undefined;
    if (!hasSalinity) return false;
    const tank = tanksById.get(test.tankId);
    return !tank || (tank.type !== "brackish" && tank.type !== "marine");
  });
  if (incompatibleSalinityTest) {
    throw new Error("A salinity or specific-gravity reading is attached to a freshwater tank. Check the tank type and its water-test records.");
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
