import type { Tank } from "./types";

export function assertTankCanBeEdited(tank: Tank | null): asserts tank is Tank {
  if (!tank) throw new Error("This aquarium could not be found. Refresh your tank list and try again.");
  if (tank.archivedAt) throw new Error("This aquarium is archived. Restore it before editing its details.");
}

export function assertTankCanBeArchived(tank: Tank | null): asserts tank is Tank {
  if (!tank) throw new Error("This aquarium could not be found. Refresh your tank list and try again.");
  if (tank.archivedAt) throw new Error("This aquarium is already archived.");
}

export function assertTankCanBeRestored(tank: Tank | null): asserts tank is Tank {
  if (!tank || !tank.archivedAt) throw new Error("This archived aquarium could not be found.");
}
