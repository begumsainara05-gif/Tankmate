/** Strict calendar-date checks; Date.parse alone normalizes impossible dates. */
export function isValidDateOnly(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const match = /^(\\d{4})-(\\d{2})-(\\d{2})$/.exec(value);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1000 || month < 1 || month > 12 || day < 1 || day > 31) return false;
  const normalized = new Date(Date.UTC(year, month - 1, day));
  return normalized.getUTCFullYear() === year &&
    normalized.getUTCMonth() === month - 1 &&
    normalized.getUTCDate() === day;
}

export function isValidIsoDateTime(value: unknown): value is string {
  if (typeof value !== "string" || !/^\\d{4}-\\d{2}-\\d{2}T/.test(value)) return false;
  const datePart = value.slice(0, 10);
  return isValidDateOnly(datePart) && Number.isFinite(Date.parse(value));
}

export function isValidDateOrDateTime(value: unknown): value is string {
  return isValidDateOnly(value) || isValidIsoDateTime(value);
}
