export const SAVE_VERSION = 6;
export const PLAIN_MAX = 10;
export const MAX_LEVEL = 50;
export const SECTIONS = 4;
export const START_PENS = 10;
export const MAX_PENS = 16;
export const PEN_COST = 50;
export const MAX_STORED = 24;
export const OFFLINE_CAP_SEC = 8 * 60 * 60;
export const OFFLINE_RATE = 0.25;
export const AFK_COIN_CAP = 10000;
export const FOOD_CAP = 99999;

export const FOOD_PACK_LIST = ["handful", "sack", "crate", "wagon", "haul"] as const;
export type FoodPackId = (typeof FOOD_PACK_LIST)[number];

export type FoodPack = {
  id: FoodPackId;
  name: string;
  blurb: string;
  amount: number;
  cost: number;
};

export const FOOD_PACKS: Record<FoodPackId, FoodPack> = {
  handful: { id: "handful", name: "Handful", blurb: "A few bites", amount: 5, cost: 24 },
  sack: { id: "sack", name: "Sack", blurb: "Enough for a string of feeds", amount: 25, cost: 100 },
  crate: { id: "crate", name: "Crate", blurb: "A stacked crate of feed", amount: 80, cost: 280 },
  wagon: { id: "wagon", name: "Wagon", blurb: "A full wagon", amount: 220, cost: 680 },
  haul: { id: "haul", name: "Haul", blurb: "The big order", amount: 700, cost: 1900 },
};

export const PARK_SPECIES = ["pip", "frill", "plate", "glide", "swift", "club"] as const;
export const LIMITED_SPECIES = ["carno", "allo", "spino", "rex"] as const;
export const RARE_SPECIES = ["titan"] as const;
export const MYTHIC_SPECIES = ["dawn"] as const;
export const SPECIES_ORDER = [
  "pip",
  "het",
  "frill",
  "proto",
  "plate",
  "kent",
  "glide",
  "dimorph",
  "swift",
  "deino",
  "club",
  "euo",
  "carno",
  "majung",
  "allo",
  "cerat",
  "spino",
  "sucho",
  "rex",
  "carcha",
  "titan",
  "mapu",
  "dawn",
  "quetz",
  "crestling",
  "skim",
  "bramble",
  "rake",
  "brand",
  "keel",
  "monarch",
  "paleon",
] as const;
export type SpeciesId = (typeof SPECIES_ORDER)[number];

export type Species = {
  id: SpeciesId;
  common: string;
  blurb: string;
  art: string;
  baseCps: number;
  growth: number;
  cashBase: number;
  hatchCost: number;
  names: readonly string[];
  vitality: number;
  power: number;
  armor: number;
  limited: boolean;
  mutant?: boolean;
  parents?: readonly [SpeciesId, SpeciesId];
  coinCost?: number;
  breedSeconds?: number;
  breedSkip?: number;
};

export const SPECIES: Record<SpeciesId, Species> = {
  pip: {
    id: "pip",
    common: "Compsognathus",
    blurb: "Small, fast, and always hungry.",
    art: "/dinos/pip.png",
    baseCps: 0.5,
    growth: 1.2,
    cashBase: 1,
    hatchCost: 28,
    names: ["Pip", "Skitter", "Wick", "Rook", "Ash", "Moth"],
    vitality: 68,
    power: 13,
    armor: 1,
    limited: false,
  },
  frill: {
    id: "frill",
    common: "Triceratops",
    blurb: "A charging wall of horn and frill.",
    art: "/dinos/frill.png",
    baseCps: 1.15,
    growth: 1.18,
    cashBase: 1,
    hatchCost: 80,
    names: ["Ramp", "Husk", "Caldera", "Bram", "Wold", "Gore"],
    vitality: 118,
    power: 16,
    armor: 8,
    limited: false,
  },
  plate: {
    id: "plate",
    common: "Stegosaurus",
    blurb: "Plates up. Tail already swinging.",
    art: "/dinos/plate.png",
    baseCps: 2.3,
    growth: 1.17,
    cashBase: 2,
    hatchCost: 180,
    names: ["Amber", "Ridge", "Brick", "Cob", "Slab", "Thorn"],
    vitality: 136,
    power: 18,
    armor: 11,
    limited: false,
  },
  glide: {
    id: "glide",
    common: "Pteranodon",
    blurb: "Drops out of the dark without a sound.",
    art: "/dinos/glide.png",
    baseCps: 4.2,
    growth: 1.16,
    cashBase: 2,
    hatchCost: 380,
    names: ["Aero", "Skim", "Crest", "Gale", "Shade", "Kite"],
    vitality: 84,
    power: 24,
    armor: 3,
    limited: false,
  },
  swift: {
    id: "swift",
    common: "Velociraptor",
    blurb: "It hunts in inches, then all at once.",
    art: "/dinos/swift.png",
    baseCps: 7.4,
    growth: 1.15,
    cashBase: 3,
    hatchCost: 820,
    names: ["Dash", "Flick", "Rust", "Quill", "Vee", "Snare"],
    vitality: 90,
    power: 29,
    armor: 3,
    limited: false,
  },
  club: {
    id: "club",
    common: "Ankylosaurus",
    blurb: "The club decides when the fight ends.",
    art: "/dinos/club.png",
    baseCps: 13,
    growth: 1.14,
    cashBase: 4,
    hatchCost: 1600,
    names: ["Boulder", "Slag", "Thud", "Knob", "Bulk", "Ram"],
    vitality: 160,
    power: 20,
    armor: 16,
    limited: false,
  },
  carno: {
    id: "carno",
    common: "Carnotaurus",
    blurb: "Horns first. Nothing friendly about it.",
    art: "/dinos/carno.png",
    baseCps: 18,
    growth: 1.13,
    cashBase: 5,
    hatchCost: 1100,
    names: ["Cinder", "Hook", "Rake", "Vesper", "Brand", "Marrow"],
    vitality: 112,
    power: 34,
    armor: 5,
    limited: true,
  },
  allo: {
    id: "allo",
    common: "Allosaurus",
    blurb: "An older killer. The jaws still work.",
    art: "/dinos/allo.png",
    baseCps: 26,
    growth: 1.12,
    cashBase: 6,
    hatchCost: 1800,
    names: ["Ruin", "Sable", "Notch", "Harrow", "Kerr", "Flint"],
    vitality: 124,
    power: 36,
    armor: 6,
    limited: true,
  },
  spino: {
    id: "spino",
    common: "Spinosaurus",
    blurb: "The river does not give this one back.",
    art: "/dinos/spino.png",
    baseCps: 40,
    growth: 1.11,
    cashBase: 8,
    hatchCost: 2800,
    names: ["Brine", "Keel", "Tide", "Gorge", "Salt", "Wrack"],
    vitality: 176,
    power: 33,
    armor: 8,
    limited: true,
  },
  rex: {
    id: "rex",
    common: "Tyrannosaurus",
    blurb: "The strongest animal the arena will hand you.",
    art: "/dinos/rex.png",
    baseCps: 70,
    growth: 1.1,
    cashBase: 10,
    hatchCost: 5200,
    names: ["Crown", "Monarch", "Sovereign", "Gnasher", "Maw", "Dread"],
    vitality: 230,
    power: 54,
    armor: 12,
    limited: true,
  },
  titan: {
    id: "titan",
    common: "Giganotosaurus",
    blurb: "A southern giant, heavier than the tyrannosaurus. Not a mutant, and not an arena prize.",
    art: "/dinos/titan.png",
    baseCps: 120,
    growth: 1.08,
    cashBase: 14,
    hatchCost: 36000,
    names: ["Giga", "Colossus", "Austral", "Titan", "Scar", "Goliath"],
    vitality: 290,
    power: 70,
    armor: 15,
    limited: false,
  },
  dawn: {
    id: "dawn",
    common: "Yutyrannus",
    blurb: "A feathered tyrant from the cold dawn. Mythic. The seventh morning, or a cruelly rare pack.",
    art: "/dinos/dawn.png",
    baseCps: 140,
    growth: 1.07,
    cashBase: 16,
    hatchCost: 48000,
    names: ["Dawn", "Ember", "Solstice", "Aurora", "Cinderwreath", "Pale"],
    vitality: 320,
    power: 78,
    armor: 16,
    limited: true,
  },
  het: {
    id: "het",
    common: "Heterodontosaurus",
    blurb: "A little tusker. Quick on the food, light on the coins.",
    art: "/dinos/het.png",
    baseCps: 0.55,
    growth: 1.2,
    cashBase: 1,
    hatchCost: 34,
    names: ["Tusk", "Nip", "Pebble", "Hatch", "Dot", "Burr"],
    vitality: 64,
    power: 14,
    armor: 1,
    limited: false,
  },
  proto: {
    id: "proto",
    common: "Protoceratops",
    blurb: "A frilled runner, smaller than the trike and meaner than it looks.",
    art: "/dinos/proto.png",
    baseCps: 1.05,
    growth: 1.18,
    cashBase: 1,
    hatchCost: 72,
    names: ["Beak", "Dust", "Collar", "Peb", "Nub", "Scrim"],
    vitality: 100,
    power: 15,
    armor: 6,
    limited: false,
  },
  kent: {
    id: "kent",
    common: "Kentrosaurus",
    blurb: "Shoulder spikes and a tail that does not miss.",
    art: "/dinos/kent.png",
    baseCps: 2.5,
    growth: 1.17,
    cashBase: 2,
    hatchCost: 200,
    names: ["Spike", "Thorn", "Bram", "Quill", "Ridge", "Barb"],
    vitality: 128,
    power: 19,
    armor: 10,
    limited: false,
  },
  dimorph: {
    id: "dimorph",
    common: "Dimorphodon",
    blurb: "A toothy little flyer. It drops out of the canopy.",
    art: "/dinos/dimorph.png",
    baseCps: 3.8,
    growth: 1.16,
    cashBase: 2,
    hatchCost: 340,
    names: ["Snag", "Dart", "Mottle", "Click", "Vesper", "Flit"],
    vitality: 78,
    power: 22,
    armor: 2,
    limited: false,
  },
  deino: {
    id: "deino",
    common: "Deinonychus",
    blurb: "The sickle claw is the whole argument.",
    art: "/dinos/deino.png",
    baseCps: 8,
    growth: 1.15,
    cashBase: 3,
    hatchCost: 900,
    names: ["Sickle", "Rake", "Lash", "Vein", "Hook", "Flick"],
    vitality: 94,
    power: 31,
    armor: 3,
    limited: false,
  },
  euo: {
    id: "euo",
    common: "Euoplocephalus",
    blurb: "A low tank. The club is at the end, as always.",
    art: "/dinos/euo.png",
    baseCps: 12,
    growth: 1.14,
    cashBase: 4,
    hatchCost: 1500,
    names: ["Bulwark", "Knob", "Slab", "Cobble", "Hull", "Drum"],
    vitality: 154,
    power: 19,
    armor: 17,
    limited: false,
  },
  majung: {
    id: "majung",
    common: "Majungasaurus",
    blurb: "A short-faced hunter. It does not share a kill.",
    art: "/dinos/majung.png",
    baseCps: 16,
    growth: 1.13,
    cashBase: 5,
    hatchCost: 980,
    names: ["Maw", "Brand", "Cinder", "Stump", "Gore", "Ash"],
    vitality: 118,
    power: 32,
    armor: 6,
    limited: false,
  },
  cerat: {
    id: "cerat",
    common: "Ceratosaurus",
    blurb: "A horn on the nose and a very old temper.",
    art: "/dinos/cerat.png",
    baseCps: 24,
    growth: 1.12,
    cashBase: 6,
    hatchCost: 1700,
    names: ["Horn", "Notch", "Ember", "Kerr", "Flint", "Sable"],
    vitality: 120,
    power: 35,
    armor: 6,
    limited: false,
  },
  sucho: {
    id: "sucho",
    common: "Suchomimus",
    blurb: "A river fisher with a sail and a long reach.",
    art: "/dinos/sucho.png",
    baseCps: 36,
    growth: 1.11,
    cashBase: 8,
    hatchCost: 2500,
    names: ["Reed", "Barb", "Current", "Skiff", "Gill", "Marsh"],
    vitality: 160,
    power: 32,
    armor: 7,
    limited: false,
  },
  carcha: {
    id: "carcha",
    common: "Carcharodontosaurus",
    blurb: "Shark-toothed and enormous. The arena does not hand this one out.",
    art: "/dinos/carcha.png",
    baseCps: 64,
    growth: 1.1,
    cashBase: 10,
    hatchCost: 4800,
    names: ["Shark", "Pale", "Ivory", "Dune", "Rasp", "Crown"],
    vitality: 220,
    power: 52,
    armor: 11,
    limited: false,
  },
  mapu: {
    id: "mapu",
    common: "Mapusaurus",
    blurb: "A pack-built giant. Legendary, and it still has to be paid for.",
    art: "/dinos/mapu.png",
    baseCps: 110,
    growth: 1.08,
    cashBase: 14,
    hatchCost: 28000,
    names: ["Mapu", "Pack", "Iron", "Dusk", "Lord", "Ashen"],
    vitality: 270,
    power: 66,
    armor: 14,
    limited: false,
  },
  quetz: {
    id: "quetz",
    common: "Quetzalcoatlus",
    blurb: "A mythic flyer the size of a storm. Cash, and a lot of it.",
    art: "/dinos/quetz.png",
    baseCps: 155,
    growth: 1.07,
    cashBase: 16,
    hatchCost: 54000,
    names: ["Quetz", "Gale", "Span", "Cloud", "Sovereign", "Kite"],
    vitality: 210,
    power: 74,
    armor: 8,
    limited: false,
  },
  crestling: {
    id: "crestling",
    common: "Mutant Crestling",
    blurb: "A bred frill. Protoceratops and triceratops, smaller and stranger.",
    art: "/dinos/crestling.png",
    baseCps: 3.2,
    growth: 1.16,
    cashBase: 2,
    hatchCost: 8,
    names: ["Crest", "Nubbin", "Fray", "Collar", "Peb", "Bram"],
    vitality: 110,
    power: 18,
    armor: 7,
    limited: false,
    mutant: true,
    parents: ["frill", "proto"],
    coinCost: 2800,
    breedSeconds: 15 * 60,
    breedSkip: 40,
  },
  skim: {
    id: "skim",
    common: "Mutant Skim",
    blurb: "A bred flyer. Pteranodon and dimorphodon stitched into one shadow.",
    art: "/dinos/skim.png",
    baseCps: 9,
    growth: 1.15,
    cashBase: 3,
    hatchCost: 12,
    names: ["Skim", "Veil", "Dapple", "Shear", "Mote", "Glint"],
    vitality: 90,
    power: 26,
    armor: 3,
    limited: false,
    mutant: true,
    parents: ["glide", "dimorph"],
    coinCost: 4200,
    breedSeconds: 15 * 60,
    breedSkip: 55,
  },
  bramble: {
    id: "bramble",
    common: "Mutant Bramble",
    blurb: "A bred tank. Stegosaurus plates on an ankylosaur's club.",
    art: "/dinos/bramble.png",
    baseCps: 18,
    growth: 1.13,
    cashBase: 4,
    hatchCost: 18,
    names: ["Bramble", "Thicket", "Hedge", "Barb", "Cob", "Knurl"],
    vitality: 170,
    power: 22,
    armor: 16,
    limited: false,
    mutant: true,
    parents: ["plate", "club"],
    coinCost: 7500,
    breedSeconds: 25 * 60,
    breedSkip: 80,
  },
  rake: {
    id: "rake",
    common: "Mutant Rake",
    blurb: "A bred sickle. Velociraptor and deinonychus, faster than either.",
    art: "/dinos/rake.png",
    baseCps: 14,
    growth: 1.14,
    cashBase: 4,
    hatchCost: 20,
    names: ["Rake", "Snare", "Lash", "Vee", "Hook", "Flick"],
    vitality: 100,
    power: 34,
    armor: 4,
    limited: false,
    mutant: true,
    parents: ["swift", "deino"],
    coinCost: 8500,
    breedSeconds: 25 * 60,
    breedSkip: 100,
  },
  brand: {
    id: "brand",
    common: "Mutant Brand",
    blurb: "A bred horned hunter. Carnotaurus and majungasaurus.",
    art: "/dinos/brand.png",
    baseCps: 32,
    growth: 1.12,
    cashBase: 6,
    hatchCost: 28,
    names: ["Brand", "Cinder", "Hook", "Ember", "Scar", "Vesper"],
    vitality: 130,
    power: 40,
    armor: 7,
    limited: false,
    mutant: true,
    parents: ["carno", "majung"],
    coinCost: 15000,
    breedSeconds: 40 * 60,
    breedSkip: 140,
  },
  keel: {
    id: "keel",
    common: "Mutant Keel",
    blurb: "A bred river hunter. Spinosaurus and suchomimus.",
    art: "/dinos/keel.png",
    baseCps: 58,
    growth: 1.1,
    cashBase: 8,
    hatchCost: 36,
    names: ["Keel", "Brine", "Tide", "Skiff", "Gorge", "Wrack"],
    vitality: 190,
    power: 38,
    armor: 9,
    limited: false,
    mutant: true,
    parents: ["spino", "sucho"],
    coinCost: 24000,
    breedSeconds: 40 * 60,
    breedSkip: 180,
  },
  monarch: {
    id: "monarch",
    common: "Mutant Monarch",
    blurb: "A bred giant. Tyrannosaurus and carcharodontosaurus.",
    art: "/dinos/monarch.png",
    baseCps: 95,
    growth: 1.09,
    cashBase: 12,
    hatchCost: 48,
    names: ["Monarch", "Pale", "Ivory", "Crown", "Maw", "Dread"],
    vitality: 250,
    power: 60,
    armor: 13,
    limited: false,
    mutant: true,
    parents: ["rex", "carcha"],
    coinCost: 42000,
    breedSeconds: 60 * 60,
    breedSkip: 230,
  },
  paleon: {
    id: "paleon",
    common: "Mutant Paleon",
    blurb: "A bred myth. Yutyrannus and giganotosaurus, feathered and huge.",
    art: "/dinos/paleon.png",
    baseCps: 170,
    growth: 1.07,
    cashBase: 18,
    hatchCost: 60,
    names: ["Paleon", "Sol", "Ember", "Wreath", "Colossus", "Dawn"],
    vitality: 330,
    power: 82,
    armor: 16,
    limited: false,
    mutant: true,
    parents: ["dawn", "titan"],
    coinCost: 70000,
    breedSeconds: 60 * 60,
    breedSkip: 280,
  },
};

export const BATTLE_LIST = [
  "stray",
  "charge",
  "plates",
  "thermals",
  "pack",
  "bulwark",
  "horn",
  "oldblood",
  "river",
  "apex",
] as const;
export type BattleId = (typeof BATTLE_LIST)[number];

export type BattleStyle = "bold" | "wary" | "wild";

export type Battle = {
  id: BattleId;
  name: string;
  blurb: string;
  speciesId: SpeciesId;
  level: number;
  style: BattleStyle;
  cash: number;
  minLevel: number;
  unlock?: SpeciesId;
};

export const BATTLES: Record<BattleId, Battle> = {
  stray: {
    id: "stray",
    name: "Fence breach",
    blurb: "A stray compsognathus inside the wire.",
    speciesId: "pip",
    level: 1,
    style: "wild",
    cash: 5,
    minLevel: 1,
  },
  charge: {
    id: "charge",
    name: "Frill charge",
    blurb: "It lowers its head and does not stop.",
    speciesId: "frill",
    level: 3,
    style: "bold",
    cash: 10,
    minLevel: 2,
  },
  plates: {
    id: "plates",
    name: "Plate wall",
    blurb: "The tail is the part that matters.",
    speciesId: "plate",
    level: 4,
    style: "wary",
    cash: 16,
    minLevel: 4,
  },
  thermals: {
    id: "thermals",
    name: "From above",
    blurb: "You hear the wings after the hit.",
    speciesId: "glide",
    level: 5,
    style: "wild",
    cash: 24,
    minLevel: 5,
  },
  pack: {
    id: "pack",
    name: "Pack hunt",
    blurb: "One raptor is never only one.",
    speciesId: "swift",
    level: 6,
    style: "wild",
    cash: 34,
    minLevel: 6,
  },
  bulwark: {
    id: "bulwark",
    name: "Bulwark",
    blurb: "Armor first. The club second.",
    speciesId: "club",
    level: 7,
    style: "wary",
    cash: 46,
    minLevel: 7,
  },
  horn: {
    id: "horn",
    name: "Horned shadow",
    blurb: "Win this and a carnotaurus is yours.",
    speciesId: "carno",
    level: 8,
    style: "bold",
    cash: 40,
    minLevel: 8,
    unlock: "carno",
  },
  oldblood: {
    id: "oldblood",
    name: "Old blood",
    blurb: "An allosaurus. Unlock it or walk away.",
    speciesId: "allo",
    level: 10,
    style: "bold",
    cash: 58,
    minLevel: 10,
    unlock: "allo",
  },
  river: {
    id: "river",
    name: "River tyrant",
    blurb: "The spinosaurus is not for sale.",
    speciesId: "spino",
    level: 12,
    style: "wary",
    cash: 80,
    minLevel: 12,
    unlock: "spino",
  },
  apex: {
    id: "apex",
    name: "Apex",
    blurb: "Win this and a tyrannosaurus takes a pen.",
    speciesId: "rex",
    level: 16,
    style: "bold",
    cash: 140,
    minLevel: 14,
    unlock: "rex",
  },
};

export function isSpeciesId(id: string): id is SpeciesId {
  return (SPECIES_ORDER as readonly string[]).includes(id);
}

export function isFoodPackId(id: string): id is FoodPackId {
  return (FOOD_PACK_LIST as readonly string[]).includes(id);
}

export function isBattleId(id: string): id is BattleId {
  return (BATTLE_LIST as readonly string[]).includes(id);
}

export function xpToNext(level: number): number {
  return foodPerSection(level) * SECTIONS;
}

export function levelCap(rank: number): number {
  return RANK_CAP[asRank(rank)];
}

export function foodPerSection(level: number): number {
  return Math.max(1, Math.floor(level));
}

export function cpsFor(species: Species, level: number): number {
  return species.baseCps * Math.pow(species.growth, Math.max(0, level - 1));
}

export function cashForLevel(species: Species, newLevel: number): number {
  return species.cashBase + Math.floor(Math.max(0, newLevel - 2) / 3);
}

export function totalCps(dinos: { speciesId: SpeciesId; level: number }[]): number {
  let sum = 0;
  for (const dino of dinos) sum += cpsFor(SPECIES[dino.speciesId], dino.level);
  return sum;
}

export function offlineCoins(cps: number, elapsedSec: number): number {
  if (cps <= 0 || elapsedSec <= 0) return 0;
  return Math.min(AFK_COIN_CAP, cps * elapsedSec * OFFLINE_RATE);
}

export function dinoWorth(species: Species, level: number, rank = 0): number {
  const growth = 1 + Math.max(0, level - 1) * 0.22;
  const fuse = 1 + Math.max(0, rank) * 0.6;
  return Math.round(species.hatchCost * growth * fuse);
}

export function releaseCash(species: Species, level = 1, rank = 0): number {
  const half = Math.max(1, Math.floor(dinoWorth(species, level, rank) / 2));
  // Feeding and fusion raise value, but a sale never pays more than the shop price.
  return Math.min(half, Math.max(1, species.hatchCost));
}

export const TRAIT_LIST = ["fang", "herd", "hide"] as const;
export type Trait = (typeof TRAIT_LIST)[number];

export const TRAITS: Record<Trait, { name: string; beats: Trait; weak: Trait }> = {
  fang: { name: "Fang", beats: "herd", weak: "hide" },
  herd: { name: "Herd", beats: "hide", weak: "fang" },
  hide: { name: "Hide", beats: "fang", weak: "herd" },
};

export const TRAIT_OF: Record<SpeciesId, Trait> = {
  pip: "herd",
  het: "herd",
  frill: "herd",
  proto: "herd",
  plate: "hide",
  kent: "hide",
  glide: "fang",
  dimorph: "fang",
  swift: "fang",
  deino: "fang",
  club: "hide",
  euo: "hide",
  carno: "fang",
  majung: "fang",
  allo: "fang",
  cerat: "fang",
  spino: "hide",
  sucho: "hide",
  rex: "fang",
  carcha: "fang",
  titan: "fang",
  mapu: "fang",
  dawn: "fang",
  quetz: "fang",
  crestling: "herd",
  skim: "fang",
  bramble: "hide",
  rake: "fang",
  brand: "fang",
  keel: "hide",
  monarch: "fang",
  paleon: "fang",
};

export function traitMult(you: Trait, them: Trait): number {
  if (TRAITS[you].beats === them) return 1.35;
  if (TRAITS[you].weak === them) return 0.72;
  return 1;
}

export function traitNote(you: Trait, them: Trait): string {
  if (TRAITS[you].beats === them) return `${TRAITS[you].name} cuts ${TRAITS[them].name}`;
  if (TRAITS[you].weak === them) return `${TRAITS[them].name} turns ${TRAITS[you].name} aside`;
  return `${TRAITS[you].name} against ${TRAITS[them].name}`;
}

export const BATTLE_COOLDOWN_SEC: Record<BattleId, number> = {
  stray: 3,
  charge: 8,
  plates: 18,
  thermals: 40,
  pack: 90,
  bulwark: 4 * 60,
  horn: 8 * 60,
  oldblood: 15 * 60,
  river: 25 * 60,
  apex: 40 * 60,
};

export function formatWait(ms: number): string {
  const s = Math.max(0, Math.ceil(ms / 1000));
  if (s < 60) return `${s}s`;
  const m = Math.ceil(s / 60);
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  const rem = m % 60;
  return rem ? `${h}h ${rem}m` : `${h}h`;
}

export function formatClock(ms: number): string {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

export function formatRemain(ms: number): string {
  const s = Math.max(0, Math.ceil(ms / 1000));
  if (s >= 3600) return formatWait(ms);
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${String(sec).padStart(2, "0")}`;
}

export type FuseRank = 0 | 1 | 2 | 3 | 4 | 5;

export function asRank(n: number): FuseRank {
  const rank = Math.max(0, Math.min(5, Math.floor(Number.isFinite(n) ? n : 0)));
  return rank as FuseRank;
}

export const RANK_CAP: Record<FuseRank, number> = { 0: 10, 1: 20, 2: 30, 3: 40, 4: 50, 5: 50 };

export type FuseGate = {
  fromRank: FuseRank;
  fromLevel: number;
  toRank: FuseRank;
  toLevel: number;
  seconds: number;
  cost: number;
  skip: number;
};

export const FUSE_GATES: readonly FuseGate[] = [
  { fromRank: 0, fromLevel: 10, toRank: 1, toLevel: 11, seconds: 10 * 60, cost: 12, skip: 48 },
  { fromRank: 1, fromLevel: 20, toRank: 2, toLevel: 21, seconds: 20 * 60, cost: 30, skip: 90 },
  { fromRank: 2, fromLevel: 30, toRank: 3, toLevel: 31, seconds: 30 * 60, cost: 60, skip: 150 },
  { fromRank: 3, fromLevel: 40, toRank: 4, toLevel: 41, seconds: 60 * 60, cost: 120, skip: 220 },
  { fromRank: 4, fromLevel: 50, toRank: 5, toLevel: 50, seconds: 2 * 60 * 60, cost: 250, skip: 320 },
];

export function fuseGate(rank: number, level: number): FuseGate | null {
  return FUSE_GATES.find((gate) => gate.fromRank === rank && gate.fromLevel === level) ?? null;
}

export function rankWord(rank: number): string {
  if (rank >= 5) return "Perfected";
  if (rank <= 0) return "Unfused";
  return `Fuse ${rank}`;
}

export function findBreed(a: SpeciesId, b: SpeciesId): Species | null {
  if (a === b) return null;
  for (const id of SPECIES_ORDER) {
    const species = SPECIES[id];
    const parents = species.parents;
    if (!parents) continue;
    const [left, right] = parents;
    if ((left === a && right === b) || (left === b && right === a)) return species;
  }
  return null;
}

export const GOAL_LIST = ["feed", "level", "fuse", "fight", "win", "hatch", "food", "breed", "chance", "jump"] as const;
export type GoalId = (typeof GOAL_LIST)[number];

export type Goal = {
  id: GoalId;
  name: string;
  detail: string;
  need: number;
  kind: "coins" | "food" | "cash";
  amount: number;
};

export const GOALS: readonly Goal[] = [
  { id: "feed", name: "Feed the herd", detail: "Give 4 bites", need: 4, kind: "food", amount: 20 },
  { id: "level", name: "A growth spurt", detail: "Level a dinosaur once", need: 1, kind: "coins", amount: 50 },
  { id: "fuse", name: "Start a fuse", detail: "Begin one fusion", need: 1, kind: "cash", amount: 8 },
  { id: "fight", name: "Arena regular", detail: "Fight 10 times", need: 10, kind: "cash", amount: 15 },
  { id: "win", name: "Two wins", detail: "Win 2 fights", need: 2, kind: "coins", amount: 40 },
  { id: "hatch", name: "New blood", detail: "Hatch or buy a dinosaur", need: 1, kind: "food", amount: 25 },
  { id: "food", name: "Stock the pantry", detail: "Buy one food pack", need: 1, kind: "cash", amount: 6 },
  { id: "breed", name: "Open the barn", detail: "Start one breeding", need: 1, kind: "cash", amount: 12 },
  { id: "chance", name: "Take a chance", detail: "Spin the wheel or buy a pack", need: 1, kind: "coins", amount: 35 },
  { id: "jump", name: "Fern runner", detail: "Clear 6 jumps", need: 6, kind: "food", amount: 18 },
];

export function isGoalId(id: string): id is GoalId {
  return (GOAL_LIST as readonly string[]).includes(id);
}

export function localDay(now = Date.now()): string {
  const date = new Date(now);
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

export function msUntilMidnight(now = Date.now()): number {
  const date = new Date(now);
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
  return Math.max(0, next.getTime() - now);
}

export const RARITY_OF: Record<SpeciesId, string> = {
  pip: "Starter",
  het: "Starter",
  frill: "Novice",
  proto: "Novice",
  plate: "Common",
  kent: "Common",
  glide: "Uncommon",
  dimorph: "Uncommon",
  swift: "Rare",
  deino: "Rare",
  club: "Elite",
  euo: "Elite",
  carno: "Epic",
  majung: "Epic",
  allo: "Ancient",
  cerat: "Ancient",
  spino: "Relic",
  sucho: "Relic",
  rex: "Apex",
  carcha: "Apex",
  titan: "Legendary",
  mapu: "Legendary",
  dawn: "Mythic",
  quetz: "Mythic",
  crestling: "Novice",
  skim: "Uncommon",
  bramble: "Elite",
  rake: "Rare",
  brand: "Epic",
  keel: "Relic",
  monarch: "Apex",
  paleon: "Mythic",
};

export const COIN_BUY_CASH = 100;
export const CASH_SELL_COIN = 70;
export const CASH_BUY_FOOD = 50;
export const FOOD_SELL_CASH = 80;

export type ExchangeKind = "coinsToCash" | "cashToCoins" | "cashToFood" | "foodToCash";

export const DAY_MS = 24 * 60 * 60 * 1000;
export const STREAK_GAP_MS = 48 * 60 * 60 * 1000;

export type DailyReward =
  | { day: number; kind: "food" | "cash"; amount: number; label: string }
  | { day: number; kind: "dino"; speciesId: SpeciesId; label: string };

export const DAILY: readonly DailyReward[] = [
  { day: 1, kind: "food", amount: 30, label: "30 food" },
  { day: 2, kind: "cash", amount: 20, label: "20 cash" },
  { day: 3, kind: "cash", amount: 100, label: "100 cash" },
  { day: 4, kind: "food", amount: 60, label: "60 food" },
  { day: 5, kind: "cash", amount: 40, label: "40 cash" },
  { day: 6, kind: "cash", amount: 250, label: "250 cash" },
  { day: 7, kind: "dino", speciesId: "dawn", label: "Dawn Tyrant" },
];

export function dailyView(lastClaim: number, index: number, now: number) {
  const safe = ((Math.floor(index) % 7) + 7) % 7;
  if (lastClaim <= 0) return { canClaim: true, index: 0, waitMs: 0, broken: false };
  const since = now - lastClaim;
  if (since >= STREAK_GAP_MS) return { canClaim: true, index: 0, waitMs: 0, broken: true };
  if (since >= DAY_MS) return { canClaim: true, index: safe, waitMs: 0, broken: false };
  return { canClaim: false, index: safe, waitMs: DAY_MS - since, broken: false };
}

export const PACK_LIST = ["brush", "wild", "apex"] as const;
export type PackId = (typeof PACK_LIST)[number];

export type PackOdd = { id: SpeciesId; p: number };

export type DinoPack = {
  id: PackId;
  name: string;
  cost: number;
  blurb: string;
  odds: readonly PackOdd[];
};

export const DINO_PACKS: Record<PackId, DinoPack> = {
  brush: {
    id: "brush",
    name: "Brush pack",
    cost: 70,
    blurb: "Mostly the small ones. A glide is the lucky pull.",
    odds: [
      { id: "pip", p: 68 },
      { id: "frill", p: 24 },
      { id: "plate", p: 7 },
      { id: "glide", p: 1 },
    ],
  },
  wild: {
    id: "wild",
    name: "Wild pack",
    cost: 520,
    blurb: "Mid-park animals. The top of the list is thin on purpose.",
    odds: [
      { id: "frill", p: 22 },
      { id: "plate", p: 30 },
      { id: "glide", p: 24 },
      { id: "swift", p: 14 },
      { id: "club", p: 6 },
      { id: "carno", p: 2.5 },
      { id: "allo", p: 1 },
      { id: "spino", p: 0.5 },
    ],
  },
  apex: {
    id: "apex",
    name: "Apex pack",
    cost: 2600,
    blurb: "Still mostly hunters. A mythic is rare, and that is the point.",
    odds: [
      { id: "swift", p: 28 },
      { id: "club", p: 24 },
      { id: "carno", p: 20 },
      { id: "allo", p: 14 },
      { id: "spino", p: 8 },
      { id: "rex", p: 4.5 },
      { id: "titan", p: 1 },
      { id: "dawn", p: 0.5 },
    ],
  },
};

export function isPackId(id: string): id is PackId {
  return (PACK_LIST as readonly string[]).includes(id);
}

export function rollPack(pack: DinoPack): SpeciesId {
  const roll = Math.random() * 100;
  let acc = 0;
  for (const odd of pack.odds) {
    acc += odd.p;
    if (roll < acc) return odd.id;
  }
  return pack.odds[pack.odds.length - 1].id;
}

export type WheelKind = "coins" | "food" | "cash";

export type WheelPrize = {
  id: string;
  label: string;
  weight: number;
  kind: WheelKind;
  amount: number;
};

export const WHEEL: readonly WheelPrize[] = [
  { id: "c20", label: "20 coins", weight: 24, kind: "coins", amount: 20 },
  { id: "f8", label: "8 food", weight: 20, kind: "food", amount: 8 },
  { id: "c4", label: "4 cash", weight: 16, kind: "cash", amount: 4 },
  { id: "c50", label: "50 coins", weight: 14, kind: "coins", amount: 50 },
  { id: "f20", label: "20 food", weight: 12, kind: "food", amount: 20 },
  { id: "cash6", label: "6 cash", weight: 8, kind: "cash", amount: 6 },
  { id: "cash12", label: "12 cash", weight: 4, kind: "cash", amount: 12 },
  { id: "cash20", label: "20 cash", weight: 2, kind: "cash", amount: 20 },
];

export function rollWheel(): { index: number; prize: WheelPrize } {
  const total = WHEEL.reduce((sum, prize) => sum + prize.weight, 0);
  let roll = Math.random() * total;
  for (let index = 0; index < WHEEL.length; index += 1) {
    roll -= WHEEL[index].weight;
    if (roll <= 0) return { index, prize: WHEEL[index] };
  }
  return { index: 0, prize: WHEEL[0] };
}

export const JUMP_COST = 5;
export const JUMP_CAP = 12;

export type GrantWhere = "pen" | "storage" | "gate";

export type CombatStats = { hp: number; atk: number; armor: number };

export function combatStats(species: Species, level: number): CombatStats {
  const steps = Math.max(0, level - 1);
  return {
    hp: Math.round(species.vitality * (1 + steps * 0.18)),
    atk: Math.round(species.power * (1 + steps * 0.15)),
    armor: species.armor + Math.floor(steps / 5),
  };
}

export type Move = "strike" | "guard" | "lunge";

export function enemyMove(style: BattleStyle): Move {
  const roll = Math.random();
  if (style === "bold") return roll < 0.5 ? "strike" : roll < 0.82 ? "lunge" : "guard";
  if (style === "wary") return roll < 0.42 ? "guard" : roll < 0.8 ? "strike" : "lunge";
  return roll < 0.42 ? "lunge" : roll < 0.74 ? "strike" : "guard";
}

function hit(atk: number, armor: number, mult: number): number {
  const variance = 0.88 + Math.random() * 0.24;
  return Math.max(1, Math.round(atk * mult * variance - armor * 0.28));
}

export function resolveRound(
  you: Move,
  them: Move,
  yours: CombatStats,
  theirs: CombatStats,
  youTrait: Trait = "fang",
  foeTrait: Trait = "fang",
) {
  const youBias = traitMult(youTrait, foeTrait);
  const themBias = traitMult(foeTrait, youTrait);
  const youDmg =
    you === "lunge"
      ? hit(yours.atk, theirs.armor, (them === "guard" ? 0.3 : 1.45) * youBias)
      : you === "guard"
        ? Math.max(1, Math.round(yours.atk * 0.2 * youBias))
        : hit(yours.atk, theirs.armor, (them === "guard" ? 0.72 : 1) * youBias);
  const themDmg =
    them === "lunge"
      ? hit(theirs.atk, yours.armor, (you === "guard" ? 0.3 : 1.45) * themBias)
      : them === "guard"
        ? Math.max(1, Math.round(theirs.atk * 0.2 * themBias))
        : hit(theirs.atk, yours.armor, (you === "guard" ? 0.72 : 1) * themBias);
  return { youDmg, themDmg };
}

export function formatCoins(n: number): string {
  const v = Math.floor(Math.max(0, n));
  if (v < 10000) return v.toLocaleString("en-US");
  const units = ["", "k", "M", "B", "T"] as const;
  let x = v;
  let u = 0;
  while (x >= 1000 && u < units.length - 1) {
    x /= 1000;
    u += 1;
  }
  const digits = x >= 100 ? 0 : x >= 10 ? 1 : 2;
  const text = x.toFixed(digits).replace(/\.0+$/, "").replace(/(\.\d)0$/, "$1");
  return `${text}${units[u]}`;
}

export function formatRate(n: number): string {
  if (!Number.isFinite(n) || n <= 0) return "0";
  if (n < 10) return n.toFixed(1);
  if (n < 100) return Math.round(n).toString();
  return formatCoins(n);
}

export function nextName(speciesId: SpeciesId, used: string[]): string {
  const pool = SPECIES[speciesId].names;
  const taken = new Set(used);
  const free = pool.find((name) => !taken.has(name));
  if (free) return free;
  return `${pool[0]} ${used.length + 1}`;
}

export const PEN_SPOTS: readonly { x: number; y: number }[] = [
  { x: 46, y: 58 },
  { x: 62, y: 42 },
  { x: 30, y: 36 },
  { x: 72, y: 66 },
  { x: 24, y: 70 },
  { x: 54, y: 76 },
  { x: 78, y: 34 },
  { x: 40, y: 24 },
];

export function openSpot(dinos: { x: number; y: number }[]): { x: number; y: number } {
  for (const spot of PEN_SPOTS) {
    const taken = dinos.some((dino) => Math.abs(dino.x - spot.x) < 8 && Math.abs(dino.y - spot.y) < 8);
    if (!taken) return spot;
  }
  return { x: 18 + Math.random() * 64, y: 22 + Math.random() * 56 };
}
