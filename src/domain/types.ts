export type TankType = "freshwater" | "planted";

export type Tank = {
  id: string;
  name: string;
  volumeValue: number;
  volumeUnit: "L" | "US_GAL";
  type: TankType;
  setupDate: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  archivedAt?: string;
};

export type WaterTest = {
  id: string;
  tankId: string;
  testedAt: string;
  ph?: number;
  ammoniaMgL?: number;
  nitriteMgL?: number;
  nitrateMgL?: number;
  temperatureC?: number;
  ghDgh?: number;
  khDkh?: number;
  chlorineMgL?: number;
  notes?: string;
  /** Optional keeper-entered care notes; not verified species guidance. */
  species?: string;
  food?: string;
  habitat?: string;
  feedingFrequency?: string;
  createdAt: string;
};

export type MaintenanceTask = {
  id: string;
  tankId: string;
  title: string;
  category: "water_change" | "filter" | "fertilizer" | "testing" | "feeding" | "lighting" | "plant_trim" | "livestock_check" | "glass_clean" | "substrate_clean" | "equipment_check" | "other";
  dueAt: string;
  completedAt?: string;
  notes?: string;
};

export type TankLifeEntry = {
  id: string;
  tankId: string;
  kind: "livestock" | "plant";
  name: string;
  quantity: number;
  notes?: string;
  /** Keeper-entered livestock details; these are notes, not verified care advice. */
  species?: string;
  food?: string;
  habitat?: string;
  feedingFrequency?: string;
  adultSize?: string;
  temperament?: string;
  tankZone?: string;
  waterTemperature?: string;
  phRange?: string;
  minimumTankVolume?: string;
  /** Optional plant classification entered by the keeper. */
  plantGroup?: string;
  placement?: string;
  lightLevel?: string;
  createdAt: string;
};
