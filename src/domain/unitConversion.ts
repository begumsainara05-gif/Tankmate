export type UnitSystem = "metric" | "imperial";
export type VolumeUnit = "L" | "US_GAL";
export type TemperatureUnit = "C" | "F";

export const litresToUsGallons = (litres: number): number => litres / 3.785411784;
export const usGallonsToLitres = (gallons: number): number => gallons * 3.785411784;
export const celsiusToFahrenheit = (celsius: number): number => (celsius * 9) / 5 + 32;
export const fahrenheitToCelsius = (fahrenheit: number): number => ((fahrenheit - 32) * 5) / 9;

export function convertVolume(value: number, from: VolumeUnit, to: VolumeUnit): number {
  if (from === to) return value;
  return from === "L" ? litresToUsGallons(value) : usGallonsToLitres(value);
}
export function convertTemperature(value: number, from: TemperatureUnit, to: TemperatureUnit): number {
  if (from === to) return value;
  return from === "C" ? celsiusToFahrenheit(value) : fahrenheitToCelsius(value);
}
export function preferredVolumeUnit(system: UnitSystem): VolumeUnit {
  return system === "metric" ? "L" : "US_GAL";
}
export function preferredTemperatureUnit(system: UnitSystem): TemperatureUnit {
  return system === "metric" ? "C" : "F";
}
export function formatMeasurement(value: number | undefined, unit: string, digits = 1): string {
  return value === undefined ? "—" : Number(value.toFixed(digits)) + (unit ? " " + unit : "");
}

export const centimetresToInches = (centimetres: number): number => centimetres / 2.54;
export const inchesToCentimetres = (inches: number): number => inches * 2.54;
