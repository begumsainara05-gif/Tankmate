import type { Tank } from "./types";
import { isValidDateOnly } from "./dateValidation.ts";

export type TankDraft = Pick<
  Tank,
  "name" | "volumeValue" | "volumeUnit" | "type" | "setupDate"
>;

export type TankValidationIssue = {
  field: keyof TankDraft;
  message: string;
};

export function validateTankDraft(draft: TankDraft): TankValidationIssue[] {
  const issues: TankValidationIssue[] = [];

  if (!draft.name.trim()) {
    issues.push({ field: "name", message: "Give your tank a name." });
  } else if (draft.name.trim().length > 60) {
    issues.push({ field: "name", message: "Tank names must be 60 characters or fewer." });
  }

  if (!Number.isFinite(draft.volumeValue) || draft.volumeValue <= 0) {
    issues.push({ field: "volumeValue", message: "Enter a tank volume greater than zero." });
  }

  if (!["L", "US_GAL"].includes(draft.volumeUnit)) {
    issues.push({ field: "volumeUnit", message: "Choose a supported volume unit." });
  }

  if (!["freshwater", "planted", "brackish", "marine"].includes(draft.type)) {
    issues.push({ field: "type", message: "Choose freshwater, planted freshwater, brackish or marine." });
  }

  if (!isValidDateOnly(draft.setupDate)) {
    issues.push({ field: "setupDate", message: "Enter a valid setup date." });
  }

  return issues;
}