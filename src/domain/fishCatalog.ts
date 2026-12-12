export type FishGroup =
  | "Betta and labyrinth fish"
  | "Livebearers"
  | "Tetras"
  | "Rasboras"
  | "Danios"
  | "Barbs"
  | "Corydoras and small catfish"
  | "Plecos and suckermouth catfish"
  | "Loaches"
  | "Gouramis"
  | "Cichlids"
  | "Goldfish and coldwater"
  | "Rainbowfish"
  | "Killifish"
  | "Other freshwater"
  | "Brackish fish"
  | "Marine community fish"
  | "Marine reef fish";

export type FishWaterType = "freshwater" | "brackish" | "marine" | "variable";
export type FishProfileStatus = "verified" | "partial" | "needs_review";

export type SourcedFact<T> = {
  value: T;
  sourceIds: string[];
  note?: string;
};

export type FishCareProfile = {
  /** Market-ready food examples; each list is supported by the cited care-sheet source. */
  foodOptions?: SourcedFact<{ prepared: string[]; frozen: string[]; live: string[]; plantFoods?: string[]; notes: string[] }>;
  naturalHabitat?: SourcedFact<string>;
  diet?: SourcedFact<string>;
  adultSizeCm?: SourcedFact<{ min?: number; max?: number; note?: string }>;
  temperament?: SourcedFact<string>;
  tankZone?: SourcedFact<"surface" | "midwater" | "bottom" | "varies">;
  temperatureC?: SourcedFact<{ min: number; max: number; context?: string }>;
  ph?: SourcedFact<{ min: number; max: number; context?: string }>;
  ghDgh?: SourcedFact<{ min?: number; max?: number; context?: string }>;
  khDkh?: SourcedFact<{ min?: number; max?: number; context?: string }>;
  minimumTankLitres?: SourcedFact<{ value: number; context: string }>;
  socialNeeds?: SourcedFact<string>;
  aquariumSetup?: SourcedFact<string>;
  cautions?: SourcedFact<string>;
  unknownFields: string[];
};

export type FishSpecies = {
  id: string;
  commonName: string;
  scientificName: string;
  aliases: readonly string[];
  forms?: readonly string[];
  group: FishGroup;
  waterType: FishWaterType;
  profileStatus: FishProfileStatus;
  profile?: FishCareProfile;
};

export type FishSource = {
  id: string;
  /** Rights for commercial reuse have not been approved unless explicitly confirmed. */
  commercialReuseStatus: "review_required" | "confirmed";
  publisher: string;
  title: string;
  url: string;
  accessedOn: string;
  scope: string;
};

export const fishSources: readonly FishSource[] = [
  {
    id: "oata-guppy-molly",
    commercialReuseStatus: "review_required",
    publisher: "Ornamental Aquatic Trade Association (OATA)",
    title: "How to look after guppies and mollies",
    url: "https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-guppies-and-mollies/",
    accessedOn: "2026-12-11",
    scope: "Guppy and molly aquarium care, water parameters, diet, social needs and aquarium setup."
  },
  {
    id: "aqueon-goldfish",
    commercialReuseStatus: "review_required",
    publisher: "Aqueon",
    title: "Goldfish Care Guide",
    url: "https://www.aqueon.com/resources/care-guides/goldfish",
    accessedOn: "2026-12-11",
    scope: "Goldfish natural habitat, morph-dependent temperature guidance, diet, housing and behaviour."
  },
  {
    id: "aqueon-betta",
    commercialReuseStatus: "review_required",
    publisher: "Aqueon",
    title: "Betta Care Sheet",
    url: "https://www.aqueon.com/-/media/project/oneweb/aqueon/files/us/care-sheets/fish/aq_betta_cs-pdf.pdf",
    accessedOn: "2026-12-11",
    scope: "Betta natural range, habitat and general biology; not a complete profile for all Betta species."
  },
  {
    id: "oata-tetra-pencilfish",
    commercialReuseStatus: "review_required",
    publisher: "Ornamental Aquatic Trade Association (OATA)",
    title: "How to look after tetras and pencilfish",
    url: "https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-tetras-and-pencilfish/",
    accessedOn: "2026-12-11",
    scope: "Group-level husbandry for tetras and pencilfish; not a substitute for species-specific requirements."
  },
  {
    id: "oata-freshwater-groups",
    commercialReuseStatus: "review_required",
    publisher: "Ornamental Aquatic Trade Association (OATA)",
    title: "Tropical freshwater fish care sheets",
    url: "https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/",
    accessedOn: "2026-12-11",
    scope: "Care sheet index for danios, loaches, tetras, rasboras, livebearers, barbs, bettas, gouramis, catfish and rainbowfish."
  },
  {
    id: "oata-danios-whitecloud",
    commercialReuseStatus: "review_required",
    publisher: "Ornamental Aquatic Trade Association (OATA)",
    title: "How to look after danios and white cloud mountain minnows",
    url: "https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-danios-and-white-cloud-mountain-minnows/",
    accessedOn: "2026-12-11",
    scope: "Care guidance explicitly covering danios and Tanichthys albonubes; several parameters are group-level guidance."
  },
  {
    id: "oata-hillstream-weather-loaches",
    commercialReuseStatus: "review_required",
    publisher: "Ornamental Aquatic Trade Association (OATA)",
    title: "How to look after Hillstream and Weather loaches",
    url: "https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-hillstream-and-weather-loaches/",
    accessedOn: "2026-12-11",
    scope: "Care guidance for hillstream loach group and Misgurnus anguillicaudatus; habitat, food, water and specialist setup."
  },
  {
    id: "oata-platies-swordtails",
    commercialReuseStatus: "review_required",
    publisher: "Ornamental Aquatic Trade Association (OATA)",
    title: "How to look after platies and swordtails",
    url: "https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-platies-and-swordtails/",
    accessedOn: "2026-12-11",
    scope: "Group guidance explicitly distinguishing platy and swordtail size, temperature, tank volume, social needs and diet."
  },
  {
    id: "oata-rasboras",
    commercialReuseStatus: "review_required",
    publisher: "Ornamental Aquatic Trade Association (OATA)",
    title: "How to look after rasboras",
    url: "https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-rasboras/",
    accessedOn: "2026-12-11",
    scope: "General rasbora care; explicit caution that tiny Boraras species need protection from larger tankmates."
  },
  {
    id: "oata-barbs",
    commercialReuseStatus: "review_required",
    publisher: "Ornamental Aquatic Trade Association (OATA)",
    title: "How to look after barbs",
    url: "https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-barbs/",
    accessedOn: "2026-12-11",
    scope: "General barb care with tiger barb size and shoaling guidance; individual species may differ."
  },
  {
    id: "oata-gouramis",
    commercialReuseStatus: "review_required",
    publisher: "Ornamental Aquatic Trade Association (OATA)",
    title: "How to look after gouramis and paradise fish",
    url: "https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-gouramis-and-paradise-fish/",
    accessedOn: "2026-12-11",
    scope: "Group-level feeding guidance for gouramis and paradise fish: flakes, granules, pellets, daphnia, small bloodworm and tubifex."
  },
  {
    id: "oata-rainbowfish",
    commercialReuseStatus: "review_required",
    publisher: "Ornamental Aquatic Trade Association (OATA)",
    title: "How to look after rainbowfish",
    url: "https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-rainbowfish/",
    accessedOn: "2026-12-11",
    scope: "Group-level rainbowfish feeding guidance: flakes, granules, daphnia, small bloodworm, tubifex and larger food such as brine shrimp for larger species."
  },
  {
    id: "oata-killifish",
    commercialReuseStatus: "review_required",
    publisher: "Ornamental Aquatic Trade Association (OATA)",
    title: "How to look after killifish",
    url: "https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-killifish/",
    accessedOn: "2026-12-11",
    scope: "Group-level killifish feeding guidance: quality flakes or granules, daphnia, brine shrimp and tubifex."
  },
  {
    id: "oata-dwarf-cichlids",
    commercialReuseStatus: "review_required",
    publisher: "Ornamental Aquatic Trade Association (OATA)",
    title: "How to look after dwarf cichlids",
    url: "https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-dwarf-cichlids/",
    accessedOn: "2026-12-11",
    scope: "Group-level dwarf cichlid feeding guidance: quality flakes or granules, daphnia, brine shrimp and tubifex."
  },
  {
    id: "oata-american-cichlids",
    commercialReuseStatus: "review_required",
    publisher: "Ornamental Aquatic Trade Association (OATA)",
    title: "How to look after American cichlids",
    url: "https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-american-cichlids/",
    accessedOn: "2026-12-11",
    scope: "Group-level American cichlid feeding guidance; specialised cichlid pellets/granules and size-dependent frozen or freeze-dried meaty foods."
  },
  {
    id: "oata-betta",
    commercialReuseStatus: "review_required",
    publisher: "Ornamental Aquatic Trade Association (OATA)",
    title: "How to look after Siamese fighting fish (Bettas)",
    url: "https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-siamese-fighting-fish-bettas/",
    accessedOn: "2026-12-11",
    scope: "Betta-specific prepared pellet and small live/frozen food guidance."
  },
  {
    id: "oata-unheated-aquarium",
    commercialReuseStatus: "review_required",
    publisher: "Ornamental Aquatic Trade Association (OATA)",
    title: "How to pick and look after fish in unheated aquariums / tanks",
    url: "https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-coldwater-fish/how-to-pick-and-look-after-fish-in-unheated-aquariums-tanks/",
    accessedOn: "2026-12-11",
    scope: "Specific notes for zebra/leopard danios, white clouds, bronze and peppered corydoras, and hillstream loaches."
  },
  {
    id: "oata-freshwater-catfish",
    commercialReuseStatus: "review_required",
    publisher: "Ornamental Aquatic Trade Association (OATA)",
    title: "How to look after freshwater catfish",
    url: "https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/",
    accessedOn: "2026-12-12",
    scope: "Group-level freshwater catfish diet variation, water guidance, substrate, shelter, filtration, social needs and predatory-size cautions."
  },
  {
    id: "seriouslyfish-betta-splendens",
    commercialReuseStatus: "review_required",
    publisher: "Seriously Fish",
    title: "Betta splendens — Siamese Fighting Fish",
    url: "https://www.seriouslyfish.com/species/betta-splendens/",
    accessedOn: "2026-12-12",
    scope: "Species profile: adult standard length, aquarium footprint, temperature, pH, GH, habitat, low-flow planted setup, surface access, diet and solitary/territorial behaviour. Third-party reuse rights remain unapproved."
  },
  {
    id: "seriouslyfish-guppy",
    commercialReuseStatus: "review_required",
    publisher: "Seriously Fish",
    title: "Poecilia reticulata — Guppy",
    url: "https://www.seriouslyfish.com/species/poecilia-reticulata/",
    accessedOn: "2026-12-12",
    scope: "Species profile: adult standard length, aquarium footprint, temperature, pH, GH, habitat, water hardness preference and compatibility cautions. Third-party reuse rights remain unapproved."
  },
  {
    id: "seriouslyfish-neon-tetra",
    commercialReuseStatus: "review_required",
    publisher: "Seriously Fish",
    title: "Paracheirodon innesi — Neon Tetra",
    url: "https://www.seriouslyfish.com/species/paracheirodon-innesi/",
    accessedOn: "2026-12-12",
    scope: "Species profile: adult standard length, aquarium footprint, temperature, pH, GH, habitat, shoaling, diet and planted low-light setup. Third-party reuse rights remain unapproved."
  },
  {
    id: "seriouslyfish-green-neon",
    commercialReuseStatus: "review_required",
    publisher: "Seriously Fish",
    title: "Paracheirodon simulans — Green Neon Tetra",
    url: "https://www.seriouslyfish.com/species/paracheirodon-simulans/",
    accessedOn: "2026-12-12",
    scope: "Species profile: adult standard length, aquarium footprint, temperature, pH, GH, habitat, shoaling, diet and specialist soft/acidic-water cautions. Third-party reuse rights remain unapproved."
  },

  {
    id: "seriouslyfish-cardinal-tetra",
    commercialReuseStatus: "review_required",
    publisher: "Seriously Fish",
    title: "Paracheirodon axelrodi — Cardinal Tetra",
    url: "https://www.seriouslyfish.com/species/paracheirodon-axelrodi",
    accessedOn: "2026-12-12",
    scope: "Species profile: maximum standard length, aquarium footprint, temperature, pH, GH, native range and wild/captive stock considerations. Diet and group guidance are cross-checked separately. Commercial reuse rights remain unapproved."
  },
  {
    id: "seriouslyfish-zebra-danio",
    commercialReuseStatus: "review_required",
    publisher: "Seriously Fish",
    title: "Danio rerio — Zebra Danio",
    url: "https://www.seriouslyfish.com/species/danio-rerio",
    accessedOn: "2026-12-12",
    scope: "Species profile: adult standard length, aquarium footprint, temperature, pH, GH, native range, diet and shoaling behaviour. Commercial reuse rights remain unapproved."
  },
  {
    id: "seriouslyfish-harlequin-rasbora",
    commercialReuseStatus: "review_required",
    publisher: "Seriously Fish",
    title: "Trigonostigma heteromorpha — Harlequin",
    url: "https://www.seriouslyfish.com/species/trigonostigma-heteromorpha",
    accessedOn: "2026-12-12",
    scope: "Species profile: adult standard length, aquarium footprint, temperature, pH, GH, habitat, diet, group size, temperament and setup. Commercial reuse rights remain unapproved."
  },
  {
    id: "seriouslyfish-pepper-cory",
    commercialReuseStatus: "review_required",
    publisher: "Seriously Fish",
    title: "Hoplisoma paleatum — Pepper Cory (formerly Corydoras paleatus)",
    url: "https://www.seriouslyfish.com/species/hoplisoma-paleatum/",
    accessedOn: "2026-12-12",
    scope: "Species profile: adult standard length, aquarium footprint, temperature, pH, GH and social/temperament ratings. Catalog's legacy scientific name requires taxonomic reconciliation. Commercial reuse rights remain unapproved."
  },
  {
    id: "seriouslyfish-bristlenose-trade",
    commercialReuseStatus: "review_required",
    publisher: "Seriously Fish",
    title: "Ancistrus sp. '3' — Common Bristlenose Catfish",
    url: "https://www.seriouslyfish.com/species/ancistrus-cf-cirrhosus",
    accessedOn: "2026-12-12",
    scope: "Trade-form profile: adult size, aquarium footprint, temperature, pH, GH, territorial behaviour and cave spawning. The source states the commonly sold bristlenose's precise identity is uncertain; do not automatically apply this profile to a named Ancistrus species. Commercial reuse rights remain unapproved."
  },

  {
    id: "seriouslyfish-platy",
    commercialReuseStatus: "review_required",
    publisher: "Seriously Fish",
    title: "Xiphophorus maculatus — Platy",
    url: "https://www.seriouslyfish.com/species/xiphophorus-maculatus",
    accessedOn: "2026-12-12",
    scope: "Species profile: standard length, aquarium footprint, temperature, pH, GH, habitat, hard-water needs, peaceful temperament and broad diet acceptance. Commercial reuse rights remain unapproved."
  },
  {
    id: "seriouslyfish-swordtail",
    commercialReuseStatus: "review_required",
    publisher: "Seriously Fish",
    title: "Xiphophorus hellerii — Green Swordtail",
    url: "https://www.seriouslyfish.com/species/xiphophorus-hellerii",
    accessedOn: "2026-12-12",
    scope: "Species profile: standard length, aquarium footprint, temperature, pH, GH, social group requirement and moderate difficulty. Commercial reuse rights remain unapproved."
  },
  {
    id: "seriouslyfish-molly",
    commercialReuseStatus: "review_required",
    publisher: "Seriously Fish",
    title: "Poecilia sphenops — Short-finned Molly",
    url: "https://www.seriouslyfish.com/species/poecilia-sphenops",
    accessedOn: "2026-12-12",
    scope: "Species profile: standard length, aquarium footprint, temperature, pH, GH, habitat, hard/alkaline-water requirements, diet, vegetable matter and compatibility cautions. Commercial reuse rights remain unapproved."
  },
  {
    id: "seriouslyfish-cherry-barb",
    commercialReuseStatus: "review_required",
    publisher: "Seriously Fish",
    title: "Puntius titteya — Cherry Barb",
    url: "https://www.seriouslyfish.com/species/puntius-titteya",
    accessedOn: "2026-12-12",
    scope: "Species profile: standard length, aquarium footprint, temperature, pH, GH, habitat, diet, group size, temperament and aquarium setup. Commercial reuse rights remain unapproved."
  },
  {
    id: "seriouslyfish-dwarf-gourami",
    commercialReuseStatus: "review_required",
    publisher: "Seriously Fish",
    title: "Trichogaster lalius — Dwarf Gourami",
    url: "https://www.seriouslyfish.com/species/trichogaster-lalius",
    accessedOn: "2026-12-12",
    scope: "Species profile: standard length, aquarium footprint, temperature, pH, GH, territorial behaviour, pair guidance, habitat and disease-stock cautions. Commercial reuse rights remain unapproved."
  },

];

const goldfishProfile: FishCareProfile = {
  naturalHabitat: {
    value: "Freshwater rivers, streams, lakes, ponds and reservoirs; the species has also been introduced widely.",
    sourceIds: ["aqueon-goldfish"]
  },
  diet: {
    value: "Omnivorous; natural foods include crustaceans, insects and plant matter. Use a varied, goldfish-appropriate prepared diet; frozen or live foods may be occasional additions.",
    sourceIds: ["aqueon-goldfish"]
  },
  temperament: {
    value: "Generally sociable, but size and activity differences between common/comet/shubunkin and fancy forms can make some pairings unsuitable.",
    sourceIds: ["aqueon-goldfish"]
  },
  aquariumSetup: {
    value: "Requires a properly filtered, adequately sized aquarium or suitable pond; bowls and small unfiltered containers are inappropriate. High waste production and oxygen demand require robust filtration and aeration.",
    sourceIds: ["aqueon-goldfish"]
  },
  cautions: {
    value: "Adult size, waste output and temperature needs vary by goldfish form. Do not treat all goldfish varieties as identical.",
    sourceIds: ["aqueon-goldfish"]
  },
  unknownFields: ["exact adult size by variety", "species/form-specific temperature range", "pH range", "GH", "KH", "minimum aquarium volume by variety", "group size"],
  foodOptions: { value: { prepared: ["Goldfish-specific prepared food"], frozen: [], live: [], notes: ["Exact market food choices and portions still need a dedicated goldfish feeding source; do not use this broad diet note as a shopping prescription."] }, sourceIds: ["aqueon-goldfish"] },
};

const guppyProfile: FishCareProfile = {
  naturalHabitat: {
    value: "Native to Central and South America; most aquarium-trade guppies are captive-bred.",
    sourceIds: ["oata-guppy-molly"]
  },
  diet: {
    value: "Omnivorous. A quality flake or granule with algae content can form the staple diet, with small live or frozen foods as additions.",
    sourceIds: ["oata-guppy-molly"]
  },
  adultSizeCm: {
    value: { max: 6, note: "Maximum standard length reported by the species profile; not total length. Ornamental strains and sexes may differ." },
    sourceIds: ["seriouslyfish-guppy"]
  },
  temperament: {
    value: "Generally peaceful; avoid fin-nipping tankmates and assess individual size differences.",
    sourceIds: ["seriouslyfish-guppy"]
  },
  temperatureC: {
    value: { min: 17, max: 28 },
    sourceIds: ["seriouslyfish-guppy"],
    note: "Species-profile range; keep captive stock stable and avoid rapid swings."
  },
  ph: {
    value: { min: 7, max: 8.5 },
    sourceIds: ["seriouslyfish-guppy"]
  },
  ghDgh: {
    value: { min: 8, max: 30, context: "General hardness (°dGH), as stated by the species profile." },
    sourceIds: ["seriouslyfish-guppy"]
  },
  khDkh: {
    value: { min: 5, max: 15, context: "Carbonate hardness (°dKH), as stated by OATA." },
    sourceIds: ["oata-guppy-molly"]
  },
  minimumTankLitres: {
    value: { value: 41, context: "Approximate volume derived from the species profile's 45 × 30 cm recommended base footprint at a nominal 30 cm water height; increase for larger groups and growing populations." },
    sourceIds: ["seriouslyfish-guppy"]
  },
  socialNeeds: {
    value: "A social livebearer; avoid keeping a lone individual. Several females per male can reduce persistent male attention, but population growth must be planned.",
    sourceIds: ["oata-guppy-molly", "seriouslyfish-guppy"]
  },
  aquariumSetup: {
    value: "A planted aquarium with floating vegetation is appreciated. Avoid strong currents and maintain stable, moderately hard to hard water.",
    sourceIds: ["seriouslyfish-guppy"]
  },
  unknownFields: ["tank zone", "lifespan range", "specific disease risks", "fine-grained compatibility"],
  foodOptions: { value: { prepared: ["Quality tropical flakes or small granules with algae content"], frozen: ["Small frozen daphnia", "Small frozen bloodworms", "Frozen tubifex"], live: ["Small live daphnia", "Small live bloodworms", "Live tubifex"], notes: ["Use small food pieces suitable for the fish. Live/frozen foods are additions to the prepared staple, not the only food."] }, sourceIds: ["oata-guppy-molly"] },
};

const goldfish = (id: string, commonName: string, scientificName: string, aliases: string[]): FishSpecies => ({
  id, commonName, scientificName, aliases, group: "Goldfish and coldwater",
  waterType: "freshwater", profileStatus: "partial", profile: goldfishProfile
});


const danioProfile: FishCareProfile = {
  naturalHabitat: { value: "Danios originate in Asia; the source describes the group rather than the exact collection habitat of each species.", sourceIds: ["oata-danios-whitecloud"] },
  diet: { value: "Omnivorous; offer a quality flake or granule with small live or frozen foods such as daphnia, small bloodworm or tubifex.", sourceIds: ["oata-danios-whitecloud"] },
  adultSizeCm: { value: { max: 5, note: "Typical smaller danios; giant danio is a larger exception." }, sourceIds: ["oata-danios-whitecloud"] },
  temperament: { value: "Very active shoaling fish; their constant movement may stress timid tankmates.", sourceIds: ["oata-danios-whitecloud"] },
  temperatureC: { value: { min: 17, max: 27, context: "OATA group guidance; verify the exact danio species and stock." }, sourceIds: ["oata-danios-whitecloud"] },
  ph: { value: { min: 6.5, max: 8 }, sourceIds: ["oata-danios-whitecloud"] },
  ghDgh: { value: { min: 4, max: 12 }, sourceIds: ["oata-danios-whitecloud"] },
  khDkh: { value: { min: 3, max: 10 }, sourceIds: ["oata-danios-whitecloud"] },
  socialNeeds: { value: "Keep in a shoal of at least five; larger groups are generally preferable.", sourceIds: ["oata-danios-whitecloud"] },
  aquariumSetup: { value: "Provide swimming space, plant or decor cover, moderate current, secure cover and effective filtration.", sourceIds: ["oata-danios-whitecloud"] },
  unknownFields: ["species-specific wild habitat", "species-specific tank volume", "exact adult size for this species", "fine-grained compatibility"],
  foodOptions: { value: { prepared: ["Quality tropical flakes", "Small granules"], frozen: ["Daphnia", "Small bloodworms", "Tubifex"], live: ["Daphnia", "Small bloodworms", "Tubifex"], notes: ["Choose pieces the fish can swallow; live/frozen foods supplement the prepared staple."] }, sourceIds: ["oata-danios-whitecloud"] },
};

const whiteCloudProfile: FishCareProfile = {
  naturalHabitat: { value: "Asian cooler, faster-flowing streams; the trade population described by OATA is captive-bred.", sourceIds: ["oata-danios-whitecloud"] },
  diet: { value: "Omnivorous; quality flake or granules plus small live or frozen foods such as daphnia, small bloodworm or tubifex.", sourceIds: ["oata-danios-whitecloud"] },
  adultSizeCm: { value: { max: 5 }, sourceIds: ["oata-danios-whitecloud"] },
  temperament: { value: "Active, social shoaling fish.", sourceIds: ["oata-danios-whitecloud"] },
  temperatureC: { value: { min: 17, max: 23 }, sourceIds: ["oata-danios-whitecloud"] },
  ph: { value: { min: 6.5, max: 8 }, sourceIds: ["oata-danios-whitecloud"] },
  ghDgh: { value: { min: 4, max: 12 }, sourceIds: ["oata-danios-whitecloud"] },
  khDkh: { value: { min: 3, max: 10 }, sourceIds: ["oata-danios-whitecloud"] },
  minimumTankLitres: { value: { value: 45, context: "OATA guidance for a small shoal of smaller species; provide more space where possible." }, sourceIds: ["oata-danios-whitecloud"] },
  socialNeeds: { value: "Keep at least five together; too-small groups can become stressed.", sourceIds: ["oata-danios-whitecloud"] },
  aquariumSetup: { value: "Provide open swimming space, cover, moderate current, high oxygenation and a filter. A heater may not be needed if the room remains within the recommended range.", sourceIds: ["oata-danios-whitecloud"] },
  cautions: { value: "Do not house with large goldfish: larger goldfish may eat them.", sourceIds: ["oata-danios-whitecloud"] },
  unknownFields: ["exact lifespan", "sex-specific differences", "fine-grained compatibility"],
  foodOptions: { value: { prepared: ["Quality flakes", "Small granules"], frozen: ["Daphnia", "Small bloodworms", "Tubifex"], live: ["Daphnia", "Small bloodworms", "Tubifex"], notes: ["Use small pieces appropriate to this small species; live/frozen foods supplement the prepared staple."] }, sourceIds: ["oata-danios-whitecloud"] },
};

const weatherLoachProfile: FishCareProfile = {
  naturalHabitat: { value: "Occurs in Asia and is associated with ponds or other lower-flow areas, unlike hillstream loaches.", sourceIds: ["oata-hillstream-weather-loaches"] },
  diet: { value: "Omnivorous; use quality sinking catfish pellets, with small live or frozen foods such as daphnia, bloodworm or tubifex.", sourceIds: ["oata-hillstream-weather-loaches"] },
  adultSizeCm: { value: { max: 25 }, sourceIds: ["oata-hillstream-weather-loaches"] },
  temperament: { value: "Generally friendly and suitable with many fish in unheated aquariums when their needs are met.", sourceIds: ["oata-hillstream-weather-loaches"] },
  temperatureC: { value: { min: 18, max: 24 }, sourceIds: ["oata-hillstream-weather-loaches"] },
  ph: { value: { min: 6.5, max: 8 }, sourceIds: ["oata-hillstream-weather-loaches"] },
  ghDgh: { value: { min: 4, max: 12 }, sourceIds: ["oata-hillstream-weather-loaches"] },
  khDkh: { value: { min: 3, max: 10 }, sourceIds: ["oata-hillstream-weather-loaches"] },
  minimumTankLitres: { value: { value: 120, context: "OATA recommendation for weather loaches; they grow large and need a group." }, sourceIds: ["oata-hillstream-weather-loaches"] },
  socialNeeds: { value: "Keep in a small group of at least 3-4.", sourceIds: ["oata-hillstream-weather-loaches"] },
  aquariumSetup: { value: "Provide plants or other cover, a secure lid, and sand or smooth gravel to protect their skin; use a filter.", sourceIds: ["oata-hillstream-weather-loaches"] },
  unknownFields: ["exact regional habitat detail", "lifespan for all populations", "fine-grained compatibility"],
  foodOptions: { value: { prepared: ["Sinking catfish pellets"], frozen: ["Daphnia", "Bloodworms", "Tubifex"], live: ["Daphnia", "Bloodworms", "Tubifex"], notes: ["Use sinking foods so bottom-feeding fish can reach them; remove uneaten food to protect water quality."] }, sourceIds: ["oata-hillstream-weather-loaches"] },
};

const hillstreamLoachProfile: FishCareProfile = {
  naturalHabitat: { value: "Asian fast-flowing, clear, highly oxygenated rivers and streams.", sourceIds: ["oata-hillstream-weather-loaches"] },
  diet: { value: "Grazes algae and aquarium biofilm; supplement with sinking catfish pellets, algae wafers, fresh vegetables and live or frozen daphnia, bloodworm or brine shrimp.", sourceIds: ["oata-hillstream-weather-loaches"] },
  adultSizeCm: { value: { max: 6, note: "OATA describes the hillstream loach group; exact size varies by species." }, sourceIds: ["oata-hillstream-weather-loaches"] },
  temperatureC: { value: { min: 18, max: 24 }, sourceIds: ["oata-hillstream-weather-loaches"] },
  ph: { value: { min: 6.5, max: 8 }, sourceIds: ["oata-hillstream-weather-loaches"] },
  ghDgh: { value: { min: 4, max: 12 }, sourceIds: ["oata-hillstream-weather-loaches"] },
  khDkh: { value: { min: 3, max: 10 }, sourceIds: ["oata-hillstream-weather-loaches"] },
  minimumTankLitres: { value: { value: 80, context: "OATA recommendation for a small group of hillstream loaches; specialist layout and strong flow are essential." }, sourceIds: ["oata-hillstream-weather-loaches"] },
  socialNeeds: { value: "Keep in a small group of at least 3-4.", sourceIds: ["oata-hillstream-weather-loaches"] },
  aquariumSetup: { value: "Requires a mature specialist aquarium with strong one-directional flow, high oxygenation, large flat smooth stones and established algae/biofilm.", sourceIds: ["oata-hillstream-weather-loaches"] },
  cautions: { value: "Not a general-purpose algae cleaner. Do not pair with goldfish; their preferred flow and habitat needs conflict.", sourceIds: ["oata-hillstream-weather-loaches"] },
  unknownFields: ["species-specific parameter refinements", "exact diet proportions", "fine-grained compatibility"],
  foodOptions: { value: { prepared: ["Sinking catfish pellets", "Algae wafers"], frozen: ["Daphnia", "Bloodworms", "Brine shrimp"], live: ["Daphnia", "Bloodworms", "Brine shrimp"], plantFoods: ["Suitable fresh vegetables"], notes: ["This species also needs a mature tank with natural algae/biofilm to graze; do not rely on it as a tank cleaner."] }, sourceIds: ["oata-hillstream-weather-loaches"] },
};

const platyProfile: FishCareProfile = {
  naturalHabitat: { value: "North and Central America; most aquarium-trade fish are captive-bred.", sourceIds: ["oata-platies-swordtails"] },
  diet: { value: "Omnivorous; use quality flake or granules with high algae content, plus small live or frozen foods such as daphnia, bloodworm or tubifex.", sourceIds: ["oata-platies-swordtails"] },
  adultSizeCm: { value: { min: 6, max: 8 }, sourceIds: ["oata-platies-swordtails"] },
  temperament: { value: "Generally peaceful and colourful.", sourceIds: ["oata-platies-swordtails"] },
  temperatureC: { value: { min: 17, max: 27 }, sourceIds: ["oata-platies-swordtails"] },
  ph: { value: { min: 7, max: 8 }, sourceIds: ["oata-platies-swordtails"] },
  ghDgh: { value: { min: 4, max: 12 }, sourceIds: ["oata-platies-swordtails"] },
  khDkh: { value: { min: 3, max: 10 }, sourceIds: ["oata-platies-swordtails"] },
  minimumTankLitres: { value: { value: 45, context: "OATA recommendation for a small group; larger groups require more volume." }, sourceIds: ["oata-platies-swordtails"] },
  socialNeeds: { value: "Keep at least three; a ratio of two females per male is suggested to reduce stress.", sourceIds: ["oata-platies-swordtails"] },
  aquariumSetup: { value: "Use a filter, provide plant or decor cover and swimming space. Platies can tolerate cooler conditions than many tropical fish.", sourceIds: ["oata-platies-swordtails"] },
  unknownFields: ["wild microhabitat detail", "lifespan", "fine-grained compatibility"],
  foodOptions: { value: { prepared: ["Quality flakes or granules with higher algae content"], frozen: ["Daphnia", "Small bloodworms", "Tubifex"], live: ["Daphnia", "Small bloodworms", "Tubifex"], notes: ["Live/frozen foods are additions to the prepared staple."] }, sourceIds: ["oata-platies-swordtails"] },
};

const swordtailProfile: FishCareProfile = {
  naturalHabitat: { value: "North and Central America; most aquarium-trade fish are captive-bred.", sourceIds: ["oata-platies-swordtails"] },
  diet: { value: "Omnivorous; use quality flake or granules with high algae content, plus small live or frozen foods such as daphnia, bloodworm or tubifex.", sourceIds: ["oata-platies-swordtails"] },
  adultSizeCm: { value: { min: 8, max: 12 }, sourceIds: ["oata-platies-swordtails"] },
  temperament: { value: "Generally peaceful, though larger swordtails may be boisterous and chase timid tankmates.", sourceIds: ["oata-platies-swordtails"] },
  temperatureC: { value: { min: 22, max: 27 }, sourceIds: ["oata-platies-swordtails"] },
  ph: { value: { min: 7, max: 8 }, sourceIds: ["oata-platies-swordtails"] },
  ghDgh: { value: { min: 4, max: 12 }, sourceIds: ["oata-platies-swordtails"] },
  khDkh: { value: { min: 3, max: 10 }, sourceIds: ["oata-platies-swordtails"] },
  minimumTankLitres: { value: { value: 80, context: "OATA recommendation for a small group; larger groups require more volume." }, sourceIds: ["oata-platies-swordtails"] },
  socialNeeds: { value: "Keep at least three; a ratio of two females per male is suggested to reduce stress.", sourceIds: ["oata-platies-swordtails"] },
  aquariumSetup: { value: "Use a filter, plant or decor cover, and generous open swimming space.", sourceIds: ["oata-platies-swordtails"] },
  unknownFields: ["wild microhabitat detail", "lifespan", "fine-grained compatibility"],
  foodOptions: { value: { prepared: ["Quality flakes or granules with higher algae content"], frozen: ["Daphnia", "Small bloodworms", "Tubifex"], live: ["Daphnia", "Small bloodworms", "Tubifex"], notes: ["Live/frozen foods are additions to the prepared staple."] }, sourceIds: ["oata-platies-swordtails"] },
};

const tigerBarbProfile: FishCareProfile = {
  naturalHabitat: { value: "Barbs originate mainly from Asia; the OATA care sheet gives group-level background rather than a precise tiger barb collection locality.", sourceIds: ["oata-barbs"] },
  diet: { value: "Omnivorous; quality flake or granules plus small live or frozen foods such as daphnia, small bloodworm or tubifex.", sourceIds: ["oata-barbs"] },
  adultSizeCm: { value: { max: 8 }, sourceIds: ["oata-barbs"] },
  temperament: { value: "Active shoaling fish; some barbs are fin nippers and can be semi-aggressive.", sourceIds: ["oata-barbs"] },
  temperatureC: { value: { min: 20, max: 27, context: "General barb guidance; check tiger barb-specific stock requirements." }, sourceIds: ["oata-barbs"] },
  ph: { value: { min: 6, max: 7.5 }, sourceIds: ["oata-barbs"] },
  ghDgh: { value: { min: 4, max: 12 }, sourceIds: ["oata-barbs"] },
  khDkh: { value: { min: 3, max: 10 }, sourceIds: ["oata-barbs"] },
  minimumTankLitres: { value: { value: 60, context: "OATA recommendation for a small group of smaller barb species around 8cm." }, sourceIds: ["oata-barbs"] },
  socialNeeds: { value: "Keep at least five; larger groups can help reduce fin-nipping behaviour.", sourceIds: ["oata-barbs"] },
  aquariumSetup: { value: "Provide open swimming space, cover, filtration, a lid, water movement and extra aeration.", sourceIds: ["oata-barbs"] },
  cautions: { value: "Avoid slow, timid or long-finned tankmates; check plant compatibility because some barbs may eat plants.", sourceIds: ["oata-barbs"] },
  unknownFields: ["species-specific habitat", "fine-grained compatibility", "diet proportions"],
  foodOptions: { value: { prepared: ["Quality tropical flakes", "Small granules"], frozen: ["Daphnia", "Small bloodworms", "Tubifex"], live: ["Daphnia", "Small bloodworms", "Tubifex"], notes: ["Live/frozen foods supplement the prepared staple."] }, sourceIds: ["oata-barbs"] },
};

const rasboraProfile: FishCareProfile = {
  naturalHabitat: { value: "South and Southeast Asia; most aquarium-trade rasboras are captive-bred.", sourceIds: ["oata-rasboras"] },
  diet: { value: "Omnivorous; quality flake or granules with small live or frozen foods such as daphnia, small bloodworm or tubifex.", sourceIds: ["oata-rasboras"] },
  adultSizeCm: { value: { max: 5, note: "Most remain small; exact size differs by species." }, sourceIds: ["oata-rasboras"] },
  temperament: { value: "Generally calm and peaceful; avoid boisterous tankmates.", sourceIds: ["oata-rasboras"] },
  temperatureC: { value: { min: 22, max: 27, context: "General rasbora group guidance; species-specific needs may differ." }, sourceIds: ["oata-rasboras"] },
  ph: { value: { min: 6.5, max: 8 }, sourceIds: ["oata-rasboras"] },
  ghDgh: { value: { min: 4, max: 12 }, sourceIds: ["oata-rasboras"] },
  khDkh: { value: { min: 3, max: 10 }, sourceIds: ["oata-rasboras"] },
  minimumTankLitres: { value: { value: 45, context: "OATA recommendation for a shoal of the smallest rasbora species; larger species need at least 60 L." }, sourceIds: ["oata-rasboras"] },
  socialNeeds: { value: "Keep at least five together; larger shoals are preferable.", sourceIds: ["oata-rasboras"] },
  aquariumSetup: { value: "Provide plants or other cover, open swimming space, gentle current for smaller species and filtration.", sourceIds: ["oata-rasboras"] },
  cautions: { value: "Tiny Boraras species must not be housed with fish large enough to eat them; some rasboras need specialist setups.", sourceIds: ["oata-rasboras"] },
  unknownFields: ["species-specific wild habitat", "exact species-specific parameters", "fine-grained compatibility"],
  foodOptions: { value: { prepared: ["Quality flakes", "Small granules"], frozen: ["Daphnia", "Small bloodworms", "Tubifex"], live: ["Daphnia", "Small bloodworms", "Tubifex"], notes: ["For tiny Boraras species, select suitably tiny food particles; live/frozen foods supplement the prepared staple."] }, sourceIds: ["oata-rasboras"] },
};

const bronzeCoryProfile: FishCareProfile = {
  diet: { value: "Sinking catfish pellets; supplement with small frozen foods such as daphnia, bloodworm or tubifex.", sourceIds: ["oata-unheated-aquarium"] },
  adultSizeCm: { value: { max: 6 }, sourceIds: ["oata-unheated-aquarium"] },
  temperatureC: { value: { min: 17, max: 27 }, sourceIds: ["oata-unheated-aquarium"] },
  ph: { value: { min: 6, max: 8 }, sourceIds: ["oata-unheated-aquarium"] },
  ghDgh: { value: { min: 4, max: 12 }, sourceIds: ["oata-unheated-aquarium"] },
  khDkh: { value: { min: 3, max: 10 }, sourceIds: ["oata-unheated-aquarium"] },
  socialNeeds: { value: "Keep in a group of at least five.", sourceIds: ["oata-unheated-aquarium"] },
  aquariumSetup: { value: "Use sand or fine gravel to protect sensitive barbels; provide a mature, filtered aquarium.", sourceIds: ["oata-unheated-aquarium"] },
  unknownFields: ["natural habitat", "minimum tank volume for this exact species", "fine-grained compatibility"],
  foodOptions: { value: { prepared: ["Sinking catfish pellets"], frozen: ["Daphnia", "Bloodworms", "Tubifex"], live: [], notes: ["Provide sinking food rather than assuming leftovers from other fish are enough."] }, sourceIds: ["oata-unheated-aquarium"] },
};

const tetraGroupProfile: FishCareProfile = {
  naturalHabitat: {
    value: "Tetras occur naturally in South America and Africa; pencilfish, which are included in this care group, occur mainly in South America.",
    sourceIds: ["oata-tetra-pencilfish"],
    note: "Broad family/group-level distribution only. This is not a species-specific locality or habitat description."
  },
  diet: {
    value: "Omnivorous; most members of this care group accept quality prepared foods and appropriately sized small animal foods.",
    sourceIds: ["oata-tetra-pencilfish"],
    note: "Group-level OATA guidance. Confirm exact diet and particle size for each species."
  },
  foodOptions: {
    value: {
      prepared: ["Quality tropical flakes", "Small granules"],
      frozen: ["Daphnia", "Small bloodworms", "Tubifex"],
      live: ["Daphnia", "Small bloodworms", "Tubifex"],
      notes: ["Use food particles that fit the fish's mouth. Feed only what is eaten within a few minutes and remove leftovers."]
    },
    sourceIds: ["oata-tetra-pencilfish"],
    note: "Group-level care-sheet options, not a species-specific feeding prescription."
  },
  temperatureC: {
    value: { min: 22, max: 27, context: "General captive-bred tetra and pencilfish guidance; wild-caught and specialist species may differ." },
    sourceIds: ["oata-tetra-pencilfish"],
    note: "Group-level range only; verify the exact species before stocking."
  },
  ph: {
    value: { min: 6.5, max: 8 },
    sourceIds: ["oata-tetra-pencilfish"],
    note: "Group-level range only; verify the exact species and source population."
  },
  ghDgh: {
    value: { min: 4, max: 12 },
    sourceIds: ["oata-tetra-pencilfish"],
    note: "Group-level soft-to-medium hardness guidance."
  },
  khDkh: {
    value: { min: 3, max: 10 },
    sourceIds: ["oata-tetra-pencilfish"],
    note: "Group-level soft-to-medium hardness guidance."
  },
  socialNeeds: {
    value: "Shoaling fish in this care group should generally be kept in groups of at least five; larger groups are often preferable.",
    sourceIds: ["oata-tetra-pencilfish"],
    note: "General group guidance; confirm exact species behaviour and tank size."
  },
  aquariumSetup: {
    value: "Provide a filtered aquarium, cover from plants or decor, open swimming space and gentle current for smaller species. Maintain stable, tested water quality.",
    sourceIds: ["oata-tetra-pencilfish"],
    note: "Group-level setup guidance; current and layout should suit the exact species."
  },
  cautions: {
    value: "Some larger or more boisterous species may nip fins, while very small species can be eaten by larger tankmates. Compatibility must be checked species by species.",
    sourceIds: ["oata-tetra-pencilfish"],
    note: "Group-level compatibility warning; not a definitive compatibility list."
  },
  unknownFields: ["species-specific natural microhabitat", "species-specific adult size", "minimum tank volume for this exact species", "exact species-specific temperature and hardness", "species-specific compatibility", "breeding details"]
};

const barbGroupProfile: FishCareProfile = {
  naturalHabitat: {
    value: "Barbs in the OATA care group originate mainly from Asia.",
    sourceIds: ["oata-barbs"],
    note: "Group-level geographic summary; not the exact native range or habitat of an individual barb species."
  },
  diet: {
    value: "Many barbs are omnivorous, but diet varies: some species are predominantly vegetarian and require substantial plant matter.",
    sourceIds: ["oata-barbs"],
    note: "Group-level summary. Confirm the exact species' dietary ecology."
  },
  foodOptions: {
    value: {
      prepared: ["Quality tropical flakes", "Granules"],
      frozen: ["Daphnia", "Small bloodworms", "Tubifex", "Artemia for larger species", "Appropriately sized chopped cockle or mussel for larger species"],
      live: ["Daphnia", "Small bloodworms", "Tubifex", "Artemia for larger species"],
      plantFoods: ["Suitable vegetable or plant-based foods for species with predominantly vegetarian diets"],
      notes: ["Match food size to adult fish size. Some barb species need a predominantly plant-based diet; do not assume one menu fits the whole group."]
    },
    sourceIds: ["oata-barbs"],
    note: "Group-level OATA feeding options; species-specific diet and portion guidance still require review."
  },
  temperatureC: {
    value: { min: 20, max: 27, context: "General barb guidance; some species tolerate cooler conditions." },
    sourceIds: ["oata-barbs"],
    note: "Group-level range only; verify exact species."
  },
  ph: {
    value: { min: 6, max: 7.5 },
    sourceIds: ["oata-barbs"],
    note: "Group-level range only; verify exact species."
  },
  ghDgh: {
    value: { min: 4, max: 12 },
    sourceIds: ["oata-barbs"],
    note: "Group-level soft-to-medium hardness guidance."
  },
  khDkh: {
    value: { min: 3, max: 10 },
    sourceIds: ["oata-barbs"],
    note: "Group-level soft-to-medium hardness guidance."
  },
  aquariumSetup: {
    value: "Provide open swimming space, cover, effective filtration, a secure lid and suitable water movement with good aeration.",
    sourceIds: ["oata-barbs"],
    note: "Group-level setup guidance; flow and layout depend on species."
  },
  cautions: {
    value: "Some barbs can be aggressive or nip fins. Avoid assuming all barbs are peaceful community fish; check plant-eating behaviour and tankmate suitability for the exact species.",
    sourceIds: ["oata-barbs"],
    note: "Group-level warning; individual species differ substantially."
  },
  unknownFields: ["species-specific native habitat", "species-specific adult size", "minimum tank volume for this exact species", "species-specific social group size", "exact species-specific diet proportions", "fine-grained compatibility", "breeding details"]
};

const catfishGroupProfile: FishCareProfile = {
  diet: {
    value: "Diet varies widely: Corydoras are omnivorous, many plecos are herbivorous, and some catfish are predatory and carnivorous.",
    sourceIds: ["oata-freshwater-catfish"],
    note: "Broad catfish-group differences; the exact species must be identified before choosing food."
  },
  foodOptions: {
    value: {
      prepared: ["Species-appropriate sinking foods"],
      frozen: [],
      live: [],
      plantFoods: ["Species-appropriate algae or vegetable-based foods for herbivorous species"],
      notes: ["Catfish are not automatically scavengers. Provide food suited to the exact species and its feeding ecology; some grazing species need longer access to food."]
    },
    sourceIds: ["oata-freshwater-catfish"],
    note: "The care sheet stresses species-specific feeding and suitable sinking foods; this is not a complete menu for every catfish."
  },
  temperatureC: {
    value: { min: 22, max: 27 },
    sourceIds: ["oata-freshwater-catfish"],
    note: "General freshwater catfish guidance only; specialist and wild-caught species may need different conditions."
  },
  ph: {
    value: { min: 6, max: 8 },
    sourceIds: ["oata-freshwater-catfish"],
    note: "General group guidance; verify the exact species."
  },
  ghDgh: {
    value: { min: 4, max: 18 },
    sourceIds: ["oata-freshwater-catfish"],
    note: "General group guidance; verify the exact species."
  },
  khDkh: {
    value: { min: 3, max: 15 },
    sourceIds: ["oata-freshwater-catfish"],
    note: "General group guidance; verify the exact species."
  },
  aquariumSetup: {
    value: "Use sand or fine gravel to protect sensitive barbels. Smaller or shy species may need plants and cover; many catfish appreciate wood, pots or caves, while large active species need open space. A filter is essential.",
    sourceIds: ["oata-freshwater-catfish"],
    note: "Group-level guidance; tank layout must match the adult size and behaviour of the exact species."
  },
  socialNeeds: {
    value: "Some Corydoras species should be kept in groups of at least five; other catfish may be solitary and need space.",
    sourceIds: ["oata-freshwater-catfish"],
    note: "Do not apply the Corydoras group recommendation to every catfish."
  },
  cautions: {
    value: "Catfish range from small peaceful species to very large predators. Check adult size and compatibility before choosing tankmates; many have fin spines and should be handled carefully.",
    sourceIds: ["oata-freshwater-catfish"],
    note: "Group-level warning; this profile does not determine whether an individual species is safe for a community tank."
  },
  unknownFields: ["species-specific natural habitat", "species-specific adult size", "minimum tank volume for this exact species", "species-specific diet proportions", "exact social requirements", "fine-grained compatibility"]
};

const gouramiFoodProfile: FishCareProfile = {
  diet: { value: "Omnivorous; the source gives group-level guidance for gouramis and paradise fish.", sourceIds: ["oata-gouramis"] },
  foodOptions: { value: { prepared: ["Quality tropical flakes", "Granules", "Pellets"], frozen: ["Daphnia", "Small bloodworms", "Tubifex"], live: ["Daphnia", "Small bloodworms", "Tubifex"], notes: ["Offer only what the fish can eat within a few minutes; remove uneaten food."] }, sourceIds: ["oata-gouramis"], note: "Group-level OATA guidance. Species vary in adult size, temperament and feeding behaviour; check the exact gourami." },
  unknownFields: ["species-specific portions", "adult size", "temperature", "pH", "GH", "KH", "minimum tank volume", "social needs", "fine-grained compatibility"]
};

const rainbowfishFoodProfile: FishCareProfile = {
  diet: { value: "Omnivorous; the source gives group-level rainbowfish feeding guidance.", sourceIds: ["oata-rainbowfish"] },
  foodOptions: { value: { prepared: ["Quality flakes", "Granules"], frozen: ["Daphnia", "Small bloodworms", "Tubifex", "Brine shrimp for larger species"], live: ["Daphnia", "Small bloodworms", "Tubifex", "Brine shrimp for larger species"], notes: ["Larger rainbowfish may need larger food items; match food size to the exact species."] }, sourceIds: ["oata-rainbowfish"], note: "Group-level OATA guidance. Do not assume the same food size suits every rainbowfish." },
  unknownFields: ["species-specific portions", "adult size", "temperature", "pH", "GH", "KH", "minimum tank volume", "social needs", "fine-grained compatibility"]
};

const killifishFoodProfile: FishCareProfile = {
  naturalHabitat: { value: "Killifish occur in Africa, Asia, and North and South America; many species inhabit small pools that may dry periodically.", sourceIds: ["oata-killifish"], note: "Broad group-level distribution and habitat summary; the ecology and seasonal strategy vary substantially by species." },
  temperatureC: { value: { min: 22, max: 27 }, sourceIds: ["oata-killifish"], note: "General group guidance; confirm species-specific conditions." },
  ph: { value: { min: 6, max: 7.5 }, sourceIds: ["oata-killifish"], note: "General group guidance; confirm species-specific conditions." },
  ghDgh: { value: { min: 4, max: 12 }, sourceIds: ["oata-killifish"], note: "General group guidance; confirm species-specific conditions." },
  khDkh: { value: { min: 3, max: 10 }, sourceIds: ["oata-killifish"], note: "General group guidance; confirm species-specific conditions." },
  socialNeeds: { value: "The care sheet suggests keeping at least three, often with two females per male to reduce stress.", sourceIds: ["oata-killifish"], note: "Group-level advice; some species require specialist or species-only setups." },
  aquariumSetup: { value: "Use a filtered aquarium with a secure cover; provide plants and cover, while allowing open swimming space for larger species.", sourceIds: ["oata-killifish"], note: "General group-level setup; match layout to the exact species." },
  cautions: { value: "Some killifish are shy or may be bullied; some males can be aggressive and larger-mouthed species may eat smaller tankmates.", sourceIds: ["oata-killifish"], note: "Group-level compatibility warning; check the exact species." },
  diet: { value: "Omnivorous; the source gives group-level killifish feeding guidance.", sourceIds: ["oata-killifish"] },
  foodOptions: { value: { prepared: ["Quality flakes", "Granules"], frozen: ["Daphnia", "Brine shrimp", "Tubifex"], live: ["Daphnia", "Brine shrimp", "Tubifex"], notes: ["Some killifish are shy or have specialist needs; confirm the exact species and feeding response."] }, sourceIds: ["oata-killifish"], note: "Group-level OATA guidance; not every killifish species has identical feeding or habitat needs." },
  unknownFields: ["species-specific portions", "adult size", "temperature", "pH", "GH", "KH", "minimum tank volume", "social needs", "fine-grained compatibility"]
};

const dwarfCichlidFoodProfile: FishCareProfile = {
  diet: { value: "Omnivorous; the source gives group-level dwarf cichlid feeding guidance.", sourceIds: ["oata-dwarf-cichlids"] },
  foodOptions: { value: { prepared: ["Quality flakes", "Granules"], frozen: ["Daphnia", "Brine shrimp", "Tubifex"], live: ["Daphnia", "Brine shrimp", "Tubifex"], notes: ["Offer appropriately sized portions and remove uneaten food."] }, sourceIds: ["oata-dwarf-cichlids"], note: "Group-level OATA guidance for dwarf cichlids; species-specific requirements still need review." },
  unknownFields: ["species-specific portions", "adult size", "temperature", "pH", "GH", "KH", "minimum tank volume", "social needs", "fine-grained compatibility"]
};

const americanCichlidFoodProfile: FishCareProfile = {
  diet: { value: "Generally omnivorous, with many American cichlids preferring meaty foods; food size varies with species.", sourceIds: ["oata-american-cichlids"] },
  foodOptions: { value: { prepared: ["Specialised cichlid pellets", "Specialised cichlid granules"], frozen: ["Daphnia, brine shrimp or bloodworms for smaller species", "Cockles, lancefish or prawns for larger species"], live: [], notes: ["Choose the food type and particle size for the exact species and its adult size; do not feed large meaty items to small fish."] }, sourceIds: ["oata-american-cichlids"], note: "Group-level OATA guidance for American cichlids; it deliberately separates small-species and large-species foods." },
  unknownFields: ["species-specific portions", "adult size", "temperature", "pH", "GH", "KH", "minimum tank volume", "social needs", "fine-grained compatibility"]
};

const bettaSpeciesProfile: FishCareProfile = {
  naturalHabitat: { value: "Still or sluggish freshwater habitats in central Thailand, including vegetated rice paddies, swamps, ditches and ponds.", sourceIds: ["seriouslyfish-betta-splendens"] },
  adultSizeCm: { value: { max: 7, note: "Maximum standard length reported by the species profile; not total length." }, sourceIds: ["seriouslyfish-betta-splendens"] },
  temperament: { value: "Territorial; ornamental males are best maintained alone. Do not assume an individual is community-safe because it tolerates tankmates temporarily.", sourceIds: ["seriouslyfish-betta-splendens"] },
  tankZone: { value: "varies", sourceIds: ["seriouslyfish-betta-splendens"], note: "Uses the water column and must be able to reach the surface." },
  temperatureC: { value: { min: 22, max: 30 }, sourceIds: ["seriouslyfish-betta-splendens"] },
  ph: { value: { min: 6, max: 8 }, sourceIds: ["seriouslyfish-betta-splendens"] },
  ghDgh: { value: { min: 1, max: 15 }, sourceIds: ["seriouslyfish-betta-splendens"] },
  minimumTankLitres: { value: { value: 41, context: "Approximate volume derived from the source's 45 × 30 cm recommended base footprint at a nominal 30 cm water height; footprint and swimming space matter, so this is not a universal stocking guarantee." }, sourceIds: ["seriouslyfish-betta-splendens"] },
  socialNeeds: { value: "Default to a single Betta splendens. The source does not recommend it for a standard community aquarium; avoid routine group or mixed-sex stocking assumptions.", sourceIds: ["seriouslyfish-betta-splendens"] },
  diet: { value: "Predatory/insectivorous tendency; offer a varied, appropriately sized Betta diet rather than relying on plant-based foods.", sourceIds: ["seriouslyfish-betta-splendens"] },
  foodOptions: { value: { prepared: ["Quality Betta-appropriate dried food"], frozen: ["Daphnia", "Artemia", "Chironomid larvae (bloodworm)"], live: ["Daphnia", "Artemia", "Small insects"], notes: ["Use suitably small portions and avoid overfeeding. These are source-listed options, not a required shopping list."] }, sourceIds: ["seriouslyfish-betta-splendens"] },
  aquariumSetup: { value: "Use a well-planted, shaded aquarium with surface cover and shelter, gentle water movement, and a secure cover. Leave access to the surface for air breathing.", sourceIds: ["seriouslyfish-betta-splendens"] },
  cautions: { value: "Avoid strong currents and do not keep in tiny jars or bowls. Do not treat compatibility as guaranteed; the source recommends the species be kept alone in most cases.", sourceIds: ["seriouslyfish-betta-splendens"] },
  unknownFields: ["KH", "lifespan", "individual strain-specific differences", "health screening protocol"]
};

const neonTetraProfile: FishCareProfile = {
  naturalHabitat: { value: "Forest streams and tributaries in the upper Amazon region, commonly with acidic, soft water and leaf litter.", sourceIds: ["seriouslyfish-neon-tetra"] },
  adultSizeCm: { value: { max: 3, note: "Maximum standard length reported by the species profile; not total length." }, sourceIds: ["seriouslyfish-neon-tetra"] },
  temperament: { value: "Generally peaceful and suitable for a carefully planned community with similarly sized, non-predatory fish.", sourceIds: ["seriouslyfish-neon-tetra"] },
  tankZone: { value: "midwater", sourceIds: ["seriouslyfish-neon-tetra"] },
  temperatureC: { value: { min: 21, max: 25 }, sourceIds: ["seriouslyfish-neon-tetra"] },
  ph: { value: { min: 4, max: 7.5 }, sourceIds: ["seriouslyfish-neon-tetra"] },
  ghDgh: { value: { min: 1, max: 12 }, sourceIds: ["seriouslyfish-neon-tetra"] },
  minimumTankLitres: { value: { value: 54, context: "Approximate volume derived from the source's recommended 60 × 30 cm aquarium base at a nominal 30 cm water height; use the footprint recommendation and allow more space where possible." }, sourceIds: ["seriouslyfish-neon-tetra"] },
  socialNeeds: { value: "A shoaling species; the source recommends a group of at least 8–10 specimens.", sourceIds: ["seriouslyfish-neon-tetra"] },
  diet: { value: "Omnivorous, taking small invertebrates and other small food items in nature; provide a varied aquarium diet.", sourceIds: ["seriouslyfish-neon-tetra"] },
  foodOptions: { value: { prepared: ["Quality small dried food"], frozen: ["Chironomid larvae (bloodworm)", "Mosquito larvae", "Daphnia", "Moina"], live: ["Chironomid larvae (bloodworm)", "Mosquito larvae", "Daphnia", "Moina"], notes: ["Choose food small enough for the fish. Live and frozen items supplement a quality prepared food."] }, sourceIds: ["seriouslyfish-neon-tetra"] },
  aquariumSetup: { value: "A planted or natural-style aquarium with subdued lighting, cover, stable water and suitable swimming room is appropriate.", sourceIds: ["seriouslyfish-neon-tetra"] },
  cautions: { value: "The source notes variable quality in commercially bred stock and recommends careful observation when selecting fish. Do not add to a biologically immature aquarium.", sourceIds: ["seriouslyfish-neon-tetra"] },
  unknownFields: ["KH", "exact lifespan", "strain-specific needs", "disease diagnosis/treatment"]
};

const greenNeonProfile: FishCareProfile = {
  naturalHabitat: { value: "Blackwater tributary environments with slow to moderate flow, overhanging vegetation, sandy substrates, roots and leaf litter.", sourceIds: ["seriouslyfish-green-neon"] },
  adultSizeCm: { value: { max: 2.5, note: "Maximum standard length reported by the species profile; not total length." }, sourceIds: ["seriouslyfish-green-neon"] },
  temperament: { value: "Peaceful, but its small size and specialised water needs make it unsuitable for many general community setups.", sourceIds: ["seriouslyfish-green-neon"] },
  tankZone: { value: "midwater", sourceIds: ["seriouslyfish-green-neon"] },
  temperatureC: { value: { min: 24, max: 27 }, sourceIds: ["seriouslyfish-green-neon"] },
  ph: { value: { min: 3, max: 6.5 }, sourceIds: ["seriouslyfish-green-neon"], note: "The broad source range includes very acidic water; do not chase extreme pH values or make rapid adjustments. Stable, species-appropriate water is essential." },
  ghDgh: { value: { min: 1, max: 8 }, sourceIds: ["seriouslyfish-green-neon"] },
  minimumTankLitres: { value: { value: 41, context: "Approximate volume derived from the source's recommended 45 × 30 cm base footprint at a nominal 30 cm water height; footprint and group needs matter more than this approximate volume alone." }, sourceIds: ["seriouslyfish-green-neon"] },
  socialNeeds: { value: "A gregarious shoaling species; the source recommends at least 8–10 specimens.", sourceIds: ["seriouslyfish-green-neon"] },
  diet: { value: "Omnivorous, taking small invertebrates and other small food items in nature; provide a varied aquarium diet.", sourceIds: ["seriouslyfish-green-neon"] },
  foodOptions: { value: { prepared: ["Quality small dried food"], frozen: ["Chironomid larvae (bloodworm)", "Mosquito larvae", "Daphnia", "Moina"], live: ["Chironomid larvae (bloodworm)", "Mosquito larvae", "Daphnia", "Moina"], notes: ["Select appropriately small food. Live and frozen foods supplement prepared food."] }, sourceIds: ["seriouslyfish-green-neon"] },
  aquariumSetup: { value: "Use a mature, stable, well-planted or natural-style aquarium with subdued lighting, cover, roots and leaf litter; avoid sudden changes in water conditions.", sourceIds: ["seriouslyfish-green-neon"] },
  cautions: { value: "The source describes wild-caught trade fish as potentially sensitive, especially after import, and warns against biologically immature aquariums. Do not use this profile to infer compatibility with larger fish.", sourceIds: ["seriouslyfish-green-neon"] },
  unknownFields: ["KH", "lifespan", "specific captive-bred line variation", "disease diagnosis/treatment"]
};



const platySpeciesProfile: FishCareProfile = {
  naturalHabitat: { value: "Streams and rivers along the Atlantic coastal plain of Mexico, Guatemala, Belize and Nicaragua.", sourceIds: ["seriouslyfish-platy"] },
  adultSizeCm: { value: { max: 5, note: "Maximum standard length reported by the species profile; not total length." }, sourceIds: ["seriouslyfish-platy"] },
  temperament: { value: "Very peaceful.", sourceIds: ["seriouslyfish-platy"] },
  temperatureC: { value: { min: 20, max: 26 }, sourceIds: ["seriouslyfish-platy"] },
  ph: { value: { min: 7, max: 8.2 }, sourceIds: ["seriouslyfish-platy"] },
  ghDgh: { value: { min: 10, max: 30 }, sourceIds: ["seriouslyfish-platy"] },
  minimumTankLitres: { value: { value: 54, context: "Approximate volume derived from the source's 60 × 30 cm base footprint at 30 cm nominal water height; preserve the footprint recommendation." }, sourceIds: ["seriouslyfish-platy"] },
  foodOptions: { value: { prepared: ["Suitable quality dried foods"], frozen: [], live: [], notes: ["The source describes the species as unfussy and accepting frozen, live or dried foods, but does not specify a species-specific menu."] }, sourceIds: ["seriouslyfish-platy"] },
  cautions: { value: "Requires moderately hard or harder water and does not thrive in soft, acidic conditions. The source notes that commercial over-breeding/inbreeding can reduce hardiness.", sourceIds: ["seriouslyfish-platy"] },
  unknownFields: ["KH", "exact group size", "detailed diet proportions", "lifespan", "strain-specific differences"]
};

const swordtailSpeciesProfile: FishCareProfile = {
  naturalHabitat: { value: "Native to southeastern Mexico, Guatemala, Belize and Honduras; many aquarium strains are hybrids or selectively bred forms.", sourceIds: ["seriouslyfish-swordtail"] },
  adultSizeCm: { value: { max: 14, note: "Maximum standard length reported by the species profile; not total length." }, sourceIds: ["seriouslyfish-swordtail"] },
  temperatureC: { value: { min: 16, max: 28 }, sourceIds: ["seriouslyfish-swordtail"] },
  ph: { value: { min: 7, max: 8 }, sourceIds: ["seriouslyfish-swordtail"] },
  ghDgh: { value: { min: 10, max: 25 }, sourceIds: ["seriouslyfish-swordtail"] },
  minimumTankLitres: { value: { value: 108, context: "Approximate volume derived from the source's 120 × 30 cm base footprint at a nominal 30 cm water height. The long swimming footprint is important for this larger livebearer." }, sourceIds: ["seriouslyfish-swordtail"] },
  socialNeeds: { value: "A group/shoal is recommended; the source summary does not provide an exact group count.", sourceIds: ["seriouslyfish-swordtail"] },
  cautions: { value: "Adult size and long swimming footprint must be considered before purchase. The aquarium trade contains many hybrid and selectively bred forms.", sourceIds: ["seriouslyfish-swordtail"] },
  unknownFields: ["diet", "temperament", "KH", "exact group size", "lifespan", "strain-specific differences"]
};

const mollySpeciesProfile: FishCareProfile = {
  naturalHabitat: { value: "Native range extends from Venezuela and Colombia north to Mexico; many aquarium fish are commercially produced.", sourceIds: ["seriouslyfish-molly"] },
  adultSizeCm: { value: { max: 8, note: "Maximum standard length reported by the species profile; not total length." }, sourceIds: ["seriouslyfish-molly"] },
  temperament: { value: "Peaceful, but tankmates must tolerate similar hard, alkaline water conditions.", sourceIds: ["seriouslyfish-molly"] },
  temperatureC: { value: { min: 21, max: 28 }, sourceIds: ["seriouslyfish-molly"] },
  ph: { value: { min: 7, max: 8.5 }, sourceIds: ["seriouslyfish-molly"] },
  ghDgh: { value: { min: 15, max: 30 }, sourceIds: ["seriouslyfish-molly"] },
  minimumTankLitres: { value: { value: 81, context: "Approximate volume derived from the source's 90 × 30 cm base footprint at 30 cm nominal water height; the swimming footprint matters." }, sourceIds: ["seriouslyfish-molly"] },
  foodOptions: { value: { prepared: ["Quality dried food", "Algae wafers"], frozen: [], live: [], notes: ["The source says a good proportion of the diet should contain vegetable matter, such as vegetable flake or blanched spinach."] }, sourceIds: ["seriouslyfish-molly"] },
  aquariumSetup: { value: "A planted aquarium is preferred; maintain the hard, alkaline water conditions required by this species.", sourceIds: ["seriouslyfish-molly"] },
  cautions: { value: "Does not do well long-term in soft or acidic water. The source explains that added salt is not necessary: calcium and magnesium hardness are the important minerals. Many trade morphs are less robust than wild-type fish.", sourceIds: ["seriouslyfish-molly"] },
  unknownFields: ["KH", "exact group/sex ratio", "lifespan", "morph-specific differences"]
};

const cherryBarbSpeciesProfile: FishCareProfile = {
  naturalHabitat: { value: "Endemic to the Kelani and Nilwala river basins in the wet zone of southwestern Sri Lanka; natural habitats are often shaded, sandy and leaf-littered.", sourceIds: ["seriouslyfish-cherry-barb"] },
  adultSizeCm: { value: { max: 5, note: "Maximum standard length reported by the species profile; not total length." }, sourceIds: ["seriouslyfish-cherry-barb"] },
  temperament: { value: "Generally very peaceful.", sourceIds: ["seriouslyfish-cherry-barb"] },
  temperatureC: { value: { min: 20, max: 27 }, sourceIds: ["seriouslyfish-cherry-barb"] },
  ph: { value: { min: 6, max: 8 }, sourceIds: ["seriouslyfish-cherry-barb"] },
  ghDgh: { value: { min: 2, max: 20 }, sourceIds: ["seriouslyfish-cherry-barb"] },
  minimumTankLitres: { value: { value: 54, context: "Approximate volume derived from the source's 60 × 30 cm minimum base footprint at 30 cm nominal water height." }, sourceIds: ["seriouslyfish-cherry-barb"] },
  socialNeeds: { value: "A schooling species; the source recommends at least 6–10 specimens.", sourceIds: ["seriouslyfish-cherry-barb"] },
  foodOptions: { value: { prepared: ["Quality dried flakes", "Small granules"], frozen: ["Bloodworms", "Daphnia", "Artemia"], live: ["Bloodworms", "Daphnia", "Artemia"], notes: ["The source recommends that some dried food include plant or algal content."] }, sourceIds: ["seriouslyfish-cherry-barb"] },
  aquariumSetup: { value: "A heavily planted setup with dark substrate; floating plants, driftwood/branches and leaf litter can provide a more natural arrangement.", sourceIds: ["seriouslyfish-cherry-barb"] },
  unknownFields: ["KH", "lifespan", "strain-specific differences"]
};

const dwarfGouramiSpeciesProfile: FishCareProfile = {
  naturalHabitat: { value: "Sluggish, heavily vegetated ponds, swamps, ditches, streams and irrigation canals in Pakistan, northern India and Bangladesh.", sourceIds: ["seriouslyfish-dwarf-gourami"] },
  adultSizeCm: { value: { max: 8.8, note: "Maximum standard length reported by the species profile; not total length." }, sourceIds: ["seriouslyfish-dwarf-gourami"] },
  temperament: { value: "Territorial.", sourceIds: ["seriouslyfish-dwarf-gourami"] },
  socialNeeds: { value: "The source rates a pair as the preferred social arrangement.", sourceIds: ["seriouslyfish-dwarf-gourami"] },
  temperatureC: { value: { min: 22, max: 27 }, sourceIds: ["seriouslyfish-dwarf-gourami"] },
  ph: { value: { min: 6, max: 7.5 }, sourceIds: ["seriouslyfish-dwarf-gourami"] },
  ghDgh: { value: { min: 2, max: 18 }, sourceIds: ["seriouslyfish-dwarf-gourami"] },
  minimumTankLitres: { value: { value: 56, context: "The source states a 60 × 30 × 30 cm (56 L) aquarium is just about large enough for a pair when appropriately arranged." }, sourceIds: ["seriouslyfish-dwarf-gourami"] },
  aquariumSetup: { value: "Use a heavily planted setup with shade, hiding places, floating vegetation and low water flow; avoid turbulent conditions.", sourceIds: ["seriouslyfish-dwarf-gourami"] },
  cautions: { value: "The source reports concerns about dwarf gourami iridovirus in mass-produced trade stock. Check stock health history carefully; this is not a diagnosis of an individual fish.", sourceIds: ["seriouslyfish-dwarf-gourami"] },
  unknownFields: ["KH", "specific diet", "compatibility by tankmate species", "lifespan", "strain-specific differences"]
};

const cardinalTetraProfile: FishCareProfile = {
  naturalHabitat: { value: "Rio Negro and Orinoco drainage systems in northern South America; some source populations are wild-caught.", sourceIds: ["seriouslyfish-cardinal-tetra"] },
  adultSizeCm: { value: { max: 3.5, note: "Maximum standard length reported by the species profile; not total length." }, sourceIds: ["seriouslyfish-cardinal-tetra"] },
  temperament: { value: "Peaceful shoaling fish; select similarly sized, non-predatory tankmates.", sourceIds: ["seriouslyfish-cardinal-tetra"] },
  temperatureC: { value: { min: 23, max: 29 }, sourceIds: ["seriouslyfish-cardinal-tetra"] },
  ph: { value: { min: 3.5, max: 7.5 }, sourceIds: ["seriouslyfish-cardinal-tetra"], note: "Broad source range, not a recommendation to rapidly adjust a home aquarium toward extreme acidity." },
  ghDgh: { value: { min: 1, max: 12 }, sourceIds: ["seriouslyfish-cardinal-tetra"] },
  minimumTankLitres: { value: { value: 54, context: "Approximate volume derived from the source's 60 × 30 cm recommended base footprint at a nominal 30 cm water height; use the footprint recommendation and allow more space where possible." }, sourceIds: ["seriouslyfish-cardinal-tetra"] },
  socialNeeds: { value: "A shoaling species; maintain an appropriate group rather than a solitary individual.", sourceIds: ["seriouslyfish-cardinal-tetra"] },
  cautions: { value: "Wild-caught fish are less tolerant of deteriorating water conditions than commercially produced stock; maintain stable, high-quality water.", sourceIds: ["seriouslyfish-cardinal-tetra"] },
  foodOptions: { value: { prepared: ["Quality small tropical flakes", "Small granules"], frozen: ["Daphnia", "Small bloodworms", "Tubifex"], live: ["Daphnia", "Small bloodworms", "Tubifex"], notes: ["Group-level OATA tetra guidance; confirm particle size and suitability for the individual fish."] }, sourceIds: ["oata-tetra-pencilfish"], note: "Food guidance is group-level, not cardinal-tetra-specific." },
  unknownFields: ["KH", "species-specific food preference", "exact minimum group size", "lifespan", "disease diagnosis/treatment"]
};

const zebraDanioSpeciesProfile: FishCareProfile = {
  naturalHabitat: { value: "Slow or still pools and mature rice paddies in India and Bangladesh.", sourceIds: ["seriouslyfish-zebra-danio"] },
  adultSizeCm: { value: { max: 5, note: "Maximum standard length reported by the species profile; not total length." }, sourceIds: ["seriouslyfish-zebra-danio"] },
  temperament: { value: "Peaceful and active; community choices still require size and behaviour checks.", sourceIds: ["seriouslyfish-zebra-danio"] },
  temperatureC: { value: { min: 18, max: 25 }, sourceIds: ["seriouslyfish-zebra-danio"] },
  ph: { value: { min: 6, max: 8 }, sourceIds: ["seriouslyfish-zebra-danio"] },
  ghDgh: { value: { min: 5, max: 20 }, sourceIds: ["seriouslyfish-zebra-danio"] },
  minimumTankLitres: { value: { value: 81, context: "Approximate volume derived from the source's 90 × 30 cm recommended aquarium base at a nominal 30 cm water height; this active species needs the recommended swimming footprint." }, sourceIds: ["seriouslyfish-zebra-danio"] },
  socialNeeds: { value: "A schooling species; the source recommends a group of at least 8–10 specimens.", sourceIds: ["seriouslyfish-zebra-danio"] },
  foodOptions: { value: { prepared: ["Quality dried tropical food"], frozen: ["Daphnia", "Artemia", "Bloodworms"], live: ["Daphnia", "Artemia", "Bloodworms"], notes: ["Offer a balanced diet and food pieces appropriate to the fish's mouth size."] }, sourceIds: ["seriouslyfish-zebra-danio"] },
  unknownFields: ["KH", "specific tank zone", "fine-grained compatibility", "lifespan", "strain-specific differences"]
};

const harlequinRasboraProfile: FishCareProfile = {
  naturalHabitat: { value: "Gently flowing forest streams and tributaries in southern Thailand, Peninsular Malaysia, Singapore and parts of the Greater Sunda Islands; some habitats are soft, weakly acidic and dimly lit.", sourceIds: ["seriouslyfish-harlequin-rasbora"] },
  adultSizeCm: { value: { max: 4.5, note: "Maximum standard length reported by the species profile; not total length." }, sourceIds: ["seriouslyfish-harlequin-rasbora"] },
  temperament: { value: "Very peaceful; a suitable resident for carefully planned community aquariums with similarly sized fish.", sourceIds: ["seriouslyfish-harlequin-rasbora"] },
  temperatureC: { value: { min: 21, max: 28 }, sourceIds: ["seriouslyfish-harlequin-rasbora"] },
  ph: { value: { min: 5, max: 7.5 }, sourceIds: ["seriouslyfish-harlequin-rasbora"] },
  ghDgh: { value: { min: 1, max: 12 }, sourceIds: ["seriouslyfish-harlequin-rasbora"] },
  minimumTankLitres: { value: { value: 54, context: "Approximate volume derived from the source's 60 × 30 cm recommended aquarium base at a nominal 30 cm water height; footprint and group size are important." }, sourceIds: ["seriouslyfish-harlequin-rasbora"] },
  socialNeeds: { value: "A schooling species; the source recommends at least 8–10 specimens.", sourceIds: ["seriouslyfish-harlequin-rasbora"] },
  foodOptions: { value: { prepared: ["Quality dried flakes", "Small granules"], frozen: ["Bloodworms", "Daphnia", "Artemia"], live: ["Bloodworms", "Daphnia", "Artemia"], notes: ["Offer suitably small portions; live/frozen foods complement prepared foods."] }, sourceIds: ["seriouslyfish-harlequin-rasbora"] },
  aquariumSetup: { value: "A well-furnished aquarium with shaded areas, wood or branches, sandy substrate and optional leaf litter; subdued lighting and floating vegetation can be beneficial.", sourceIds: ["seriouslyfish-harlequin-rasbora"] },
  cautions: { value: "Its small adult size must be considered when selecting tankmates. The source notes aquarium-trade specimens may include more than one lineage, so identity can require care.", sourceIds: ["seriouslyfish-harlequin-rasbora"] },
  unknownFields: ["KH", "lifespan", "captive-strain-specific needs"]
};

const pepperCoryProfile: FishCareProfile = {
  adultSizeCm: { value: { max: 7, note: "Maximum standard length reported by the source under the updated name Hoplisoma paleatum; not total length." }, sourceIds: ["seriouslyfish-pepper-cory"] },
  temperament: { value: "Peaceful.", sourceIds: ["seriouslyfish-pepper-cory"] },
  temperatureC: { value: { min: 22, max: 26 }, sourceIds: ["seriouslyfish-pepper-cory"] },
  ph: { value: { min: 6, max: 7 }, sourceIds: ["seriouslyfish-pepper-cory"] },
  ghDgh: { value: { min: 0, max: 12 }, sourceIds: ["seriouslyfish-pepper-cory"] },
  minimumTankLitres: { value: { value: 69, context: "Approximate volume derived from the source's 61 × 38 cm recommended base footprint at a nominal 30 cm water height; retain the footprint guidance rather than treating this as a stocking calculator." }, sourceIds: ["seriouslyfish-pepper-cory"] },
  socialNeeds: { value: "A social species that needs to be kept in a group; the source summary does not state a precise group count.", sourceIds: ["seriouslyfish-pepper-cory"] },
  unknownFields: ["taxonomy reconciliation from Corydoras paleatus to Hoplisoma paleatum", "diet", "tank zone", "KH", "aquarium setup", "species-specific group count", "cautions"]
};

const fish: FishSpecies[] = [
  {
    id: "betta-splendens",
    commonName: "Siamese fighting fish (Betta)", scientificName: "Betta splendens",
    aliases: ["Betta", "Siamese fighting fish"], group: "Betta and labyrinth fish",
    waterType: "freshwater", profileStatus: "partial", profile: bettaSpeciesProfile
  },
  {
    id: "poecilia-reticulata",
    commonName: "Guppy", scientificName: "Poecilia reticulata",
    aliases: ["Fancy guppy", "Millionfish"], group: "Livebearers", waterType: "freshwater",
    profileStatus: "partial", profile: guppyProfile
  },
  {
    id: "poecilia-wingei",
    commonName: "Endler's livebearer", scientificName: "Poecilia wingei",
    aliases: ["Endler guppy", "Endler"], group: "Livebearers", waterType: "freshwater",
    profileStatus: "needs_review"
  },
  {
    id: "poecilia-sphenops",
    commonName: "Common molly", scientificName: "Poecilia sphenops",
    aliases: ["Molly", "Black molly"], group: "Livebearers", waterType: "freshwater",
    profileStatus: "partial", profile: mollySpeciesProfile
  },
  {
    id: "poecilia-latipinna",
    commonName: "Sailfin molly", scientificName: "Poecilia latipinna",
    aliases: ["Sailfin"], group: "Livebearers", waterType: "variable", profileStatus: "needs_review"
  },
  {
    id: "xiphophorus-maculatus",
    commonName: "Platy", scientificName: "Xiphophorus maculatus",
    aliases: ["Southern platyfish", "Moon platy"], group: "Livebearers", waterType: "freshwater", profileStatus: "partial", profile: platySpeciesProfile
  },
  {
    id: "xiphophorus-hellerii",
    commonName: "Swordtail", scientificName: "Xiphophorus hellerii",
    aliases: ["Green swordtail"], group: "Livebearers", waterType: "freshwater", profileStatus: "partial", profile: swordtailSpeciesProfile
  },
  {
    id: "paracheirodon-innesi",
    commonName: "Neon tetra", scientificName: "Paracheirodon innesi",
    aliases: ["Neon"], group: "Tetras", waterType: "freshwater",
    profileStatus: "partial", profile: neonTetraProfile
  },  {
    id: "paracheirodon-axelrodi",
    commonName: "Cardinal tetra", scientificName: "Paracheirodon axelrodi",
    aliases: ["Cardinal"], group: "Tetras", waterType: "freshwater", profileStatus: "partial", profile: cardinalTetraProfile
  },
  {
    id: "hyphessobrycon-herbertaxelrodi",
    commonName: "Black neon tetra", scientificName: "Hyphessobrycon herbertaxelrodi",
    aliases: ["Black neon"], group: "Tetras", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "hemigrammus-erythrozonus",
    commonName: "Glowlight tetra", scientificName: "Hemigrammus erythrozonus",
    aliases: ["Glowlight"], group: "Tetras", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "hyphessobrycon-megalopterus",
    commonName: "Black phantom tetra", scientificName: "Hyphessobrycon megalopterus",
    aliases: ["Black phantom"], group: "Tetras", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "danio-rerio",
    commonName: "Zebra danio", scientificName: "Danio rerio",
    aliases: ["Zebra fish", "Zebrafish"], group: "Danios", waterType: "freshwater", profileStatus: "partial", profile: zebraDanioSpeciesProfile
  },
  {
    id: "danio-margaritatus",
    commonName: "Celestial pearl danio", scientificName: "Danio margaritatus",
    aliases: ["Galaxy rasbora", "CPD"], group: "Danios", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "trigonostigma-heteromorpha",
    commonName: "Harlequin rasbora", scientificName: "Trigonostigma heteromorpha",
    aliases: ["Harlequin"], group: "Rasboras", waterType: "freshwater", profileStatus: "partial", profile: harlequinRasboraProfile
  },
  {
    id: "boraras-brigittae",
    commonName: "Chili rasbora", scientificName: "Boraras brigittae",
    aliases: ["Mosquito rasbora"], group: "Rasboras", waterType: "freshwater", profileStatus: "partial", profile: { ...rasboraProfile, cautions: { value: "This is a tiny Boraras species: do not house with fish large enough to eat it. Confirm exact species-specific needs before stocking.", sourceIds: ["oata-rasboras"] } }
  },
  {
    id: "puntigrus-tetrazona",
    commonName: "Tiger barb", scientificName: "Puntigrus tetrazona",
    aliases: ["Sumatra barb"], group: "Barbs", waterType: "freshwater", profileStatus: "partial", profile: tigerBarbProfile
  },
  {
    id: "puntius-titteya",
    commonName: "Cherry barb", scientificName: "Puntius titteya",
    aliases: ["Cherry barb"], group: "Barbs", waterType: "freshwater", profileStatus: "partial", profile: cherryBarbSpeciesProfile
  },
  {
    id: "corydoras-aeneus",
    commonName: "Bronze corydoras", scientificName: "Corydoras aeneus",
    aliases: ["Bronze cory", "Albino cory (cultivated form)"], group: "Corydoras and small catfish", waterType: "freshwater", profileStatus: "partial", profile: bronzeCoryProfile
  },
  {
    id: "corydoras-panda",
    commonName: "Panda corydoras", scientificName: "Corydoras panda",
    aliases: ["Panda cory"], group: "Corydoras and small catfish", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "corydoras-pygmaeus",
    commonName: "Pygmy corydoras", scientificName: "Corydoras pygmaeus",
    aliases: ["Pygmy cory"], group: "Corydoras and small catfish", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "ancistrus-cf-cirrhosus",
    commonName: "Bristlenose pleco", scientificName: "Ancistrus cf. cirrhosus",
    aliases: ["Bristlenose catfish"], group: "Plecos and suckermouth catfish", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "hypostomus-plecostomus",
    commonName: "Common pleco", scientificName: "Hypostomus plecostomus",
    aliases: ["Suckermouth catfish", "Common plecostomus"], group: "Plecos and suckermouth catfish", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "otocinclus-affinis",
    commonName: "Otocinclus catfish", scientificName: "Otocinclus affinis",
    aliases: ["Oto", "Dwarf suckermouth"], group: "Plecos and suckermouth catfish", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "trichogaster-chuna",
    commonName: "Honey gourami", scientificName: "Trichogaster chuna",
    aliases: ["Honey dwarf gourami"], group: "Gouramis", waterType: "freshwater", profileStatus: "partial", profile: gouramiFoodProfile
  },
  {
    id: "trichopodus-leerii",
    commonName: "Pearl gourami", scientificName: "Trichopodus leerii",
    aliases: ["Mosaic gourami"], group: "Gouramis", waterType: "freshwater", profileStatus: "partial", profile: gouramiFoodProfile
  },
  {
    id: "trichopodus-trichopterus",
    commonName: "Three-spot gourami", scientificName: "Trichopodus trichopterus",
    aliases: ["Blue gourami", "Opaline gourami"], group: "Gouramis", waterType: "freshwater", profileStatus: "partial", profile: gouramiFoodProfile
  },
  {
    id: "pterophyllum-scalare",
    commonName: "Freshwater angelfish", scientificName: "Pterophyllum scalare",
    aliases: ["Angelfish"], group: "Cichlids", waterType: "freshwater", profileStatus: "partial", profile: americanCichlidFoodProfile
  },
  {
    id: "symphysodon-aequifasciatus",
    commonName: "Discus", scientificName: "Symphysodon aequifasciatus",
    aliases: ["Blue discus"], group: "Cichlids", waterType: "freshwater", profileStatus: "partial", profile: americanCichlidFoodProfile
  },
  {
    id: "mikrogeophagus-ramirezi",
    commonName: "German blue ram", scientificName: "Mikrogeophagus ramirezi",
    aliases: ["Ram cichlid", "Blue ram"], group: "Cichlids", waterType: "freshwater", profileStatus: "partial", profile: dwarfCichlidFoodProfile
  },
  {
    id: "astronotus-ocellatus",
    commonName: "Oscar", scientificName: "Astronotus ocellatus",
    aliases: ["Oscar cichlid", "Tiger oscar"], group: "Cichlids", waterType: "freshwater", profileStatus: "partial", profile: americanCichlidFoodProfile
  },
  {
    id: "labidochromis-caeruleus",
    commonName: "Electric yellow lab", scientificName: "Labidochromis caeruleus",
    aliases: ["Yellow lab cichlid"], group: "Cichlids", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    ...goldfish("carassius-auratus", "Goldfish", "Carassius auratus", ["Common goldfish"]),
    forms: ["Common", "Comet", "Shubunkin", "Fantail", "Oranda", "Ryukin", "Black moor", "Ranchu"]
  },
  {
    id: "tanichthys-albonubes",
    commonName: "White cloud mountain minnow", scientificName: "Tanichthys albonubes",
    aliases: ["White cloud minnow"], group: "Goldfish and coldwater", waterType: "freshwater", profileStatus: "partial", profile: whiteCloudProfile
  },
  {
    id: "melanotaenia-boesemani",
    commonName: "Boesemani rainbowfish", scientificName: "Melanotaenia boesemani",
    aliases: ["Boesemani"], group: "Rainbowfish", waterType: "freshwater", profileStatus: "partial", profile: rainbowfishFoodProfile
  },
  {
    id: "pseudomugil-gertrudae",
    commonName: "Spotted blue-eye", scientificName: "Pseudomugil gertrudae",
    aliases: ["Gertrude's blue-eye"], group: "Rainbowfish", waterType: "freshwater", profileStatus: "partial", profile: rainbowfishFoodProfile
  },
  {
    id: "fundulopanchax-gardneri",
    commonName: "Gardner's killifish", scientificName: "Fundulopanchax gardneri",
    aliases: ["Steel-blue killifish"], group: "Killifish", waterType: "freshwater", profileStatus: "partial", profile: killifishFoodProfile
  },
  {
    id: "chromobotia-macracanthus",
    commonName: "Clown loach", scientificName: "Chromobotia macracanthus",
    aliases: ["Tiger botia"], group: "Loaches", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "kuhlii-pangio",
    commonName: "Kuhli loach", scientificName: "Pangio kuhlii",
    aliases: ["Coolie loach"], group: "Loaches", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "misgurnus-anguillicaudatus",
    commonName: "Weather loach", scientificName: "Misgurnus anguillicaudatus",
    aliases: ["Dojo loach"], group: "Loaches", waterType: "freshwater", profileStatus: "partial", profile: weatherLoachProfile
  },

  // Expanded freshwater aquarium species index. Care values stay unset until
  // they have been checked against species-specific, attributable references.
  { id: "hyphessobrycon-pulchripinnis", commonName: "Lemon tetra", scientificName: "Hyphessobrycon pulchripinnis", aliases: ["Lemon"], group: "Tetras", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "hyphessobrycon-amandae", commonName: "Ember tetra", scientificName: "Hyphessobrycon amandae", aliases: ["Fire tetra"], group: "Tetras", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "hemigrammus-rhodostomus", commonName: "Rummy-nose tetra", scientificName: "Hemigrammus rhodostomus", aliases: ["Rummynose tetra"], group: "Tetras", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "gymnocorymbus-ternetzi", commonName: "Black skirt tetra", scientificName: "Gymnocorymbus ternetzi", aliases: ["Black widow tetra"], group: "Tetras", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "hyphessobrycon-eques", commonName: "Serpae tetra", scientificName: "Hyphessobrycon eques", aliases: ["Red minor tetra"], group: "Tetras", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "phenacogrammus-interruptus", commonName: "Congo tetra", scientificName: "Phenacogrammus interruptus", aliases: ["Congo"], group: "Tetras", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "pristella-maxillaris", commonName: "X-ray tetra", scientificName: "Pristella maxillaris", aliases: ["Pristella tetra"], group: "Tetras", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "nematobrycon-palmeri", commonName: "Emperor tetra", scientificName: "Nematobrycon palmeri", aliases: ["Emperor"], group: "Tetras", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "hyphessobrycon-erythrostigma", commonName: "Bleeding heart tetra", scientificName: "Hyphessobrycon erythrostigma", aliases: ["Bleeding-heart tetra"], group: "Tetras", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "aphyocharax-anisitsi", commonName: "Bloodfin tetra", scientificName: "Aphyocharax anisitsi", aliases: ["Bloodfin"], group: "Tetras", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "boehlkea-fredcochui", commonName: "Blue tetra", scientificName: "Boehlkea fredcochui", aliases: ["Cochu's blue tetra"], group: "Tetras", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "hyphessobrycon-bentosi", commonName: "Ornate tetra", scientificName: "Hyphessobrycon bentosi", aliases: ["White-tip tetra"], group: "Tetras", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "trigonostigma-espei", commonName: "Lambchop rasbora", scientificName: "Trigonostigma espei", aliases: ["Espe's rasbora"], group: "Rasboras", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "trigonostigma-hengeli", commonName: "Glowlight rasbora", scientificName: "Trigonostigma hengeli", aliases: ["Hengeli rasbora"], group: "Rasboras", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "boraras-merah", commonName: "Phoenix rasbora", scientificName: "Boraras merah", aliases: ["Red micro rasbora"], group: "Rasboras", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "boraras-urophthalmoides", commonName: "Exclamation point rasbora", scientificName: "Boraras urophthalmoides", aliases: ["Least rasbora"], group: "Rasboras", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "danio-albolineatus", commonName: "Pearl danio", scientificName: "Danio albolineatus", aliases: ["Pearl zebra danio"], group: "Danios", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "devario-aequipinnatus", commonName: "Giant danio", scientificName: "Devario aequipinnatus", aliases: ["Giant zebra danio"], group: "Danios", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "danio-frankei", commonName: "Leopard danio", scientificName: "Danio frankei", aliases: ["Leopard zebra danio"], group: "Danios", waterType: "freshwater", profileStatus: "partial", profile: danioProfile },
  { id: "pethia-nigrofasciata", commonName: "Black ruby barb", scientificName: "Pethia nigrofasciata", aliases: ["Purple-headed barb"], group: "Barbs", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "pethia-conchonius", commonName: "Rosy barb", scientificName: "Pethia conchonius", aliases: ["Red barb"], group: "Barbs", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "pethia-cumingi", commonName: "Gold barb", scientificName: "Pethia cumingii", aliases: ["Cuming's barb"], group: "Barbs", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "sahyadria-denisonii", commonName: "Denison barb", scientificName: "Sahyadria denisonii", aliases: ["Roseline shark", "Red-line torpedo barb"], group: "Barbs", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "dawkinsia-arulius", commonName: "Arulius barb", scientificName: "Dawkinsia arulius", aliases: ["Arulius"], group: "Barbs", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "puntius-sophore", commonName: "Pool barb", scientificName: "Puntius sophore", aliases: ["Spotfin swamp barb"], group: "Barbs", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "corydoras-paleatus", commonName: "Peppered corydoras", scientificName: "Corydoras paleatus", aliases: ["Peppered cory"], group: "Corydoras and small catfish", waterType: "freshwater", profileStatus: "partial", profile: pepperCoryProfile },
  { id: "corydoras-sterbai", commonName: "Sterbai corydoras", scientificName: "Corydoras sterbai", aliases: ["Sterbai cory"], group: "Corydoras and small catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "corydoras-julii", commonName: "Julii corydoras", scientificName: "Corydoras julii", aliases: ["Leopard cory"], group: "Corydoras and small catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "corydoras-arcuatus", commonName: "Skunk corydoras", scientificName: "Corydoras arcuatus", aliases: ["Skunk cory"], group: "Corydoras and small catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "corydoras-habrosus", commonName: "Salt and pepper corydoras", scientificName: "Corydoras habrosus", aliases: ["Dainty cory"], group: "Corydoras and small catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "hypancistrus-zebra", commonName: "Zebra pleco", scientificName: "Hypancistrus zebra", aliases: ["L046 zebra pleco"], group: "Plecos and suckermouth catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "panaqolus-maccus", commonName: "Clown pleco", scientificName: "Panaqolus maccus", aliases: ["L104 clown pleco"], group: "Plecos and suckermouth catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "chaetostoma-thomsoni", commonName: "Rubber lip pleco", scientificName: "Chaetostoma thomsoni", aliases: ["Rubbernose pleco"], group: "Plecos and suckermouth catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "botia-almorhae", commonName: "Yoyo loach", scientificName: "Botia almorhae", aliases: ["Pakistani loach"], group: "Loaches", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "botia-striata", commonName: "Zebra loach", scientificName: "Botia striata", aliases: ["Candystripe loach"], group: "Loaches", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "sewellia-lineolata", commonName: "Reticulated hillstream loach", scientificName: "Sewellia lineolata", aliases: ["Tiger hillstream loach"], group: "Loaches", waterType: "freshwater", profileStatus: "partial", profile: hillstreamLoachProfile },
  { id: "gastromyzon-punctulatus", commonName: "Borneo sucker", scientificName: "Gastromyzon punctulatus", aliases: ["Hillstream loach"], group: "Loaches", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "trichogaster-lalius", commonName: "Dwarf gourami", scientificName: "Trichogaster lalius", aliases: ["Colisa lalia"], group: "Gouramis", waterType: "freshwater", profileStatus: "partial", profile: dwarfGouramiSpeciesProfile },
  { id: "trichopsis-pumila", commonName: "Sparkling gourami", scientificName: "Trichopsis pumila", aliases: ["Pygmy gourami"], group: "Gouramis", waterType: "freshwater", profileStatus: "partial", profile: gouramiFoodProfile },
  { id: "macropodus-opercularis", commonName: "Paradise fish", scientificName: "Macropodus opercularis", aliases: ["Blue paradise fish"], group: "Betta and labyrinth fish", waterType: "freshwater", profileStatus: "partial", profile: gouramiFoodProfile },
  { id: "pelvicachromis-pulcher", commonName: "Kribensis", scientificName: "Pelvicachromis pulcher", aliases: ["Krib"], group: "Cichlids", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "amatitlania-nigrofasciata", commonName: "Convict cichlid", scientificName: "Amatitlania nigrofasciata", aliases: ["Zebra cichlid"], group: "Cichlids", waterType: "freshwater", profileStatus: "partial", profile: americanCichlidFoodProfile },
  { id: "thorichthys-meeki", commonName: "Firemouth cichlid", scientificName: "Thorichthys meeki", aliases: ["Firemouth"], group: "Cichlids", waterType: "freshwater", profileStatus: "partial", profile: americanCichlidFoodProfile },
  { id: "andinoacara-pulcher", commonName: "Blue acara", scientificName: "Andinoacara pulcher", aliases: ["Acara"], group: "Cichlids", waterType: "freshwater", profileStatus: "partial", profile: americanCichlidFoodProfile },
  { id: "heros-efasciatus", commonName: "Severum cichlid", scientificName: "Heros efasciatus", aliases: ["Banded cichlid"], group: "Cichlids", waterType: "freshwater", profileStatus: "partial", profile: americanCichlidFoodProfile },
  { id: "apistogramma-cacatuoides", commonName: "Cockatoo dwarf cichlid", scientificName: "Apistogramma cacatuoides", aliases: ["Cockatoo apisto"], group: "Cichlids", waterType: "freshwater", profileStatus: "partial", profile: dwarfCichlidFoodProfile },
  { id: "apistogramma-borellii", commonName: "Umbrella cichlid", scientificName: "Apistogramma borellii", aliases: ["Borelli's apisto"], group: "Cichlids", waterType: "freshwater", profileStatus: "partial", profile: dwarfCichlidFoodProfile },
  { id: "cleithracara-maronii", commonName: "Keyhole cichlid", scientificName: "Cleithracara maronii", aliases: ["Keyhole"], group: "Cichlids", waterType: "freshwater", profileStatus: "partial", profile: americanCichlidFoodProfile },
  { id: "geophagus-altifrons", commonName: "Altifrons eartheater", scientificName: "Geophagus altifrons", aliases: ["Eartheater cichlid"], group: "Cichlids", waterType: "freshwater", profileStatus: "partial", profile: americanCichlidFoodProfile },
  { id: "melanochromis-auratus", commonName: "Auratus cichlid", scientificName: "Melanochromis auratus", aliases: ["Golden mbuna"], group: "Cichlids", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "labidochromis-hongi", commonName: "Hongi cichlid", scientificName: "Labidochromis sp. 'Hongi'", aliases: ["Red-top hongi"], group: "Cichlids", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "julidochromis-transcriptus", commonName: "Masked julie", scientificName: "Julidochromis transcriptus", aliases: ["Dwarf julie"], group: "Cichlids", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "altolamprologus-calvus", commonName: "Calvus cichlid", scientificName: "Altolamprologus calvus", aliases: ["White calvus"], group: "Cichlids", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "xenotoca-eiseni", commonName: "Redtail goodeid", scientificName: "Xenotoca eiseni", aliases: ["Redtail splitfin"], group: "Livebearers", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "jordanella-floridae", commonName: "American flagfish", scientificName: "Jordanella floridae", aliases: ["Flagfish"], group: "Other freshwater", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "tanichthys-micagemmae", commonName: "Vietnamese white cloud", scientificName: "Tanichthys micagemmae", aliases: ["Vietnamese cardinal minnow"], group: "Goldfish and coldwater", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "melanotaenia-splendida", commonName: "Australian rainbowfish", scientificName: "Melanotaenia splendida", aliases: ["Splendid rainbowfish"], group: "Rainbowfish", waterType: "freshwater", profileStatus: "partial", profile: rainbowfishFoodProfile },
  { id: "pseudomugil-furcatus", commonName: "Forktail blue-eye", scientificName: "Pseudomugil furcatus", aliases: ["Forktail rainbowfish"], group: "Rainbowfish", waterType: "freshwater", profileStatus: "partial", profile: rainbowfishFoodProfile },
  { id: "pseudomugil-signifer", commonName: "Pacific blue-eye", scientificName: "Pseudomugil signifer", aliases: ["Southern blue-eye"], group: "Rainbowfish", waterType: "variable", profileStatus: "needs_review" },
  { id: "nothobranchius-guentheri", commonName: "Günther's killifish", scientificName: "Nothobranchius guentheri", aliases: ["Redtail notho"], group: "Killifish", waterType: "freshwater", profileStatus: "partial", profile: killifishFoodProfile },
  { id: "aphyosemion-australe", commonName: "Golden wonder killifish", scientificName: "Aphyosemion australe", aliases: ["Lyretail killifish"], group: "Killifish", waterType: "freshwater", profileStatus: "partial", profile: killifishFoodProfile },
  { id: "mystus-vittatus", commonName: "Striped dwarf catfish", scientificName: "Mystus vittatus", aliases: ["Striped catfish"], group: "Corydoras and small catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "hyalobagrus-flavus", commonName: "Yellow glass catfish", scientificName: "Hyalobagrus flavus", aliases: ["Golden glass catfish"], group: "Corydoras and small catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "hyalobagrus-platycephalus", commonName: "Flat-headed glass catfish", scientificName: "Hyalobagrus platycephalus", aliases: ["Glass catfish"], group: "Corydoras and small catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "otocinclus-macrospilus", commonName: "Dwarf oto", scientificName: "Otocinclus macrospilus", aliases: ["Otocinclus"], group: "Plecos and suckermouth catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "pterygoplichthys-gibbiceps", commonName: "Sailfin pleco", scientificName: "Pterygoplichthys gibbiceps", aliases: ["Leopard sailfin pleco"], group: "Plecos and suckermouth catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "hyphessobrycon-flammeus", commonName: "Flame tetra", scientificName: "Hyphessobrycon flammeus", aliases: ["Von Rio tetra"], group: "Tetras", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "hyphessobrycon-rosaceus", commonName: "Rosy tetra", scientificName: "Hyphessobrycon rosaceus", aliases: ["White-finned rosy tetra"], group: "Tetras", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "hyphessobrycon-sweglesi", commonName: "Red phantom tetra", scientificName: "Hyphessobrycon sweglesi", aliases: ["Red phantom"], group: "Tetras", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "hyphessobrycon-elachys", commonName: "Elachys tetra", scientificName: "Hyphessobrycon elachys", aliases: ["Dwarf tetra"], group: "Tetras", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "paracheirodon-simulans", commonName: "Green neon tetra", scientificName: "Paracheirodon simulans", aliases: ["False neon tetra"], group: "Tetras", waterType: "freshwater", profileStatus: "partial", profile: greenNeonProfile },
  { id: "hemigrammus-bleheri", commonName: "Rummy-nose tetra", scientificName: "Hemigrammus bleheri", aliases: ["Brilliant rummy-nose tetra"], group: "Tetras", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "hemigrammus-ocellifer", commonName: "Head-and-tail-light tetra", scientificName: "Hemigrammus ocellifer", aliases: ["Beacon tetra"], group: "Tetras", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "moenkhausia-pittieri", commonName: "Diamond tetra", scientificName: "Moenkhausia pittieri", aliases: ["Diamond characin"], group: "Tetras", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "moenkhausia-sanctaefilomenae", commonName: "Red-eye tetra", scientificName: "Moenkhausia sanctaefilomenae", aliases: ["Yellow-banded moenkhausia"], group: "Tetras", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "nannostomus-beckfordi", commonName: "Golden pencilfish", scientificName: "Nannostomus beckfordi", aliases: ["Beckford pencilfish"], group: "Tetras", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "boraras-maculatus", commonName: "Dwarf rasbora", scientificName: "Boraras maculatus", aliases: ["Spotted rasbora"], group: "Rasboras", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "danio-choprae", commonName: "Glowlight danio", scientificName: "Danio choprae", aliases: ["Choprae danio"], group: "Danios", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "devario-malabaricus", commonName: "Malabar danio", scientificName: "Devario malabaricus", aliases: ["Malabar zebra danio"], group: "Danios", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "dawkinsia-filamentosa", commonName: "Filament barb", scientificName: "Dawkinsia filamentosa", aliases: ["Blackspot barb"], group: "Barbs", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "systomus-rubripinnis", commonName: "Red-finned cigar barb", scientificName: "Systomus rubripinnis", aliases: ["Red-finned barb"], group: "Barbs", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "barbodes-binotatus", commonName: "Spotted barb", scientificName: "Barbodes binotatus", aliases: ["Two-spot barb"], group: "Barbs", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "corydoras-duplicareus", commonName: "Adolfoi corydoras", scientificName: "Corydoras duplicareus", aliases: ["Adolfo cory"], group: "Corydoras and small catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "corydoras-elegans", commonName: "Elegant corydoras", scientificName: "Corydoras elegans", aliases: ["Elegans cory"], group: "Corydoras and small catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "corydoras-ornatus", commonName: "Ornate corydoras", scientificName: "Corydoras ornatus", aliases: ["Ornate cory"], group: "Corydoras and small catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "corydoras-hastatus", commonName: "Tail-spot corydoras", scientificName: "Corydoras hastatus", aliases: ["Dwarf tail-spot cory"], group: "Corydoras and small catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "corydoras-melanotaenia", commonName: "Black-finned corydoras", scientificName: "Corydoras melanotaenia", aliases: ["Melanotaenia cory"], group: "Corydoras and small catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "peckoltia-compta", commonName: "Leopard frog pleco", scientificName: "Peckoltia compta", aliases: ["L134 leopard frog pleco"], group: "Plecos and suckermouth catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "baryancistrus-xanthellus", commonName: "Gold nugget pleco", scientificName: "Baryancistrus xanthellus", aliases: ["L018 gold nugget pleco"], group: "Plecos and suckermouth catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "otocinclus-vestitus", commonName: "Common oto", scientificName: "Otocinclus vestitus", aliases: ["Dwarf suckermouth catfish"], group: "Plecos and suckermouth catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "pseudogastromyzon-myiersi", commonName: "Myers hillstream loach", scientificName: "Pseudogastromyzon myersi", aliases: ["Chinese hillstream loach"], group: "Loaches", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "pangio-myersi", commonName: "Giant kuhli loach", scientificName: "Pangio myersi", aliases: ["Myers loach"], group: "Loaches", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "pangio-oblonga", commonName: "Black kuhli loach", scientificName: "Pangio oblonga", aliases: ["Java loach"], group: "Loaches", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "pangio-shelfordii", commonName: "Borneo kuhli loach", scientificName: "Pangio shelfordii", aliases: ["Shelford kuhli loach"], group: "Loaches", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "trichopodus-microlepis", commonName: "Moonlight gourami", scientificName: "Trichopodus microlepis", aliases: ["Moonbeam gourami"], group: "Gouramis", waterType: "freshwater", profileStatus: "partial", profile: gouramiFoodProfile },
  { id: "osphronemus-goramy", commonName: "Giant gourami", scientificName: "Osphronemus goramy", aliases: ["Common giant gourami"], group: "Gouramis", waterType: "freshwater", profileStatus: "partial", profile: gouramiFoodProfile },
  { id: "betta-imbellis", commonName: "Peaceful betta", scientificName: "Betta imbellis", aliases: ["Crescent betta"], group: "Betta and labyrinth fish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "betta-smaragdina", commonName: "Emerald betta", scientificName: "Betta smaragdina", aliases: ["Blue betta"], group: "Betta and labyrinth fish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "betta-mahachaiensis", commonName: "Mahachai betta", scientificName: "Betta mahachaiensis", aliases: ["Mahachai fighting fish"], group: "Betta and labyrinth fish", waterType: "brackish", profileStatus: "needs_review" },
  { id: "colisa-fasciata", commonName: "Banded gourami", scientificName: "Trichogaster fasciata", aliases: ["Striped gourami"], group: "Gouramis", waterType: "freshwater", profileStatus: "partial", profile: gouramiFoodProfile },
  { id: "pseudosphromenus-cupanus", commonName: "Spike-tailed paradise fish", scientificName: "Pseudosphromenus cupanus", aliases: ["Cupanus gourami"], group: "Betta and labyrinth fish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "badis-badis", commonName: "Blue badis", scientificName: "Badis badis", aliases: ["Badis"], group: "Other freshwater", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "dario-dario", commonName: "Scarlet badis", scientificName: "Dario dario", aliases: ["Scarlet gem"], group: "Other freshwater", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "tateurndina-ocellicauda", commonName: "Peacock gudgeon", scientificName: "Tateurndina ocellicauda", aliases: ["Peacock goby"], group: "Other freshwater", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "rhinogobius-duospilus", commonName: "White-cheeked goby", scientificName: "Rhinogobius duospilus", aliases: ["White-cheek goby"], group: "Other freshwater", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "stiphodon-semoni", commonName: "Semon stiphodon goby", scientificName: "Stiphodon semoni", aliases: ["Blue neon goby"], group: "Other freshwater", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "sicyopus-zosterophorum", commonName: "Zosterophorum goby", scientificName: "Sicyopus zosterophorum", aliases: ["Red-tailed goby"], group: "Other freshwater", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "oryzias-woworae", commonName: "Daisy ricefish", scientificName: "Oryzias woworae", aliases: ["Blue ricefish"], group: "Other freshwater", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "oryzias-latipes", commonName: "Japanese ricefish", scientificName: "Oryzias latipes", aliases: ["Medaka"], group: "Other freshwater", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "oryzias-javanicus", commonName: "Javanese ricefish", scientificName: "Oryzias javanicus", aliases: ["Java medaka"], group: "Other freshwater", waterType: "brackish", profileStatus: "needs_review" },
  { id: "aphanius-mento", commonName: "Mento toothcarp", scientificName: "Aphanius mento", aliases: ["Mento killifish"], group: "Killifish", waterType: "variable", profileStatus: "needs_review" },
  { id: "epiplatys-annulatus", commonName: "Clown killifish", scientificName: "Epiplatys annulatus", aliases: ["Rocket killifish"], group: "Killifish", waterType: "freshwater", profileStatus: "partial", profile: killifishFoodProfile },
  { id: "aphyosemion-bitaeniatum", commonName: "Two-striped lyretail", scientificName: "Aphyosemion bitaeniatum", aliases: ["Bitaeniatum killifish"], group: "Killifish", waterType: "freshwater", profileStatus: "partial", profile: killifishFoodProfile },
  { id: "notho-furzeri", commonName: "Turquoise killifish", scientificName: "Nothobranchius furzeri", aliases: ["Furzeri notho"], group: "Killifish", waterType: "freshwater", profileStatus: "partial", profile: killifishFoodProfile },
  { id: "xiphophorus-couchianus", commonName: "Monterrey platyfish", scientificName: "Xiphophorus couchianus", aliases: ["Monterrey platy"], group: "Livebearers", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "heterandria-formosa", commonName: "Least killifish", scientificName: "Heterandria formosa", aliases: ["Dwarf livebearer"], group: "Livebearers", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "limia-nigrofasciata", commonName: "Humpbacked limia", scientificName: "Limia nigrofasciata", aliases: ["Black-barred limia"], group: "Livebearers", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "goodea-atripinnis", commonName: "Blackfin goodea", scientificName: "Goodea atripinnis", aliases: ["Blackfin splitfin"], group: "Livebearers", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "ameca-splendens", commonName: "Butterfly splitfin", scientificName: "Ameca splendens", aliases: ["Butterfly goodeid"], group: "Livebearers", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "skiffia-bilineata", commonName: "Two-striped skiffia", scientificName: "Skiffia bilineata", aliases: ["Bilineata goodeid"], group: "Livebearers", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "gambusia-holbrooki", commonName: "Eastern mosquitofish", scientificName: "Gambusia holbrooki", aliases: ["Mosquitofish"], group: "Livebearers", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "pantodon-buchholzi", commonName: "African butterflyfish", scientificName: "Pantodon buchholzi", aliases: ["Freshwater butterflyfish"], group: "Other freshwater", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "monocirrhus-polyacanthus", commonName: "Leaf fish", scientificName: "Monocirrhus polyacanthus", aliases: ["Amazon leaf fish"], group: "Other freshwater", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "ctenopoma-acutirostre", commonName: "Leopard bushfish", scientificName: "Ctenopoma acutirostre", aliases: ["Spotted climbing perch"], group: "Other freshwater", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "polypterus-senegalus", commonName: "Senegal bichir", scientificName: "Polypterus senegalus", aliases: ["Dinosaur bichir"], group: "Other freshwater", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "polypterus-delhezi", commonName: "Delhezi bichir", scientificName: "Polypterus delhezi", aliases: ["Armoured bichir"], group: "Other freshwater", waterType: "freshwater", profileStatus: "needs_review" },

  // Brackish-water identities are searchable, but remain care-review-only until
  // species-specific salinity, diet, adult size and habitat facts are sourced.
  { id: "scatophagus-argus", commonName: "Spotted scat", scientificName: "Scatophagus argus", aliases: ["Argus fish"], group: "Brackish fish", waterType: "brackish", profileStatus: "needs_review" },
  { id: "monodactylus-argenteus", commonName: "Silver moony", scientificName: "Monodactylus argenteus", aliases: ["Silver moonyfish"], group: "Brackish fish", waterType: "brackish", profileStatus: "needs_review" },
  { id: "toxotes-jaculatrix", commonName: "Banded archerfish", scientificName: "Toxotes jaculatrix", aliases: ["Archer fish"], group: "Brackish fish", waterType: "brackish", profileStatus: "needs_review" },
  { id: "brachygobius-xanthozona", commonName: "Bumblebee goby", scientificName: "Brachygobius xanthozona", aliases: ["Golden-banded goby"], group: "Brackish fish", waterType: "brackish", profileStatus: "needs_review" },
  { id: "stigmatogobius-sadanundio", commonName: "Knight goby", scientificName: "Stigmatogobius sadanundio", aliases: ["Sadanundio goby"], group: "Brackish fish", waterType: "brackish", profileStatus: "needs_review" },
  { id: "anableps-anableps", commonName: "Four-eyed fish", scientificName: "Anableps anableps", aliases: ["Largescale foureyes"], group: "Brackish fish", waterType: "brackish", profileStatus: "needs_review" },
  { id: "periophthalmus-barbarus", commonName: "Atlantic mudskipper", scientificName: "Periophthalmus barbarus", aliases: ["Mudskipper"], group: "Brackish fish", waterType: "brackish", profileStatus: "needs_review" },
  // Marine identities are intentionally not given generic food or reef-safety claims.
  { id: "amphiprion-ocellaris", commonName: "Ocellaris clownfish", scientificName: "Amphiprion ocellaris", aliases: ["False percula clownfish", "Common clownfish"], group: "Marine community fish", waterType: "marine", profileStatus: "needs_review" },
  { id: "amphiprion-percula", commonName: "Orange clownfish", scientificName: "Amphiprion percula", aliases: ["True percula clownfish"], group: "Marine community fish", waterType: "marine", profileStatus: "needs_review" },
  { id: "chromis-viridis", commonName: "Blue-green chromis", scientificName: "Chromis viridis", aliases: ["Blue green damselfish"], group: "Marine community fish", waterType: "marine", profileStatus: "needs_review" },
  { id: "pterapogon-kauderni", commonName: "Banggai cardinalfish", scientificName: "Pterapogon kauderni", aliases: ["Kaudern's cardinalfish"], group: "Marine community fish", waterType: "marine", profileStatus: "needs_review" },
  { id: "gramma-loreto", commonName: "Royal gramma", scientificName: "Gramma loreto", aliases: ["Fairy basslet"], group: "Marine community fish", waterType: "marine", profileStatus: "needs_review" },
  { id: "gobiodon-okinawae", commonName: "Yellow clown goby", scientificName: "Gobiodon okinawae", aliases: ["Yellow coral goby"], group: "Marine reef fish", waterType: "marine", profileStatus: "needs_review" },
  { id: "nemateleotris-magnifica", commonName: "Firefish goby", scientificName: "Nemateleotris magnifica", aliases: ["Fire dartfish"], group: "Marine community fish", waterType: "marine", profileStatus: "needs_review" },
  { id: "pseudochromis-fridmani", commonName: "Orchid dottyback", scientificName: "Pseudochromis fridmani", aliases: ["Fridman's dottyback"], group: "Marine community fish", waterType: "marine", profileStatus: "needs_review" },
  { id: "ecsenius-bicolor", commonName: "Bicolor blenny", scientificName: "Ecsenius bicolor", aliases: ["Two-colour blenny"], group: "Marine reef fish", waterType: "marine", profileStatus: "needs_review" },
  { id: "zebrasoma-flavescens", commonName: "Yellow tang", scientificName: "Zebrasoma flavescens", aliases: ["Yellow surgeonfish"], group: "Marine reef fish", waterType: "marine", profileStatus: "needs_review" },
  { id: "paracanthurus-hepatus", commonName: "Blue tang", scientificName: "Paracanthurus hepatus", aliases: ["Palette surgeonfish", "Regal tang"], group: "Marine reef fish", waterType: "marine", profileStatus: "needs_review" },
  { id: "synchiropus-splendidus", commonName: "Mandarin dragonet", scientificName: "Synchiropus splendidus", aliases: ["Mandarin fish"], group: "Marine reef fish", waterType: "marine", profileStatus: "needs_review" },

];

// Apply only explicitly group-level source-backed profiles where the catalog has no
// profile yet. Each populated fact carries a note so the UI/review workflow can
// distinguish group guidance from species-specific husbandry.
const addGroupLevelNotes = (
  profile: FishCareProfile,
  groupName: string,
  omitFields: readonly string[] = []
): FishCareProfile => {
  const facts = Object.fromEntries(
    Object.entries(profile)
      .filter(([key]) => key !== "unknownFields" && !omitFields.includes(key))
      .map(([key, rawFact]) => {
        const fact = rawFact as SourcedFact<unknown>;
        return [key, {
          ...fact,
          note: [fact.note, `Group-level ${groupName} guidance; do not treat this as a species-specific value.`]
            .filter(Boolean)
            .join(" ")
        }];
      })
  );
  return {
    ...facts,
    unknownFields: [
      ...profile.unknownFields,
      ...omitFields.map((field) => `species-specific ${field} not supplied by group-level source`)
    ]
  } as FishCareProfile;
};

const fishWithGroupCareProfiles: readonly FishSpecies[] = fish.map((entry) => {
  if (entry.profile) return entry;
  let groupProfile: FishCareProfile | undefined;
  if (entry.group === "Tetras") groupProfile = tetraGroupProfile;
  else if (entry.group === "Barbs") groupProfile = barbGroupProfile;
  else if (entry.group === "Rasboras") groupProfile = addGroupLevelNotes(rasboraProfile, "rasbora", ["adultSizeCm", "minimumTankLitres"]);
  else if (entry.group === "Danios") groupProfile = addGroupLevelNotes(danioProfile, "danio", ["adultSizeCm"]);
  else if (entry.group === "Gouramis") groupProfile = addGroupLevelNotes(gouramiFoodProfile, "gourami");
  else if (entry.group === "Rainbowfish") groupProfile = addGroupLevelNotes(rainbowfishFoodProfile, "rainbowfish");
  else if (entry.group === "Killifish") groupProfile = addGroupLevelNotes(killifishFoodProfile, "killifish");
  else if (entry.group === "Corydoras and small catfish" || entry.group === "Plecos and suckermouth catfish") groupProfile = addGroupLevelNotes(catfishGroupProfile, "freshwater catfish");
  if (!groupProfile) return entry;
  return {
    ...entry,
    profileStatus: "partial" as const,
    profile: {
      ...groupProfile,
      unknownFields: [...groupProfile.unknownFields]
    }
  };
});

export const petFishCatalog: readonly FishSpecies[] = fishWithGroupCareProfiles;
/** Backwards-compatible alias; this index now includes freshwater, brackish and marine fish. */
export const freshwaterPetFishCatalog: readonly FishSpecies[] = petFishCatalog;
export const FISH_CATALOG_TARGET = 1000;
export const fishCatalogStats = {
  total: petFishCatalog.length,
  freshwater: petFishCatalog.filter((entry) => entry.waterType === "freshwater").length,
  brackish: petFishCatalog.filter((entry) => entry.waterType === "brackish").length,
  marine: petFishCatalog.filter((entry) => entry.waterType === "marine").length,
  variable: petFishCatalog.filter((entry) => entry.waterType === "variable").length,
  withFoodGuidance: petFishCatalog.filter((entry) => !!entry.profile?.foodOptions).length,
  target: FISH_CATALOG_TARGET
};

export function searchFishCatalog(query: string, group?: FishGroup | "all"): FishSpecies[] {
  const normalized = query.trim().toLocaleLowerCase();
  return petFishCatalog.filter((entry) =>
    (group === undefined || group === "all" || entry.group === group) &&
    (!normalized || [
      entry.commonName, entry.scientificName, ...entry.aliases, ...(entry.forms ?? []), entry.group
    ].some((value) => value.toLocaleLowerCase().includes(normalized)))
  );
}

export function getFishById(speciesId: string): FishSpecies | undefined {
  return petFishCatalog.find((entry) => entry.id === speciesId);
}

/** Exact water-type matching is intentionally conservative. Variable-water species require keeper review and are not routine suggestions. */
export function filterFishForCurrentTankType(
  results: readonly FishSpecies[],
  tankType: "freshwater" | "planted" | "brackish" | "marine"
): FishSpecies[] {
  const target = tankType === "planted" ? "freshwater" : tankType;
  return results.filter((entry) => entry.waterType === target);
}
