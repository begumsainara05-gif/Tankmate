import type { Tank } from "./types";

export function assertTankReferenceExists(
  tankId: string,
  tanks: readonly Pick<Tank, "id" | "archivedAt">[]
): void {
  if (!tanks.some((tank) => tank.id === tankId && !tank.archivedAt)) {
    throw new Error("This record needs an active aquarium. The selected aquarium may be archived or no longer exist.");
  }
}
