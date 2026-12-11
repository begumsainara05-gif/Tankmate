import type { Tank } from "./types";

export function assertTankReferenceExists(
  tankId: string,
  tanks: readonly Pick<Tank, "id">[]
): void {
  if (!tanks.some((tank) => tank.id === tankId)) {
    throw new Error("This record refers to an aquarium that no longer exists. Choose an existing aquarium and try again.");
  }
}
