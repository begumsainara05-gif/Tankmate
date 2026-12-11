export type PlantLightLevel = "Low" | "Low–medium" | "Medium" | "Medium–high";
export type PlantPlacement = "Foreground" | "Midground" | "Background" | "Floating" | "Attach to hardscape";

export type AquariumPlant = {
  name: string;
  group: "Rhizome" | "Rosette" | "Stem" | "Moss" | "Floating" | "Carpet";
  placement: PlantPlacement;
  lightLevel: PlantLightLevel;
  beginnerFriendly: boolean;
};

/**
 * Starter suggestions for freshwater aquariums. These are broad setup labels,
 * not guarantees: check the exact species/cultivar and tank conditions before buying.
 */
export const freshwaterPlantCatalog: readonly AquariumPlant[] = [
  { name: "Anubias nana", group: "Rhizome", placement: "Attach to hardscape", lightLevel: "Low", beginnerFriendly: true },
  { name: "Java fern", group: "Rhizome", placement: "Attach to hardscape", lightLevel: "Low–medium", beginnerFriendly: true },
  { name: "Java moss", group: "Moss", placement: "Attach to hardscape", lightLevel: "Low–medium", beginnerFriendly: true },
  { name: "Bucephalandra", group: "Rhizome", placement: "Attach to hardscape", lightLevel: "Low–medium", beginnerFriendly: false },
  { name: "Cryptocoryne wendtii", group: "Rosette", placement: "Midground", lightLevel: "Low–medium", beginnerFriendly: true },
  { name: "Amazon sword", group: "Rosette", placement: "Background", lightLevel: "Medium", beginnerFriendly: true },
  { name: "Vallisneria", group: "Rosette", placement: "Background", lightLevel: "Medium", beginnerFriendly: true },
  { name: "Dwarf sagittaria", group: "Carpet", placement: "Foreground", lightLevel: "Medium", beginnerFriendly: true },
  { name: "Hornwort", group: "Stem", placement: "Floating", lightLevel: "Low–medium", beginnerFriendly: true },
  { name: "Water sprite", group: "Stem", placement: "Background", lightLevel: "Medium", beginnerFriendly: true },
  { name: "Rotala rotundifolia", group: "Stem", placement: "Background", lightLevel: "Medium–high", beginnerFriendly: false },
  { name: "Ludwigia repens", group: "Stem", placement: "Background", lightLevel: "Medium", beginnerFriendly: false }
];
