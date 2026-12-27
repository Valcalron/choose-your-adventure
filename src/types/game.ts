export type Origin = "human" | "cybertronian";
export type HumanSex = "male" | "female";
export type CybertronianSex = "mech" | "femme";
export type CharacterSex = HumanSex | CybertronianSex;

export type FactionStanding = {
  autobot: number;
  decepticon: number;
  independent: number;
};

export type PersonalityStats = {
  mercy: number;
  aggression: number;
  honesty: number;
  ambition: number;
  curiosity: number;
  obedience: number;
  leadership: number;
};

export type HumanAppearance = {
  hairStyle: string;
  hairColor: string;
  eyeColor: string;
  height: string;
  build: string;
  skinTone: string;
};

export type CaliforniaRegion = "Northern California" | "Central California" | "Southern California";

export type HumanLocation = {
  state: string;
  californiaRegion?: CaliforniaRegion;
};

export type CybertronianAppearance = {
  frameHeight: string;
  frameBuild: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  opticColor: string;
  faceStyle: string;
  helmetShape: string;
  crestStyle: string;
  shoulderStyle: string;
  chestStyle: string;
  insigniaPlacement: string;
};

export type AltMode = {
  category: string;
  specificForm: string;
  mobilityTags: string[];
};

export type CompanionId = "friendOne" | "friendTwo";

export type CompanionProfile = {
  id: CompanionId;
  name: string;
};

export type PlayerCharacter = {
  id?: string;
  name: string;
  origin: Origin;
  sex: CharacterSex;
  pronouns: {
    subject: string;
    object: string;
    possessive: string;
  };
  startingEra: "earth_1984" | "early_war";
  friends: [CompanionProfile, CompanionProfile];
  humanAppearance?: HumanAppearance;
  humanLocation?: HumanLocation;
  cybertronianAppearance?: CybertronianAppearance;
  altMode?: AltMode;
  backgroundOrFunction: string;
};

export type EncounterMemory = {
  id: string;
  actor: string;
  faction: "autobot" | "decepticon" | "human" | "independent";
  tone: "positive" | "negative" | "neutral";
  description: string;
  sceneId: string;
  // Older saves can establish that an event happened, but not its exact hour.
  elapsedHour: number | null;
};

export type MemoryDefinition = Omit<EncounterMemory, "sceneId" | "elapsedHour">;

export type GameState = {
  currentSceneId: string;
  character: PlayerCharacter;
  elapsedHours: number;
  faction: FactionStanding;
  personality: PersonalityStats;
  flags: Record<string, boolean | string | number>;
  relationships: Record<string, number>;
  inventory: string[];
  history: string[];
  memories: EncounterMemory[];
};

export type Requirement =
  | { type: "memory"; id: string; present?: boolean }
  | { type: "origin"; value: Origin }
  | { type: "sex"; value: CharacterSex }
  | { type: "flag"; key: string; equals: boolean | string | number }
  | { type: "flag_not"; key: string; equals: boolean | string | number }
  | { type: "stat"; group: "faction" | "personality" | "relationship"; key: string; min: number }
  | { type: "inventory"; item: string };

export type Effect =
  | { type: "remember"; memory: MemoryDefinition }
  | { type: "flag"; key: string; value: boolean | string | number }
  | { type: "flag_increment"; key: string; amount: number }
  | { type: "stat"; group: "faction" | "personality" | "relationship"; key: string; amount: number }
  | { type: "inventory_add"; item: string }
  | { type: "inventory_remove"; item: string };

export type ChanceRedirect = {
  probability: number;
  nextSceneId: string;
  effects?: Effect[];
};

export type ConditionalRedirect = {
  requirements: Requirement[];
  nextSceneId: string;
  effects?: Effect[];
};

export type StoryChoice = {
  id: string;
  label: string;
  nextSceneId: string;
  timeCostHours?: number;
  requirements?: Requirement[];
  effects?: Effect[];
  chanceRedirect?: ChanceRedirect;
  conditionalRedirects?: ConditionalRedirect[];
};

export type StoryScene = {
  id: string;
  origin: Origin | "shared";
  chapter: number;
  title: string;
  speaker?: string;
  body: string;
  choices: StoryChoice[];
  isEnding?: boolean;
  // An observed encounter is recorded when this page is reached.
  remember?: MemoryDefinition[];
  // These passages appear only if their requirements are met.
  memoryParagraphs?: { requirements: Requirement[]; body: string }[];
};