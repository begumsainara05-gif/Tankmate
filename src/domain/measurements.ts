import type { TankType } from "./types.ts";

export type VolumeUnit = "L" | "US_GAL";

export type WaterTestInput = {
  testedAt: string;
  ph?: number;
  ammoniaMgL?: number;
  nitriteMgL?: number;
  nitrateMgL?: number;
  temperatureC?: number;
  ghDgh?: number;
  khDkh?: number;
  chlorineMgL?: number;
  salinityPpt?: number;
  specificGravity?: number;
  notes?: string;
};

export type ValidationIssue = {
  field: keyof WaterTestInput;
  message: string;
};

const numericFields = [
  "ph",
  "ammoniaMgL",
  "nitriteMgL",
  "nitrateMgL",
  "temperatureC",
  "ghDgh",
  "khDkh",
  "chlorineMgL",
  "salinityPpt",
  "specificGravity"
] as const;

/** Reject salinity-only measurements on freshwater tanks at every write boundary. */
export function validateWaterTestForTank(input: WaterTestInput, tankType: TankType, now = Date.now()): ValidationIssue[] {
  const issues = validateWaterTest(input, now);
  if ((tankType === "freshwater" || tankType === "planted") &&
      (input.salinityPpt !== undefined || input.specificGravity !== undefined)) {
    issues.push({
      field: input.salinityPpt !== undefined ? "salinityPpt" : "specificGravity",
      message: "Salinity and specific-gravity readings are only available for brackish or marine tanks."
    });
  }
  return issues;
}

export function validateWaterTest(input: WaterTestInput, now = Date.now()): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const testedAt = input.testedAt ? Date.parse(input.testedAt) : Number.NaN;
  if (!Number.isFinite(testedAt)) {
    issues.push({ field: "testedAt", message: "Enter a valid test date and time." });
  } else if (testedAt > now) {
    issues.push({ field: "testedAt", message: "A water test date cannot be in the future. Check the date and time." });
  }

  for (const field of numericFields) {
    const value = input[field];
    if (value === undefined) continue;
    if (!Number.isFinite(value)) {
      issues.push({ field, message: "Enter a valid number." });
      continue;
    }
    if (value < 0) {
      issues.push({ field, message: "Value cannot be negative." });
    }
  }

  if (input.ph !== undefined && input.ph > 14) {
    issues.push({ field: "ph", message: "pH must be between 0 and 14." });
  }
  if (input.temperatureC !== undefined && input.temperatureC < -5) {
    issues.push({ field: "temperatureC", message: "Check the temperature and unit." });
  }
  if (input.salinityPpt !== undefined && input.salinityPpt > 50) {
    issues.push({ field: "salinityPpt", message: "Salinity must be 50 ppt or lower. Check the test method and unit." });
  }
  if (input.specificGravity !== undefined && (input.specificGravity < 0.9 || input.specificGravity > 1.1)) {
    issues.push({ field: "specificGravity", message: "Specific gravity must be between 0.900 and 1.100. Check the instrument and temperature compensation." });
  }

  return issues;
}