import { plantReferences } from "./plantSources.ts";

/**
 * General freshwater planted-aquarium guidance, not a species-level prescription.
 * Every range below is attributed to the named source and must be interpreted
 * against the needs of the actual plant and livestock in a particular aquarium.
 */
export type PlantCareReferenceFact<T> = {
  value: T;
  sourceIds: readonly string[];
  scope: "general_freshwater_guidance";
  limitation: string;
};

export const freshwaterPlantCareGuidance = {
  water: {
    temperatureC: {
      value: { min: 23, max: 27 },
      sourceIds: ["aqueon-aquatic-plant-basics"],
      scope: "general_freshwater_guidance",
      limitation: "Converted from the source's broad 74–80 °F suggestion. Not suitable as a universal range for every aquatic plant or fish."
    },
    ph: {
      value: { min: 6.5, max: 7.8 },
      sourceIds: ["aqueon-aquatic-plant-basics"],
      scope: "general_freshwater_guidance",
      limitation: "A broad plant-oriented reference range; match the actual species and livestock rather than adjusting a stable aquarium solely to fit this range."
    },
    ghPpm: {
      value: { min: 50, max: 100 },
      sourceIds: ["aqueon-aquatic-plant-basics"],
      scope: "general_freshwater_guidance",
      limitation: "The source reports general hardness in ppm. Do not reinterpret this as dGH without an explicit conversion in the UI."
    },
    khDkh: {
      value: { min: 3, max: 8 },
      sourceIds: ["aqueon-aquatic-plant-basics"],
      scope: "general_freshwater_guidance",
      limitation: "Broad source guidance only; plant and livestock tolerances vary."
    }
  },
  lighting: {
    photoperiodHours: {
      value: { min: 10, max: 12 },
      sourceIds: ["aqueon-aquatic-plant-basics"],
      scope: "general_freshwater_guidance",
      limitation: "The source's general suggestion. A shorter, consistent photoperiod may be appropriate in some tanks; longer lighting does not compensate for inadequate intensity and may encourage algae."
    },
    spectrumKelvin: {
      value: { min: 6500, max: 8000 },
      sourceIds: ["aqueon-aquatic-plant-basics"],
      scope: "general_freshwater_guidance",
      limitation: "A broad spectrum/color-temperature reference, not a measure of PAR or a species-specific intensity requirement."
    }
  },
  substrate: {
    texture: {
      value: ["fine-to-medium gravel", "coarse sand"],
      sourceIds: ["aqueon-aquatic-plant-basics"],
      scope: "general_freshwater_guidance",
      limitation: "Suitable for many rooted plants, but not a universal requirement. Epiphytes, floating plants and specialist species have different needs."
    },
    depthInches: {
      value: { min: 2, max: 3 },
      sourceIds: ["aqueon-aquatic-plant-basics"],
      scope: "general_freshwater_guidance",
      limitation: "The source's general setup suggestion for planted substrate; adapt to tank footprint, plant root system and substrate product."
    }
  },
  nutrition: {
    uptake: {
      value: "Aquatic plants may take up nutrients through leaves, roots, or both. Fish food and waste contribute some nitrogen and phosphorus, while other minerals may need aquarium-appropriate supplementation.",
      sourceIds: ["aqueon-aquatic-plant-basics"],
      scope: "general_freshwater_guidance",
      limitation: "Do not assume every plant is a heavy root feeder or that fish waste alone provides complete nutrition."
    },
    fertiliserSafety: {
      value: "Use fertilisers formulated for aquariums; do not substitute houseplant fertiliser sticks or tabs.",
      sourceIds: ["aqueon-aquatic-plant-basics"],
      scope: "general_freshwater_guidance",
      limitation: "Check the product label and livestock safety before dosing. Avoid blanket dosing instructions."
    }
  },
  carbon: {
    supplementalCo2: {
      value: "Supplemental CO2 is not essential for most aquatic plants, but it can increase growth and may increase nutrient demand.",
      sourceIds: ["aqueon-aquatic-plant-basics"],
      scope: "general_freshwater_guidance",
      limitation: "Demand is species- and setup-dependent. Excess dissolved CO2 can harm livestock; do not prescribe a dose or assume it is required."
    }
  },
  maintenance: {
    waterChanges: {
      value: "The source describes 10% weekly or 25% every two weeks as general examples.",
      sourceIds: ["aqueon-aquatic-plant-basics"],
      scope: "general_freshwater_guidance",
      limitation: "Not a fixed Tankmate schedule. Actual changes depend on stocking, test results, source water and tank stability."
    }
  }
} satisfies Record<string, Record<string, PlantCareReferenceFact<unknown>>>;

const knownPlantSourceIds = new Set(plantReferences.map((source) => source.id));
for (const section of Object.values(freshwaterPlantCareGuidance)) {
  for (const fact of Object.values(section)) {
    if (!fact.sourceIds.length || fact.sourceIds.some((id: string) => !knownPlantSourceIds.has(id))) {
      throw new Error("Plant care guidance has a missing or unresolved source reference.");
    }
    if (fact.scope !== "general_freshwater_guidance" || !fact.limitation.trim()) {
      throw new Error("Plant care guidance must declare scope and limitations.");
    }
  }
}
