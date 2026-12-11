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
  | "Other freshwater";

export type FishWaterType = "freshwater" | "brackish" | "marine" | "variable";
export type FishProfileStatus = "verified" | "partial" | "needs_review";

export type SourcedFact<T> = {
  value: T;
  sourceIds: string[];
  note?: string;
};

export type FishCareProfile = {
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
  publisher: string;
  title: string;
  url: string;
  accessedOn: string;
  scope: string;
};

export const fishSources: readonly FishSource[] = [
  {
    id: "oata-guppy-molly",
    publisher: "Ornamental Aquatic Trade Association (OATA)",
    title: "How to look after guppies and mollies",
    url: "https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-guppies-and-mollies/",
    accessedOn: "2026-12-11",
    scope: "Guppy and molly aquarium care, water parameters, diet, social needs and aquarium setup."
  },
  {
    id: "aqueon-goldfish",
    publisher: "Aqueon",
    title: "Goldfish Care Guide",
    url: "https://www.aqueon.com/resources/care-guides/goldfish",
    accessedOn: "2026-12-11",
    scope: "Goldfish natural habitat, morph-dependent temperature guidance, diet, housing and behaviour."
  },
  {
    id: "aqueon-betta",
    publisher: "Aqueon",
    title: "Betta Care Sheet",
    url: "https://www.aqueon.com/-/media/project/oneweb/aqueon/files/us/care-sheets/fish/aq_betta_cs-pdf.pdf",
    accessedOn: "2026-12-11",
    scope: "Betta natural range, habitat and general biology; not a complete profile for all Betta species."
  },
  {
    id: "oata-tetra-pencilfish",
    publisher: "Ornamental Aquatic Trade Association (OATA)",
    title: "How to look after tetras and pencilfish",
    url: "https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-tetras-and-pencilfish/",
    accessedOn: "2026-12-11",
    scope: "Group-level husbandry for tetras and pencilfish; not a substitute for species-specific requirements."
  },
  {
    id: "oata-freshwater-groups",
    publisher: "Ornamental Aquatic Trade Association (OATA)",
    title: "Tropical freshwater fish care sheets",
    url: "https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/",
    accessedOn: "2026-12-11",
    scope: "Care sheet index for danios, loaches, tetras, rasboras, livebearers, barbs, bettas, gouramis, catfish and rainbowfish."
  }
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
  unknownFields: ["exact adult size by variety", "species/form-specific temperature range", "pH range", "GH", "KH", "minimum aquarium volume by variety", "group size"]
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
    value: { max: 5, note: "Traditional guppy; Endler guppy is a different species and smaller." },
    sourceIds: ["oata-guppy-molly"]
  },
  temperament: {
    value: "Generally small, colourful and peaceful.",
    sourceIds: ["oata-guppy-molly"]
  },
  temperatureC: {
    value: { min: 20, max: 28 },
    sourceIds: ["oata-guppy-molly"]
  },
  ph: {
    value: { min: 7, max: 8 },
    sourceIds: ["oata-guppy-molly"]
  },
  ghDgh: {
    value: { min: 8, max: 18, context: "General hardness (°dH), as stated by OATA." },
    sourceIds: ["oata-guppy-molly"]
  },
  khDkh: {
    value: { min: 5, max: 15, context: "Carbonate hardness (°dKH), as stated by OATA." },
    sourceIds: ["oata-guppy-molly"]
  },
  minimumTankLitres: {
    value: { value: 45, context: "OATA suggests at least 45 L for a small group of smaller guppies; tank size must increase with additional groups." },
    sourceIds: ["oata-guppy-molly"]
  },
  socialNeeds: {
    value: "Keep with companions; OATA suggests at least three, with a ratio of two females per male to reduce stress on females.",
    sourceIds: ["oata-guppy-molly"]
  },
  aquariumSetup: {
    value: "Use a filter, cover and swimming space; live plants can provide shelter. Maintain stable heated conditions.",
    sourceIds: ["oata-guppy-molly"]
  },
  unknownFields: ["tank zone", "lifespan range", "specific disease risks", "fine-grained compatibility"]
};

const goldfish = (id: string, commonName: string, scientificName: string, aliases: string[]): FishSpecies => ({
  id, commonName, scientificName, aliases, group: "Goldfish and coldwater",
  waterType: "freshwater", profileStatus: "partial", profile: goldfishProfile
});

const fish: FishSpecies[] = [
  {
    id: "betta-splendens", commonName: "Siamese fighting fish (Betta)", scientificName: "Betta splendens",
    aliases: ["Betta", "Siamese fighting fish"], group: "Betta and labyrinth fish",
    waterType: "freshwater", profileStatus: "partial",
    profile: {
      naturalHabitat: { value: "Shallow, slow-moving waters such as pools, streams, roadside ditches and rice paddies in Southeast Asia, often shaded by vegetation.", sourceIds: ["aqueon-betta"] },
      unknownFields: ["diet", "adult size", "aquarium temperature", "pH", "GH", "KH", "minimum tank volume", "social needs", "tank zone", "species-specific compatibility"]
    }
  },
  {
    id: "poecilia-reticulata", commonName: "Guppy", scientificName: "Poecilia reticulata",
    aliases: ["Fancy guppy", "Millionfish"], group: "Livebearers", waterType: "freshwater",
    profileStatus: "partial", profile: guppyProfile
  },
  {
    id: "poecilia-wingei", commonName: "Endler's livebearer", scientificName: "Poecilia wingei",
    aliases: ["Endler guppy", "Endler"], group: "Livebearers", waterType: "freshwater",
    profileStatus: "needs_review"
  },
  {
    id: "poecilia-sphenops", commonName: "Common molly", scientificName: "Poecilia sphenops",
    aliases: ["Molly", "Black molly"], group: "Livebearers", waterType: "freshwater",
    profileStatus: "needs_review"
  },
  {
    id: "poecilia-latipinna", commonName: "Sailfin molly", scientificName: "Poecilia latipinna",
    aliases: ["Sailfin"], group: "Livebearers", waterType: "variable", profileStatus: "needs_review"
  },
  {
    id: "xiphophorus-maculatus", commonName: "Platy", scientificName: "Xiphophorus maculatus",
    aliases: ["Southern platyfish", "Moon platy"], group: "Livebearers", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "xiphophorus-hellerii", commonName: "Swordtail", scientificName: "Xiphophorus hellerii",
    aliases: ["Green swordtail"], group: "Livebearers", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "paracheirodon-innesi", commonName: "Neon tetra", scientificName: "Paracheirodon innesi",
    aliases: ["Neon"], group: "Tetras", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "paracheirodon-axelrodi", commonName: "Cardinal tetra", scientificName: "Paracheirodon axelrodi",
    aliases: ["Cardinal"], group: "Tetras", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "hyphessobrycon-herbertaxelrodi", commonName: "Black neon tetra", scientificName: "Hyphessobrycon herbertaxelrodi",
    aliases: ["Black neon"], group: "Tetras", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "hemigrammus-erythrozonus", commonName: "Glowlight tetra", scientificName: "Hemigrammus erythrozonus",
    aliases: ["Glowlight"], group: "Tetras", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "hyphessobrycon-megalopterus", commonName: "Black phantom tetra", scientificName: "Hyphessobrycon megalopterus",
    aliases: ["Black phantom"], group: "Tetras", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "danio-rerio", commonName: "Zebra danio", scientificName: "Danio rerio",
    aliases: ["Zebra fish", "Zebrafish"], group: "Danios", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "danio-margaritatus", commonName: "Celestial pearl danio", scientificName: "Danio margaritatus",
    aliases: ["Galaxy rasbora", "CPD"], group: "Danios", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "trigonostigma-heteromorpha", commonName: "Harlequin rasbora", scientificName: "Trigonostigma heteromorpha",
    aliases: ["Harlequin"], group: "Rasboras", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "boraras-brigittae", commonName: "Chili rasbora", scientificName: "Boraras brigittae",
    aliases: ["Mosquito rasbora"], group: "Rasboras", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "puntigrus-tetrazona", commonName: "Tiger barb", scientificName: "Puntigrus tetrazona",
    aliases: ["Sumatra barb"], group: "Barbs", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "puntius-titteya", commonName: "Cherry barb", scientificName: "Puntius titteya",
    aliases: ["Cherry barb"], group: "Barbs", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "corydoras-aeneus", commonName: "Bronze corydoras", scientificName: "Corydoras aeneus",
    aliases: ["Bronze cory", "Albino cory (cultivated form)"], group: "Corydoras and small catfish", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "corydoras-panda", commonName: "Panda corydoras", scientificName: "Corydoras panda",
    aliases: ["Panda cory"], group: "Corydoras and small catfish", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "corydoras-pygmaeus", commonName: "Pygmy corydoras", scientificName: "Corydoras pygmaeus",
    aliases: ["Pygmy cory"], group: "Corydoras and small catfish", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "ancistrus-cf-cirrhosus", commonName: "Bristlenose pleco", scientificName: "Ancistrus cf. cirrhosus",
    aliases: ["Bristlenose catfish"], group: "Plecos and suckermouth catfish", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "hypostomus-plecostomus", commonName: "Common pleco", scientificName: "Hypostomus plecostomus",
    aliases: ["Suckermouth catfish", "Common plecostomus"], group: "Plecos and suckermouth catfish", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "otocinclus-affinis", commonName: "Otocinclus catfish", scientificName: "Otocinclus affinis",
    aliases: ["Oto", "Dwarf suckermouth"], group: "Plecos and suckermouth catfish", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "trichogaster-chuna", commonName: "Honey gourami", scientificName: "Trichogaster chuna",
    aliases: ["Honey dwarf gourami"], group: "Gouramis", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "trichopodus-leerii", commonName: "Pearl gourami", scientificName: "Trichopodus leerii",
    aliases: ["Mosaic gourami"], group: "Gouramis", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "trichopodus-trichopterus", commonName: "Three-spot gourami", scientificName: "Trichopodus trichopterus",
    aliases: ["Blue gourami", "Opaline gourami"], group: "Gouramis", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "pterophyllum-scalare", commonName: "Freshwater angelfish", scientificName: "Pterophyllum scalare",
    aliases: ["Angelfish"], group: "Cichlids", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "symphysodon-aequifasciatus", commonName: "Discus", scientificName: "Symphysodon aequifasciatus",
    aliases: ["Blue discus"], group: "Cichlids", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "mikrogeophagus-ramirezi", commonName: "German blue ram", scientificName: "Mikrogeophagus ramirezi",
    aliases: ["Ram cichlid", "Blue ram"], group: "Cichlids", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "astronotus-ocellatus", commonName: "Oscar", scientificName: "Astronotus ocellatus",
    aliases: ["Oscar cichlid", "Tiger oscar"], group: "Cichlids", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "labidochromis-caeruleus", commonName: "Electric yellow lab", scientificName: "Labidochromis caeruleus",
    aliases: ["Yellow lab cichlid"], group: "Cichlids", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    ...goldfish("carassius-auratus", "Goldfish", "Carassius auratus", ["Common goldfish"]),
    forms: ["Common", "Comet", "Shubunkin", "Fantail", "Oranda", "Ryukin", "Black moor", "Ranchu"]
  },
  {
    id: "tanichthys-albonubes", commonName: "White cloud mountain minnow", scientificName: "Tanichthys albonubes",
    aliases: ["White cloud minnow"], group: "Goldfish and coldwater", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "melanotaenia-boesemani", commonName: "Boesemani rainbowfish", scientificName: "Melanotaenia boesemani",
    aliases: ["Boesemani"], group: "Rainbowfish", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "pseudomugil-gertrudae", commonName: "Spotted blue-eye", scientificName: "Pseudomugil gertrudae",
    aliases: ["Gertrude's blue-eye"], group: "Rainbowfish", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "fundulopanchax-gardneri", commonName: "Gardner's killifish", scientificName: "Fundulopanchax gardneri",
    aliases: ["Steel-blue killifish"], group: "Killifish", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "chromobotia-macracanthus", commonName: "Clown loach", scientificName: "Chromobotia macracanthus",
    aliases: ["Tiger botia"], group: "Loaches", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "kuhlii-pangio", commonName: "Kuhli loach", scientificName: "Pangio kuhlii",
    aliases: ["Coolie loach"], group: "Loaches", waterType: "freshwater", profileStatus: "needs_review"
  },
  {
    id: "misgurnus-anguillicaudatus", commonName: "Weather loach", scientificName: "Misgurnus anguillicaudatus",
    aliases: ["Dojo loach"], group: "Loaches", waterType: "freshwater", profileStatus: "needs_review"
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
  { id: "danio-frankei", commonName: "Leopard danio", scientificName: "Danio frankei", aliases: ["Leopard zebra danio"], group: "Danios", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "pethia-nigrofasciata", commonName: "Black ruby barb", scientificName: "Pethia nigrofasciata", aliases: ["Purple-headed barb"], group: "Barbs", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "pethia-conchonius", commonName: "Rosy barb", scientificName: "Pethia conchonius", aliases: ["Red barb"], group: "Barbs", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "pethia-cumingi", commonName: "Gold barb", scientificName: "Pethia cumingii", aliases: ["Cuming's barb"], group: "Barbs", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "sahyadria-denisonii", commonName: "Denison barb", scientificName: "Sahyadria denisonii", aliases: ["Roseline shark", "Red-line torpedo barb"], group: "Barbs", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "dawkinsia-arulius", commonName: "Arulius barb", scientificName: "Dawkinsia arulius", aliases: ["Arulius"], group: "Barbs", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "puntius-sophore", commonName: "Pool barb", scientificName: "Puntius sophore", aliases: ["Spotfin swamp barb"], group: "Barbs", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "corydoras-paleatus", commonName: "Peppered corydoras", scientificName: "Corydoras paleatus", aliases: ["Peppered cory"], group: "Corydoras and small catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "corydoras-sterbai", commonName: "Sterbai corydoras", scientificName: "Corydoras sterbai", aliases: ["Sterbai cory"], group: "Corydoras and small catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "corydoras-julii", commonName: "Julii corydoras", scientificName: "Corydoras julii", aliases: ["Leopard cory"], group: "Corydoras and small catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "corydoras-arcuatus", commonName: "Skunk corydoras", scientificName: "Corydoras arcuatus", aliases: ["Skunk cory"], group: "Corydoras and small catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "corydoras-habrosus", commonName: "Salt and pepper corydoras", scientificName: "Corydoras habrosus", aliases: ["Dainty cory"], group: "Corydoras and small catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "hypancistrus-zebra", commonName: "Zebra pleco", scientificName: "Hypancistrus zebra", aliases: ["L046 zebra pleco"], group: "Plecos and suckermouth catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "panaqolus-maccus", commonName: "Clown pleco", scientificName: "Panaqolus maccus", aliases: ["L104 clown pleco"], group: "Plecos and suckermouth catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "chaetostoma-thomsoni", commonName: "Rubber lip pleco", scientificName: "Chaetostoma thomsoni", aliases: ["Rubbernose pleco"], group: "Plecos and suckermouth catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "botia-almorhae", commonName: "Yoyo loach", scientificName: "Botia almorhae", aliases: ["Pakistani loach"], group: "Loaches", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "botia-striata", commonName: "Zebra loach", scientificName: "Botia striata", aliases: ["Candystripe loach"], group: "Loaches", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "sewellia-lineolata", commonName: "Reticulated hillstream loach", scientificName: "Sewellia lineolata", aliases: ["Tiger hillstream loach"], group: "Loaches", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "gastromyzon-punctulatus", commonName: "Borneo sucker", scientificName: "Gastromyzon punctulatus", aliases: ["Hillstream loach"], group: "Loaches", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "trichogaster-lalius", commonName: "Dwarf gourami", scientificName: "Trichogaster lalius", aliases: ["Colisa lalia"], group: "Gouramis", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "trichopsis-pumila", commonName: "Sparkling gourami", scientificName: "Trichopsis pumila", aliases: ["Pygmy gourami"], group: "Gouramis", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "macropodus-opercularis", commonName: "Paradise fish", scientificName: "Macropodus opercularis", aliases: ["Blue paradise fish"], group: "Betta and labyrinth fish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "pelvicachromis-pulcher", commonName: "Kribensis", scientificName: "Pelvicachromis pulcher", aliases: ["Krib"], group: "Cichlids", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "amatitlania-nigrofasciata", commonName: "Convict cichlid", scientificName: "Amatitlania nigrofasciata", aliases: ["Zebra cichlid"], group: "Cichlids", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "thorichthys-meeki", commonName: "Firemouth cichlid", scientificName: "Thorichthys meeki", aliases: ["Firemouth"], group: "Cichlids", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "andinoacara-pulcher", commonName: "Blue acara", scientificName: "Andinoacara pulcher", aliases: ["Acara"], group: "Cichlids", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "heros-efasciatus", commonName: "Severum cichlid", scientificName: "Heros efasciatus", aliases: ["Banded cichlid"], group: "Cichlids", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "apistogramma-cacatuoides", commonName: "Cockatoo dwarf cichlid", scientificName: "Apistogramma cacatuoides", aliases: ["Cockatoo apisto"], group: "Cichlids", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "apistogramma-borellii", commonName: "Umbrella cichlid", scientificName: "Apistogramma borellii", aliases: ["Borelli's apisto"], group: "Cichlids", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "cleithracara-maronii", commonName: "Keyhole cichlid", scientificName: "Cleithracara maronii", aliases: ["Keyhole"], group: "Cichlids", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "geophagus-altifrons", commonName: "Altifrons eartheater", scientificName: "Geophagus altifrons", aliases: ["Eartheater cichlid"], group: "Cichlids", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "melanochromis-auratus", commonName: "Auratus cichlid", scientificName: "Melanochromis auratus", aliases: ["Golden mbuna"], group: "Cichlids", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "labidochromis-hongi", commonName: "Hongi cichlid", scientificName: "Labidochromis sp. 'Hongi'", aliases: ["Red-top hongi"], group: "Cichlids", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "julidochromis-transcriptus", commonName: "Masked julie", scientificName: "Julidochromis transcriptus", aliases: ["Dwarf julie"], group: "Cichlids", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "altolamprologus-calvus", commonName: "Calvus cichlid", scientificName: "Altolamprologus calvus", aliases: ["White calvus"], group: "Cichlids", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "xenotoca-eiseni", commonName: "Redtail goodeid", scientificName: "Xenotoca eiseni", aliases: ["Redtail splitfin"], group: "Livebearers", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "jordanella-floridae", commonName: "American flagfish", scientificName: "Jordanella floridae", aliases: ["Flagfish"], group: "Other freshwater", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "tanichthys-micagemmae", commonName: "Vietnamese white cloud", scientificName: "Tanichthys micagemmae", aliases: ["Vietnamese cardinal minnow"], group: "Goldfish and coldwater", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "melanotaenia-splendida", commonName: "Australian rainbowfish", scientificName: "Melanotaenia splendida", aliases: ["Splendid rainbowfish"], group: "Rainbowfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "pseudomugil-furcatus", commonName: "Forktail blue-eye", scientificName: "Pseudomugil furcatus", aliases: ["Forktail rainbowfish"], group: "Rainbowfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "pseudomugil-signifer", commonName: "Pacific blue-eye", scientificName: "Pseudomugil signifer", aliases: ["Southern blue-eye"], group: "Rainbowfish", waterType: "variable", profileStatus: "needs_review" },
  { id: "nothobranchius-guentheri", commonName: "Günther's killifish", scientificName: "Nothobranchius guentheri", aliases: ["Redtail notho"], group: "Killifish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "aphyosemion-australe", commonName: "Golden wonder killifish", scientificName: "Aphyosemion australe", aliases: ["Lyretail killifish"], group: "Killifish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "mystus-vittatus", commonName: "Striped dwarf catfish", scientificName: "Mystus vittatus", aliases: ["Striped catfish"], group: "Corydoras and small catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "hyalobagrus-flavus", commonName: "Yellow glass catfish", scientificName: "Hyalobagrus flavus", aliases: ["Golden glass catfish"], group: "Corydoras and small catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "hyalobagrus-platycephalus", commonName: "Flat-headed glass catfish", scientificName: "Hyalobagrus platycephalus", aliases: ["Glass catfish"], group: "Corydoras and small catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "otocinclus-macrospilus", commonName: "Dwarf oto", scientificName: "Otocinclus macrospilus", aliases: ["Otocinclus"], group: "Plecos and suckermouth catfish", waterType: "freshwater", profileStatus: "needs_review" },
  { id: "pterygoplichthys-gibbiceps", commonName: "Sailfin pleco", scientificName: "Pterygoplichthys gibbiceps", aliases: ["Leopard sailfin pleco"], group: "Plecos and suckermouth catfish", waterType: "freshwater", profileStatus: "needs_review" }

];

export const freshwaterPetFishCatalog: readonly FishSpecies[] = fish;

export function searchFishCatalog(query: string, group?: FishGroup | "all"): FishSpecies[] {
  const normalized = query.trim().toLocaleLowerCase();
  return freshwaterPetFishCatalog.filter((entry) =>
    (group === undefined || group === "all" || entry.group === group) &&
    (!normalized || [
      entry.commonName, entry.scientificName, ...entry.aliases, ...(entry.forms ?? []), entry.group
    ].some((value) => value.toLocaleLowerCase().includes(normalized)))
  );
}

export function getFishById(speciesId: string): FishSpecies | undefined {
  return freshwaterPetFishCatalog.find((entry) => entry.id === speciesId);
}
