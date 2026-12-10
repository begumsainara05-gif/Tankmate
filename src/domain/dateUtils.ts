import { isValidDateOnly } from "./dateValidation.ts";

/** Returns a calendar key in the device's local timezone. */
export function localDateKey(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Adds calendar days without converting through UTC. */
export function addLocalDays(date: Date, days: number): Date {
  const result = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12);
  result.setDate(result.getDate() + days);
  return result;
}

/** Parses YYYY-MM-DD at local noon, avoiding UTC date-only parsing shifts. */
export function parseLocalDateOnly(value: string): Date | null {
  if (!isValidDateOnly(value)) return null;
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day, 12);
}

/** Converts a stored date or timestamp to the local calendar date used by forms. */
export function dateInputValue(value: string): string {
  if (isValidDateOnly(value)) return value;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) ? localDateKey(date) : value.slice(0, 10);
}

/** Formats date-only values as local calendar dates; timestamps use device locale. */
export function formatLocalDate(value: string): string {
  const date = isValidDateOnly(value) ? parseLocalDateOnly(value) : new Date(value);
  return date && Number.isFinite(date.getTime())
    ? date.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })
    : value;
}
