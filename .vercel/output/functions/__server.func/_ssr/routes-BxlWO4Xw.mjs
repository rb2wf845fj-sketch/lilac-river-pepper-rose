import { r as __toESM } from "../_runtime.mjs";
import { Wt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Swords, c as Gift, d as Bone, l as Egg, n as VolumeX, o as ShoppingBasket, r as Volume2, s as Map$1, t as X, u as Drumstick } from "../_libs/lucide-react.mjs";
import { t as create } from "../_libs/zustand.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-BxlWO4Xw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var OFFLINE_CAP_SEC = 28800;
var OFFLINE_RATE = .25;
var AFK_COIN_CAP = 1e4;
var FOOD_CAP = 99999;
var FOOD_PACK_LIST = [
	"handful",
	"sack",
	"crate",
	"wagon",
	"haul"
];
var FOOD_PACKS = {
	handful: {
		id: "handful",
		name: "Handful",
		blurb: "A few bites",
		amount: 5,
		cost: 24
	},
	sack: {
		id: "sack",
		name: "Sack",
		blurb: "Enough for a string of feeds",
		amount: 25,
		cost: 100
	},
	crate: {
		id: "crate",
		name: "Crate",
		blurb: "A stacked crate of feed",
		amount: 80,
		cost: 280
	},
	wagon: {
		id: "wagon",
		name: "Wagon",
		blurb: "A full wagon",
		amount: 220,
		cost: 680
	},
	haul: {
		id: "haul",
		name: "Haul",
		blurb: "The big order",
		amount: 700,
		cost: 1900
	}
};
var SPECIES_ORDER = [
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
	"paleon"
];
var SPECIES = {
	pip: {
		id: "pip",
		common: "Compsognathus",
		blurb: "Small, fast, and always hungry.",
		art: "/dinos/pip.png",
		baseCps: .5,
		growth: 1.2,
		cashBase: 1,
		hatchCost: 28,
		names: [
			"Pip",
			"Skitter",
			"Wick",
			"Rook",
			"Ash",
			"Moth"
		],
		vitality: 68,
		power: 13,
		armor: 1,
		limited: false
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
		names: [
			"Ramp",
			"Husk",
			"Caldera",
			"Bram",
			"Wold",
			"Gore"
		],
		vitality: 118,
		power: 16,
		armor: 8,
		limited: false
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
		names: [
			"Amber",
			"Ridge",
			"Brick",
			"Cob",
			"Slab",
			"Thorn"
		],
		vitality: 136,
		power: 18,
		armor: 11,
		limited: false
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
		names: [
			"Aero",
			"Skim",
			"Crest",
			"Gale",
			"Shade",
			"Kite"
		],
		vitality: 84,
		power: 24,
		armor: 3,
		limited: false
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
		names: [
			"Dash",
			"Flick",
			"Rust",
			"Quill",
			"Vee",
			"Snare"
		],
		vitality: 90,
		power: 29,
		armor: 3,
		limited: false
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
		names: [
			"Boulder",
			"Slag",
			"Thud",
			"Knob",
			"Bulk",
			"Ram"
		],
		vitality: 160,
		power: 20,
		armor: 16,
		limited: false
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
		names: [
			"Cinder",
			"Hook",
			"Rake",
			"Vesper",
			"Brand",
			"Marrow"
		],
		vitality: 112,
		power: 34,
		armor: 5,
		limited: true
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
		names: [
			"Ruin",
			"Sable",
			"Notch",
			"Harrow",
			"Kerr",
			"Flint"
		],
		vitality: 124,
		power: 36,
		armor: 6,
		limited: true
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
		names: [
			"Brine",
			"Keel",
			"Tide",
			"Gorge",
			"Salt",
			"Wrack"
		],
		vitality: 176,
		power: 33,
		armor: 8,
		limited: true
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
		names: [
			"Crown",
			"Monarch",
			"Sovereign",
			"Gnasher",
			"Maw",
			"Dread"
		],
		vitality: 230,
		power: 54,
		armor: 12,
		limited: true
	},
	titan: {
		id: "titan",
		common: "Giganotosaurus",
		blurb: "A southern giant, heavier than the tyrannosaurus. Not a mutant, and not an arena prize.",
		art: "/dinos/titan.png",
		baseCps: 120,
		growth: 1.08,
		cashBase: 14,
		hatchCost: 36e3,
		names: [
			"Giga",
			"Colossus",
			"Austral",
			"Titan",
			"Scar",
			"Goliath"
		],
		vitality: 290,
		power: 70,
		armor: 15,
		limited: false
	},
	dawn: {
		id: "dawn",
		common: "Yutyrannus",
		blurb: "A feathered tyrant from the cold dawn. Mythic. The seventh morning, or a cruelly rare pack.",
		art: "/dinos/dawn.png",
		baseCps: 140,
		growth: 1.07,
		cashBase: 16,
		hatchCost: 48e3,
		names: [
			"Dawn",
			"Ember",
			"Solstice",
			"Aurora",
			"Cinderwreath",
			"Pale"
		],
		vitality: 320,
		power: 78,
		armor: 16,
		limited: true
	},
	het: {
		id: "het",
		common: "Heterodontosaurus",
		blurb: "A little tusker. Quick on the food, light on the coins.",
		art: "/dinos/het.png",
		baseCps: .55,
		growth: 1.2,
		cashBase: 1,
		hatchCost: 34,
		names: [
			"Tusk",
			"Nip",
			"Pebble",
			"Hatch",
			"Dot",
			"Burr"
		],
		vitality: 64,
		power: 14,
		armor: 1,
		limited: false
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
		names: [
			"Beak",
			"Dust",
			"Collar",
			"Peb",
			"Nub",
			"Scrim"
		],
		vitality: 100,
		power: 15,
		armor: 6,
		limited: false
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
		names: [
			"Spike",
			"Thorn",
			"Bram",
			"Quill",
			"Ridge",
			"Barb"
		],
		vitality: 128,
		power: 19,
		armor: 10,
		limited: false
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
		names: [
			"Snag",
			"Dart",
			"Mottle",
			"Click",
			"Vesper",
			"Flit"
		],
		vitality: 78,
		power: 22,
		armor: 2,
		limited: false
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
		names: [
			"Sickle",
			"Rake",
			"Lash",
			"Vein",
			"Hook",
			"Flick"
		],
		vitality: 94,
		power: 31,
		armor: 3,
		limited: false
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
		names: [
			"Bulwark",
			"Knob",
			"Slab",
			"Cobble",
			"Hull",
			"Drum"
		],
		vitality: 154,
		power: 19,
		armor: 17,
		limited: false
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
		names: [
			"Maw",
			"Brand",
			"Cinder",
			"Stump",
			"Gore",
			"Ash"
		],
		vitality: 118,
		power: 32,
		armor: 6,
		limited: false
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
		names: [
			"Horn",
			"Notch",
			"Ember",
			"Kerr",
			"Flint",
			"Sable"
		],
		vitality: 120,
		power: 35,
		armor: 6,
		limited: false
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
		names: [
			"Reed",
			"Barb",
			"Current",
			"Skiff",
			"Gill",
			"Marsh"
		],
		vitality: 160,
		power: 32,
		armor: 7,
		limited: false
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
		names: [
			"Shark",
			"Pale",
			"Ivory",
			"Dune",
			"Rasp",
			"Crown"
		],
		vitality: 220,
		power: 52,
		armor: 11,
		limited: false
	},
	mapu: {
		id: "mapu",
		common: "Mapusaurus",
		blurb: "A pack-built giant. Legendary, and it still has to be paid for.",
		art: "/dinos/mapu.png",
		baseCps: 110,
		growth: 1.08,
		cashBase: 14,
		hatchCost: 28e3,
		names: [
			"Mapu",
			"Pack",
			"Iron",
			"Dusk",
			"Lord",
			"Ashen"
		],
		vitality: 270,
		power: 66,
		armor: 14,
		limited: false
	},
	quetz: {
		id: "quetz",
		common: "Quetzalcoatlus",
		blurb: "A mythic flyer the size of a storm. Cash, and a lot of it.",
		art: "/dinos/quetz.png",
		baseCps: 155,
		growth: 1.07,
		cashBase: 16,
		hatchCost: 54e3,
		names: [
			"Quetz",
			"Gale",
			"Span",
			"Cloud",
			"Sovereign",
			"Kite"
		],
		vitality: 210,
		power: 74,
		armor: 8,
		limited: false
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
		names: [
			"Crest",
			"Nubbin",
			"Fray",
			"Collar",
			"Peb",
			"Bram"
		],
		vitality: 110,
		power: 18,
		armor: 7,
		limited: false,
		mutant: true,
		parents: ["frill", "proto"],
		coinCost: 2800,
		breedSeconds: 900,
		breedSkip: 40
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
		names: [
			"Skim",
			"Veil",
			"Dapple",
			"Shear",
			"Mote",
			"Glint"
		],
		vitality: 90,
		power: 26,
		armor: 3,
		limited: false,
		mutant: true,
		parents: ["glide", "dimorph"],
		coinCost: 4200,
		breedSeconds: 900,
		breedSkip: 55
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
		names: [
			"Bramble",
			"Thicket",
			"Hedge",
			"Barb",
			"Cob",
			"Knurl"
		],
		vitality: 170,
		power: 22,
		armor: 16,
		limited: false,
		mutant: true,
		parents: ["plate", "club"],
		coinCost: 7500,
		breedSeconds: 1500,
		breedSkip: 80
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
		names: [
			"Rake",
			"Snare",
			"Lash",
			"Vee",
			"Hook",
			"Flick"
		],
		vitality: 100,
		power: 34,
		armor: 4,
		limited: false,
		mutant: true,
		parents: ["swift", "deino"],
		coinCost: 8500,
		breedSeconds: 1500,
		breedSkip: 100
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
		names: [
			"Brand",
			"Cinder",
			"Hook",
			"Ember",
			"Scar",
			"Vesper"
		],
		vitality: 130,
		power: 40,
		armor: 7,
		limited: false,
		mutant: true,
		parents: ["carno", "majung"],
		coinCost: 15e3,
		breedSeconds: 2400,
		breedSkip: 140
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
		names: [
			"Keel",
			"Brine",
			"Tide",
			"Skiff",
			"Gorge",
			"Wrack"
		],
		vitality: 190,
		power: 38,
		armor: 9,
		limited: false,
		mutant: true,
		parents: ["spino", "sucho"],
		coinCost: 24e3,
		breedSeconds: 2400,
		breedSkip: 180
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
		names: [
			"Monarch",
			"Pale",
			"Ivory",
			"Crown",
			"Maw",
			"Dread"
		],
		vitality: 250,
		power: 60,
		armor: 13,
		limited: false,
		mutant: true,
		parents: ["rex", "carcha"],
		coinCost: 42e3,
		breedSeconds: 3600,
		breedSkip: 230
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
		names: [
			"Paleon",
			"Sol",
			"Ember",
			"Wreath",
			"Colossus",
			"Dawn"
		],
		vitality: 330,
		power: 82,
		armor: 16,
		limited: false,
		mutant: true,
		parents: ["dawn", "titan"],
		coinCost: 7e4,
		breedSeconds: 3600,
		breedSkip: 280
	}
};
var BATTLE_LIST = [
	"stray",
	"charge",
	"plates",
	"thermals",
	"pack",
	"bulwark",
	"horn",
	"oldblood",
	"river",
	"apex"
];
var BATTLES = {
	stray: {
		id: "stray",
		name: "Fence breach",
		blurb: "A stray compsognathus inside the wire.",
		speciesId: "pip",
		level: 1,
		style: "wild",
		cash: 5,
		minLevel: 1
	},
	charge: {
		id: "charge",
		name: "Frill charge",
		blurb: "It lowers its head and does not stop.",
		speciesId: "frill",
		level: 3,
		style: "bold",
		cash: 10,
		minLevel: 2
	},
	plates: {
		id: "plates",
		name: "Plate wall",
		blurb: "The tail is the part that matters.",
		speciesId: "plate",
		level: 4,
		style: "wary",
		cash: 16,
		minLevel: 4
	},
	thermals: {
		id: "thermals",
		name: "From above",
		blurb: "You hear the wings after the hit.",
		speciesId: "glide",
		level: 5,
		style: "wild",
		cash: 24,
		minLevel: 5
	},
	pack: {
		id: "pack",
		name: "Pack hunt",
		blurb: "One raptor is never only one.",
		speciesId: "swift",
		level: 6,
		style: "wild",
		cash: 34,
		minLevel: 6
	},
	bulwark: {
		id: "bulwark",
		name: "Bulwark",
		blurb: "Armor first. The club second.",
		speciesId: "club",
		level: 7,
		style: "wary",
		cash: 46,
		minLevel: 7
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
		unlock: "carno"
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
		unlock: "allo"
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
		unlock: "spino"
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
		unlock: "rex"
	}
};
function isSpeciesId(id) {
	return SPECIES_ORDER.includes(id);
}
function isFoodPackId(id) {
	return FOOD_PACK_LIST.includes(id);
}
function isBattleId(id) {
	return BATTLE_LIST.includes(id);
}
function levelCap(rank) {
	return RANK_CAP[asRank(rank)];
}
function foodPerSection(level) {
	return Math.max(1, Math.floor(level));
}
function cpsFor(species, level) {
	return species.baseCps * Math.pow(species.growth, Math.max(0, level - 1));
}
function cashForLevel(species, newLevel) {
	return species.cashBase + Math.floor(Math.max(0, newLevel - 2) / 3);
}
function totalCps(dinos) {
	let sum = 0;
	for (const dino of dinos) sum += cpsFor(SPECIES[dino.speciesId], dino.level);
	return sum;
}
function dinoWorth(species, level, rank = 0) {
	const growth = 1 + Math.max(0, level - 1) * .22;
	const fuse = 1 + Math.max(0, rank) * .6;
	return Math.round(species.hatchCost * growth * fuse);
}
function releaseCash(species, level = 1, rank = 0) {
	const half = Math.max(1, Math.floor(dinoWorth(species, level, rank) / 2));
	return Math.min(half, Math.max(1, species.hatchCost));
}
var TRAITS = {
	fang: {
		name: "Fang",
		beats: "herd",
		weak: "hide"
	},
	herd: {
		name: "Herd",
		beats: "hide",
		weak: "fang"
	},
	hide: {
		name: "Hide",
		beats: "fang",
		weak: "herd"
	}
};
var TRAIT_OF = {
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
	paleon: "fang"
};
function traitMult(you, them) {
	if (TRAITS[you].beats === them) return 1.35;
	if (TRAITS[you].weak === them) return .72;
	return 1;
}
function traitNote(you, them) {
	if (TRAITS[you].beats === them) return `${TRAITS[you].name} cuts ${TRAITS[them].name}`;
	if (TRAITS[you].weak === them) return `${TRAITS[them].name} turns ${TRAITS[you].name} aside`;
	return `${TRAITS[you].name} against ${TRAITS[them].name}`;
}
var BATTLE_COOLDOWN_SEC = {
	stray: 3,
	charge: 8,
	plates: 18,
	thermals: 40,
	pack: 90,
	bulwark: 240,
	horn: 480,
	oldblood: 900,
	river: 1500,
	apex: 2400
};
function formatWait(ms) {
	const s = Math.max(0, Math.ceil(ms / 1e3));
	if (s < 60) return `${s}s`;
	const m = Math.ceil(s / 60);
	if (m < 60) return `${m}m`;
	const h = Math.floor(m / 60);
	const rem = m % 60;
	return rem ? `${h}h ${rem}m` : `${h}h`;
}
function formatClock(ms) {
	const s = Math.max(0, Math.ceil(ms / 1e3));
	const h = Math.floor(s / 3600);
	const m = Math.floor(s % 3600 / 60);
	const sec = s % 60;
	return `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}
function formatRemain(ms) {
	const s = Math.max(0, Math.ceil(ms / 1e3));
	if (s >= 3600) return formatWait(ms);
	const m = Math.floor(s / 60);
	const sec = s % 60;
	return `${m}:${String(sec).padStart(2, "0")}`;
}
function asRank(n) {
	return Math.max(0, Math.min(5, Math.floor(Number.isFinite(n) ? n : 0)));
}
var RANK_CAP = {
	0: 10,
	1: 20,
	2: 30,
	3: 40,
	4: 50,
	5: 50
};
var FUSE_GATES = [
	{
		fromRank: 0,
		fromLevel: 10,
		toRank: 1,
		toLevel: 11,
		seconds: 600,
		cost: 12,
		skip: 48
	},
	{
		fromRank: 1,
		fromLevel: 20,
		toRank: 2,
		toLevel: 21,
		seconds: 1200,
		cost: 30,
		skip: 90
	},
	{
		fromRank: 2,
		fromLevel: 30,
		toRank: 3,
		toLevel: 31,
		seconds: 1800,
		cost: 60,
		skip: 150
	},
	{
		fromRank: 3,
		fromLevel: 40,
		toRank: 4,
		toLevel: 41,
		seconds: 3600,
		cost: 120,
		skip: 220
	},
	{
		fromRank: 4,
		fromLevel: 50,
		toRank: 5,
		toLevel: 50,
		seconds: 7200,
		cost: 250,
		skip: 320
	}
];
function fuseGate(rank, level) {
	return FUSE_GATES.find((gate) => gate.fromRank === rank && gate.fromLevel === level) ?? null;
}
function rankWord(rank) {
	if (rank >= 5) return "Perfected";
	if (rank <= 0) return "Unfused";
	return `Fuse ${rank}`;
}
function findBreed(a, b) {
	if (a === b) return null;
	for (const id of SPECIES_ORDER) {
		const species = SPECIES[id];
		const parents = species.parents;
		if (!parents) continue;
		const [left, right] = parents;
		if (left === a && right === b || left === b && right === a) return species;
	}
	return null;
}
var GOAL_LIST = [
	"feed",
	"level",
	"fuse",
	"fight",
	"win",
	"hatch",
	"food",
	"breed",
	"chance",
	"jump"
];
var GOALS = [
	{
		id: "feed",
		name: "Feed the herd",
		detail: "Give 4 bites",
		need: 4,
		kind: "food",
		amount: 20
	},
	{
		id: "level",
		name: "A growth spurt",
		detail: "Level a dinosaur once",
		need: 1,
		kind: "coins",
		amount: 50
	},
	{
		id: "fuse",
		name: "Start a fuse",
		detail: "Begin one fusion",
		need: 1,
		kind: "cash",
		amount: 8
	},
	{
		id: "fight",
		name: "Arena regular",
		detail: "Fight 10 times",
		need: 10,
		kind: "cash",
		amount: 15
	},
	{
		id: "win",
		name: "Two wins",
		detail: "Win 2 fights",
		need: 2,
		kind: "coins",
		amount: 40
	},
	{
		id: "hatch",
		name: "New blood",
		detail: "Hatch or buy a dinosaur",
		need: 1,
		kind: "food",
		amount: 25
	},
	{
		id: "food",
		name: "Stock the pantry",
		detail: "Buy one food pack",
		need: 1,
		kind: "cash",
		amount: 6
	},
	{
		id: "breed",
		name: "Open the barn",
		detail: "Start one breeding",
		need: 1,
		kind: "cash",
		amount: 12
	},
	{
		id: "chance",
		name: "Take a chance",
		detail: "Spin the wheel or buy a pack",
		need: 1,
		kind: "coins",
		amount: 35
	},
	{
		id: "jump",
		name: "Fern runner",
		detail: "Clear 6 jumps",
		need: 6,
		kind: "food",
		amount: 18
	}
];
function isGoalId(id) {
	return GOAL_LIST.includes(id);
}
function localDay(now = Date.now()) {
	const date = new Date(now);
	return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}
function msUntilMidnight(now = Date.now()) {
	const date = new Date(now);
	const next = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
	return Math.max(0, next.getTime() - now);
}
var RARITY_OF = {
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
	paleon: "Mythic"
};
var DAY_MS = 864e5;
var DAILY = [
	{
		day: 1,
		kind: "food",
		amount: 30,
		label: "30 food"
	},
	{
		day: 2,
		kind: "cash",
		amount: 20,
		label: "20 cash"
	},
	{
		day: 3,
		kind: "cash",
		amount: 100,
		label: "100 cash"
	},
	{
		day: 4,
		kind: "food",
		amount: 60,
		label: "60 food"
	},
	{
		day: 5,
		kind: "cash",
		amount: 40,
		label: "40 cash"
	},
	{
		day: 6,
		kind: "cash",
		amount: 250,
		label: "250 cash"
	},
	{
		day: 7,
		kind: "dino",
		speciesId: "dawn",
		label: "Dawn Tyrant"
	}
];
function dailyView(lastClaim, index, now) {
	const safe = (Math.floor(index) % 7 + 7) % 7;
	if (lastClaim <= 0) return {
		canClaim: true,
		index: 0,
		waitMs: 0,
		broken: false
	};
	const since = now - lastClaim;
	if (since >= 1728e5) return {
		canClaim: true,
		index: 0,
		waitMs: 0,
		broken: true
	};
	if (since >= 864e5) return {
		canClaim: true,
		index: safe,
		waitMs: 0,
		broken: false
	};
	return {
		canClaim: false,
		index: safe,
		waitMs: DAY_MS - since,
		broken: false
	};
}
var PACK_LIST = [
	"brush",
	"wild",
	"apex"
];
var DINO_PACKS = {
	brush: {
		id: "brush",
		name: "Brush pack",
		cost: 70,
		blurb: "Mostly the small ones. A glide is the lucky pull.",
		odds: [
			{
				id: "pip",
				p: 68
			},
			{
				id: "frill",
				p: 24
			},
			{
				id: "plate",
				p: 7
			},
			{
				id: "glide",
				p: 1
			}
		]
	},
	wild: {
		id: "wild",
		name: "Wild pack",
		cost: 520,
		blurb: "Mid-park animals. The top of the list is thin on purpose.",
		odds: [
			{
				id: "frill",
				p: 22
			},
			{
				id: "plate",
				p: 30
			},
			{
				id: "glide",
				p: 24
			},
			{
				id: "swift",
				p: 14
			},
			{
				id: "club",
				p: 6
			},
			{
				id: "carno",
				p: 2.5
			},
			{
				id: "allo",
				p: 1
			},
			{
				id: "spino",
				p: .5
			}
		]
	},
	apex: {
		id: "apex",
		name: "Apex pack",
		cost: 2600,
		blurb: "Still mostly hunters. A mythic is rare, and that is the point.",
		odds: [
			{
				id: "swift",
				p: 28
			},
			{
				id: "club",
				p: 24
			},
			{
				id: "carno",
				p: 20
			},
			{
				id: "allo",
				p: 14
			},
			{
				id: "spino",
				p: 8
			},
			{
				id: "rex",
				p: 4.5
			},
			{
				id: "titan",
				p: 1
			},
			{
				id: "dawn",
				p: .5
			}
		]
	}
};
function isPackId(id) {
	return PACK_LIST.includes(id);
}
function rollPack(pack) {
	const roll = Math.random() * 100;
	let acc = 0;
	for (const odd of pack.odds) {
		acc += odd.p;
		if (roll < acc) return odd.id;
	}
	return pack.odds[pack.odds.length - 1].id;
}
var WHEEL = [
	{
		id: "c20",
		label: "20 coins",
		weight: 24,
		kind: "coins",
		amount: 20
	},
	{
		id: "f8",
		label: "8 food",
		weight: 20,
		kind: "food",
		amount: 8
	},
	{
		id: "c4",
		label: "4 cash",
		weight: 16,
		kind: "cash",
		amount: 4
	},
	{
		id: "c50",
		label: "50 coins",
		weight: 14,
		kind: "coins",
		amount: 50
	},
	{
		id: "f20",
		label: "20 food",
		weight: 12,
		kind: "food",
		amount: 20
	},
	{
		id: "cash6",
		label: "6 cash",
		weight: 8,
		kind: "cash",
		amount: 6
	},
	{
		id: "cash12",
		label: "12 cash",
		weight: 4,
		kind: "cash",
		amount: 12
	},
	{
		id: "cash20",
		label: "20 cash",
		weight: 2,
		kind: "cash",
		amount: 20
	}
];
function rollWheel() {
	const total = WHEEL.reduce((sum, prize) => sum + prize.weight, 0);
	let roll = Math.random() * total;
	for (let index = 0; index < WHEEL.length; index += 1) {
		roll -= WHEEL[index].weight;
		if (roll <= 0) return {
			index,
			prize: WHEEL[index]
		};
	}
	return {
		index: 0,
		prize: WHEEL[0]
	};
}
function combatStats(species, level) {
	const steps = Math.max(0, level - 1);
	return {
		hp: Math.round(species.vitality * (1 + steps * .18)),
		atk: Math.round(species.power * (1 + steps * .15)),
		armor: species.armor + Math.floor(steps / 5)
	};
}
function enemyMove(style) {
	const roll = Math.random();
	if (style === "bold") return roll < .5 ? "strike" : roll < .82 ? "lunge" : "guard";
	if (style === "wary") return roll < .42 ? "guard" : roll < .8 ? "strike" : "lunge";
	return roll < .42 ? "lunge" : roll < .74 ? "strike" : "guard";
}
function hit(atk, armor, mult) {
	const variance = .88 + Math.random() * .24;
	return Math.max(1, Math.round(atk * mult * variance - armor * .28));
}
function resolveRound(you, them, yours, theirs, youTrait = "fang", foeTrait = "fang") {
	const youBias = traitMult(youTrait, foeTrait);
	const themBias = traitMult(foeTrait, youTrait);
	return {
		youDmg: you === "lunge" ? hit(yours.atk, theirs.armor, (them === "guard" ? .3 : 1.45) * youBias) : you === "guard" ? Math.max(1, Math.round(yours.atk * .2 * youBias)) : hit(yours.atk, theirs.armor, (them === "guard" ? .72 : 1) * youBias),
		themDmg: them === "lunge" ? hit(theirs.atk, yours.armor, (you === "guard" ? .3 : 1.45) * themBias) : them === "guard" ? Math.max(1, Math.round(theirs.atk * .2 * themBias)) : hit(theirs.atk, yours.armor, (you === "guard" ? .72 : 1) * themBias)
	};
}
function formatCoins(n) {
	const v = Math.floor(Math.max(0, n));
	if (v < 1e4) return v.toLocaleString("en-US");
	const units = [
		"",
		"k",
		"M",
		"B",
		"T"
	];
	let x = v;
	let u = 0;
	while (x >= 1e3 && u < units.length - 1) {
		x /= 1e3;
		u += 1;
	}
	const digits = x >= 100 ? 0 : x >= 10 ? 1 : 2;
	return `${x.toFixed(digits).replace(/\.0+$/, "").replace(/(\.\d)0$/, "$1")}${units[u]}`;
}
function formatRate(n) {
	if (!Number.isFinite(n) || n <= 0) return "0";
	if (n < 10) return n.toFixed(1);
	if (n < 100) return Math.round(n).toString();
	return formatCoins(n);
}
function nextName(speciesId, used) {
	const pool = SPECIES[speciesId].names;
	const taken = new Set(used);
	const free = pool.find((name) => !taken.has(name));
	if (free) return free;
	return `${pool[0]} ${used.length + 1}`;
}
var PEN_SPOTS = [
	{
		x: 46,
		y: 58
	},
	{
		x: 62,
		y: 42
	},
	{
		x: 30,
		y: 36
	},
	{
		x: 72,
		y: 66
	},
	{
		x: 24,
		y: 70
	},
	{
		x: 54,
		y: 76
	},
	{
		x: 78,
		y: 34
	},
	{
		x: 40,
		y: 24
	}
];
function openSpot(dinos) {
	for (const spot of PEN_SPOTS) if (!dinos.some((dino) => Math.abs(dino.x - spot.x) < 8 && Math.abs(dino.y - spot.y) < 8)) return spot;
	return {
		x: 18 + Math.random() * 64,
		y: 22 + Math.random() * 56
	};
}
var ctx = null;
var muted = false;
var listeners = /* @__PURE__ */ new Set();
function emit() {
	listeners.forEach((fn) => fn());
}
function subscribeAudio(fn) {
	listeners.add(fn);
	return () => listeners.delete(fn);
}
function getAudio() {
	return {
		ctx,
		muted
	};
}
function setMuted(next) {
	muted = next;
	emit();
}
function unlockAudio() {
	if (typeof window === "undefined") return;
	const AC = window.AudioContext || window.webkitAudioContext;
	if (!AC) return;
	if (!ctx) ctx = new AC();
	if (ctx.state === "suspended") ctx.resume().then(emit);
	else emit();
}
function tone(freq, dur, type, gain, delay = 0) {
	if (!ctx || muted || ctx.state !== "running") return;
	const t = ctx.currentTime + delay;
	const osc = ctx.createOscillator();
	const amp = ctx.createGain();
	osc.type = type;
	osc.frequency.setValueAtTime(freq, t);
	amp.gain.setValueAtTime(1e-4, t);
	amp.gain.exponentialRampToValueAtTime(Math.max(2e-4, gain), t + .015);
	amp.gain.exponentialRampToValueAtTime(1e-4, t + dur);
	osc.connect(amp);
	amp.connect(ctx.destination);
	osc.start(t);
	osc.stop(t + dur + .02);
}
function sfxFeed() {
	tone(620, .07, "triangle", .045);
	tone(880, .06, "sine", .03, .045);
}
function sfxLevel() {
	tone(523, .1, "triangle", .05);
	tone(659, .1, "triangle", .05, .08);
	tone(784, .12, "triangle", .05, .16);
	tone(1046, .18, "sine", .04, .24);
}
function sfxBuy() {
	tone(440, .07, "sine", .04);
	tone(660, .09, "sine", .03, .05);
}
function sfxHatch() {
	tone(392, .11, "triangle", .05);
	tone(523, .12, "triangle", .05, .09);
	tone(659, .14, "sine", .045, .18);
	tone(784, .2, "sine", .035, .28);
}
function sfxDeny() {
	tone(196, .12, "sine", .03);
}
function sfxHit() {
	tone(140, .08, "sawtooth", .03);
	tone(90, .1, "sine", .04, .02);
}
function sfxWin() {
	tone(392, .1, "triangle", .045);
	tone(494, .12, "triangle", .04, .08);
	tone(587, .16, "sine", .04, .16);
}
function sfxLose() {
	tone(220, .14, "sine", .04);
	tone(160, .2, "triangle", .035, .1);
}
function sfxTutorial(step = 0) {
	const base = 340 + step * 36;
	tone(base, .07, "sine", .04);
	tone(base * 1.25, .1, "triangle", .028, .06);
}
var SAVE_KEY = "fern-fang-save";
var OLD_FOODS = [
	"berry",
	"fern",
	"fish",
	"roast",
	"feast"
];
var seq = 1;
var nextSeq = () => seq++;
function starterDino() {
	return {
		id: "starter-pip",
		speciesId: "pip",
		name: "Pip",
		level: 1,
		xp: 0,
		x: 46,
		y: 58,
		pen: 0,
		fuseRank: 0
	};
}
function freshData() {
	return {
		coins: 40,
		cash: 0,
		food: 8,
		pens: 10,
		dinos: [starterDino()],
		stored: [],
		fuses: [],
		breed: null,
		sealed: null,
		goalDay: localDay(),
		goalProg: {},
		seenIntro: false,
		muted: false,
		unlocked: [],
		cleared: [],
		pending: [],
		cooldowns: {},
		lastClaim: 0,
		dailyIndex: 0,
		wheelAt: 0
	};
}
function finite(n, fallback = 0) {
	return typeof n === "number" && Number.isFinite(n) ? n : fallback;
}
function clampPct(n) {
	if (!Number.isFinite(n)) return 50;
	return Math.max(4, Math.min(96, n));
}
function idList(value, check) {
	if (!Array.isArray(value)) return [];
	const out = [];
	for (const item of value) if (typeof item === "string" && check(item) && !out.includes(item)) out.push(item);
	return out;
}
function readFood(data) {
	if (typeof data.food === "number") return Math.max(0, Math.min(FOOD_CAP, Math.floor(data.food)));
	let sum = 0;
	if (data.foods && typeof data.foods === "object") {
		const foods = data.foods;
		for (const id of OLD_FOODS) sum += Math.max(0, Math.floor(finite(foods[id], 0)));
	}
	return Math.min(FOOD_CAP, sum);
}
function readDino(entry, index, legacy) {
	if (!entry || typeof entry !== "object") return null;
	const row = entry;
	if (typeof row.speciesId !== "string" || !isSpeciesId(row.speciesId)) return null;
	let level = Math.max(1, Math.min(50, Math.floor(finite(row.level, 1))));
	const fuseRank = typeof row.fuseRank === "number" ? asRank(row.fuseRank) : level > 40 ? asRank(4) : level > 30 ? asRank(3) : level > 20 ? asRank(2) : row.fused || level > 10 ? asRank(1) : asRank(0);
	const cap = levelCap(fuseRank);
	level = Math.min(level, cap);
	const name = typeof row.name === "string" ? row.name.replace(/\s+/g, " ").trim().slice(0, 16) : "";
	const sections = legacy ? 0 : Math.floor(finite(row.xp, 0));
	return {
		id: typeof row.id === "string" && row.id ? row.id.slice(0, 64) : `dino-${index}`,
		speciesId: row.speciesId,
		name: name || SPECIES[row.speciesId].names[0],
		level,
		xp: level >= cap ? 0 : Math.max(0, Math.min(3, sections)),
		x: clampPct(finite(row.x, PEN_SPOTS[index % PEN_SPOTS.length].x)),
		y: clampPct(finite(row.y, PEN_SPOTS[index % PEN_SPOTS.length].y)),
		pen: Math.floor(finite(row.pen, -1)),
		fuseRank
	};
}
function assignPens(dinos, penCount, reserved = /* @__PURE__ */ new Set()) {
	const used = new Set(reserved);
	const marked = dinos.map((dino) => {
		const pen = dino.pen >= 0 && dino.pen < penCount && !used.has(dino.pen) ? dino.pen : -1;
		if (pen >= 0) used.add(pen);
		return {
			...dino,
			pen
		};
	});
	let next = 0;
	return marked.map((dino) => {
		if (dino.pen >= 0) return dino;
		while (used.has(next) || next < penCount && reserved.has(next)) next += 1;
		if (next >= penCount) return {
			...dino,
			pen: -1
		};
		used.add(next);
		const pen = next;
		next += 1;
		return {
			...dino,
			pen
		};
	});
}
function openPen(dinos, pens, fuses = [], breed = null) {
	const used = /* @__PURE__ */ new Set();
	for (const dino of dinos) if (dino.pen >= 0) used.add(dino.pen);
	for (const job of fuses) used.add(job.pen);
	if (breed && breed.parentA.pen >= 0) used.add(breed.parentA.pen);
	if (breed && breed.parentB.pen >= 0) used.add(breed.parentB.pen);
	for (let pen = 0; pen < pens; pen += 1) if (!used.has(pen)) return pen;
	return null;
}
function herdNames(dinos, stored, speciesId) {
	return [...dinos, ...stored].filter((dino) => dino.speciesId === speciesId).map((dino) => dino.name);
}
function makeDino(speciesId, dinos, stored, pen) {
	const spot = openSpot(dinos);
	return {
		id: crypto.randomUUID(),
		speciesId,
		name: nextName(speciesId, herdNames(dinos, stored, speciesId)),
		level: 1,
		xp: 0,
		x: spot.x,
		y: spot.y,
		pen,
		fuseRank: 0
	};
}
function readCooldowns(value) {
	if (!value || typeof value !== "object") return {};
	const out = {};
	for (const [key, raw] of Object.entries(value)) {
		if (!isBattleId(key)) continue;
		const at = finite(raw, 0);
		if (at > 0) out[key] = at;
	}
	return out;
}
function readFuses(value, pens) {
	if (!Array.isArray(value)) return [];
	const used = /* @__PURE__ */ new Set();
	const out = [];
	for (const entry of value) {
		if (!entry || typeof entry !== "object") continue;
		const row = entry;
		if (typeof row.speciesId !== "string" || !isSpeciesId(row.speciesId)) continue;
		const pen = Math.floor(finite(row.pen, -1));
		if (pen < 0 || pen >= pens || used.has(pen)) continue;
		const readyAt = finite(row.readyAt, 0);
		if (readyAt <= 0) continue;
		used.add(pen);
		const name = typeof row.name === "string" ? row.name.replace(/\s+/g, " ").trim().slice(0, 16) : "";
		out.push({
			id: typeof row.id === "string" && row.id ? row.id.slice(0, 64) : `fuse-${out.length}`,
			speciesId: row.speciesId,
			name: name || SPECIES[row.speciesId].names[0],
			pen,
			readyAt,
			toLevel: Math.max(1, Math.min(50, Math.floor(finite(row.toLevel, 11)))),
			toRank: asRank(finite(row.toRank, 1)),
			skip: Math.max(1, Math.floor(finite(row.skip, FUSE_GATES.find((gate) => gate.toRank === asRank(finite(row.toRank, 1)))?.skip ?? 20)))
		});
	}
	return out;
}
function readBreed(value) {
	if (!value || typeof value !== "object") return null;
	const row = value;
	if (typeof row.mutantId !== "string" || !isSpeciesId(row.mutantId)) return null;
	const species = SPECIES[row.mutantId];
	if (!species.mutant) return null;
	const parentA = readDino(row.parentA, 0, false);
	const parentB = readDino(row.parentB, 1, false);
	if (!parentA || !parentB) return null;
	const readyAt = finite(row.readyAt, 0);
	if (readyAt <= 0) return null;
	const name = typeof row.name === "string" ? row.name.replace(/\s+/g, " ").trim().slice(0, 16) : "";
	return {
		id: typeof row.id === "string" && row.id ? row.id.slice(0, 64) : "breed",
		mutantId: row.mutantId,
		name: name || species.names[0],
		readyAt,
		skip: Math.max(1, Math.floor(finite(row.skip, species.breedSkip ?? 20))),
		parentA,
		parentB
	};
}
function readSealed(value) {
	if (!value || typeof value !== "object") return null;
	const row = value;
	if (typeof row.packId !== "string" || !isPackId(row.packId)) return null;
	if (typeof row.speciesId !== "string" || !isSpeciesId(row.speciesId)) return null;
	return {
		packId: row.packId,
		speciesId: row.speciesId
	};
}
function readGoals(value) {
	if (!value || typeof value !== "object") return {};
	const out = {};
	for (const [key, raw] of Object.entries(value)) {
		if (!isGoalId(key)) continue;
		out[key] = Math.max(0, Math.floor(finite(raw, 0)));
	}
	return out;
}
function progressGoal(base, id, amount = 1) {
	const day = localDay();
	const prog = base.goalDay === day ? { ...base.goalProg } : {};
	const goal = GOALS.find((entry) => entry.id === id);
	if (!goal) return {
		goalDay: day,
		goalProg: prog,
		cash: base.cash,
		coins: base.coins,
		food: base.food,
		goalToast: null
	};
	const prev = prog[id] ?? 0;
	if (prev >= goal.need) return {
		goalDay: day,
		goalProg: prog,
		cash: base.cash,
		coins: base.coins,
		food: base.food,
		goalToast: null
	};
	const next = Math.min(goal.need, prev + amount);
	prog[id] = next;
	let cash = base.cash;
	let coins = base.coins;
	let food = base.food;
	let goalToast = null;
	if (prev < goal.need && next >= goal.need) {
		if (goal.kind === "cash") cash += goal.amount;
		if (goal.kind === "coins") coins += goal.amount;
		if (goal.kind === "food") food = Math.min(FOOD_CAP, food + goal.amount);
		goalToast = {
			id: nextSeq(),
			title: goal.name,
			detail: `Daily goal done. +${goal.amount} ${goal.kind}.`
		};
	}
	return {
		goalDay: day,
		goalProg: prog,
		cash,
		coins,
		food,
		goalToast
	};
}
function sanitize(raw) {
	if (!raw || typeof raw !== "object") return null;
	const data = raw;
	if (data.version !== 1 && data.version !== 2 && data.version !== 3 && data.version !== 4 && data.version !== 5 && data.version !== 6) return null;
	const legacy = data.version < 4;
	const dinos = [];
	if (Array.isArray(data.dinos)) for (const entry of data.dinos) {
		const dino = readDino(entry, dinos.length, legacy);
		if (dino) dinos.push(dino);
		if (dinos.length >= 16) break;
	}
	const stored = [];
	if (Array.isArray(data.stored)) for (const entry of data.stored) {
		const dino = readDino(entry, stored.length, legacy);
		if (!dino) continue;
		stored.push({
			...dino,
			pen: -1
		});
		if (stored.length >= 24) break;
	}
	let pens = Math.floor(finite(data.pens, 10));
	if (!Number.isFinite(pens) || data.pens == null) pens = 10;
	pens = Math.max(10, Math.min(16, pens));
	const fuses = readFuses(data.fuses, pens);
	const breed = readBreed(data.breed);
	const reserved = new Set(fuses.map((job) => job.pen));
	if (breed && breed.parentA.pen >= 0) reserved.add(breed.parentA.pen);
	if (breed && breed.parentB.pen >= 0) reserved.add(breed.parentB.pen);
	while (dinos.length > pens && stored.length < 24) {
		const extra = dinos.pop();
		if (extra) stored.push({
			...extra,
			pen: -1
		});
	}
	if (dinos.length > pens) dinos.length = pens;
	let penned = assignPens(dinos, pens, reserved).filter((dino) => dino.pen >= 0);
	for (const dino of assignPens(dinos, pens, reserved)) {
		if (dino.pen >= 0) continue;
		if (stored.length < 24) stored.push({
			...dino,
			pen: -1
		});
	}
	if (penned.length === 0 && stored.length === 0 && fuses.length === 0 && !breed) penned = [starterDino()];
	return {
		version: 6,
		coins: Math.max(0, Math.min(1e15, finite(data.coins, 0))),
		cash: Math.max(0, Math.min(1e12, Math.floor(finite(data.cash, 0) + finite(data.bux, 0)))),
		food: readFood(data),
		pens,
		dinos: penned,
		stored,
		fuses,
		breed,
		sealed: readSealed(data.sealed),
		goalDay: typeof data.goalDay === "string" ? data.goalDay : localDay(),
		goalProg: readGoals(data.goalProg),
		lastTick: finite(data.lastTick, Date.now()),
		seenIntro: data.version >= 4 ? Boolean(data.seenIntro) : false,
		muted: Boolean(data.muted),
		unlocked: idList(data.unlocked, isSpeciesId),
		cleared: idList(data.cleared, isBattleId),
		pending: idList(data.pending, isSpeciesId),
		cooldowns: readCooldowns(data.cooldowns),
		lastClaim: Math.max(0, finite(data.lastClaim, 0)),
		dailyIndex: Math.max(0, Math.min(6, Math.floor(finite(data.dailyIndex, 0)))),
		wheelAt: Math.max(0, finite(data.wheelAt, 0))
	};
}
function readSave() {
	if (typeof localStorage === "undefined") return null;
	try {
		const raw = localStorage.getItem(SAVE_KEY);
		if (!raw) return null;
		return sanitize(JSON.parse(raw));
	} catch {
		return null;
	}
}
function writeSave(state) {
	if (typeof localStorage === "undefined") return;
	const payload = {
		version: 6,
		coins: state.coins,
		cash: state.cash,
		food: state.food,
		pens: state.pens,
		dinos: state.dinos,
		stored: state.stored,
		fuses: state.fuses,
		breed: state.breed,
		sealed: state.sealed,
		goalDay: state.goalDay,
		goalProg: state.goalProg,
		lastTick: state.lastTick || Date.now(),
		seenIntro: state.seenIntro,
		muted: state.muted,
		unlocked: state.unlocked,
		cleared: state.cleared,
		pending: state.pending,
		cooldowns: state.cooldowns,
		lastClaim: state.lastClaim,
		dailyIndex: state.dailyIndex,
		wheelAt: state.wheelAt
	};
	try {
		localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
	} catch {}
}
function awayPay(dinos, elapsed, extraRaw = 0) {
	const raw = totalCps(dinos) * elapsed * OFFLINE_RATE + extraRaw;
	return {
		gain: Math.min(AFK_COIN_CAP, Math.max(0, raw)),
		capped: raw > AFK_COIN_CAP + .01
	};
}
function findFusePartner(dino, all) {
	const gate = fuseGate(dino.fuseRank, dino.level);
	if (!gate) return null;
	return all.find((entry) => entry.id !== dino.id && entry.speciesId === dino.speciesId && entry.fuseRank === dino.fuseRank && entry.level === gate.fromLevel) ?? null;
}
function fuseAway(jobs, last, now) {
	let raw = 0;
	for (const job of jobs) {
		if (job.readyAt > now) continue;
		const from = Math.max(job.readyAt, last);
		const sec = Math.min(OFFLINE_CAP_SEC, Math.max(0, (now - from) / 1e3));
		raw += cpsFor(SPECIES[job.speciesId], job.toLevel) * sec * OFFLINE_RATE;
	}
	return raw;
}
function materialize(jobs, dinos, stored, pens, busy) {
	let nextDinos = dinos;
	let nextStored = stored;
	let hatched = null;
	const kept = [];
	const done = [];
	for (const job of jobs) {
		const occupant = nextDinos.find((dino) => dino.pen === job.pen);
		if (occupant) {
			const others = nextDinos.filter((dino) => dino.id !== occupant.id);
			const free = openPen(others, pens, busy);
			if (free != null) nextDinos = nextDinos.map((dino) => dino.id === occupant.id ? {
				...dino,
				pen: free
			} : dino);
			else if (nextStored.length < 24) {
				nextDinos = others;
				nextStored = [...nextStored, {
					...occupant,
					pen: -1
				}];
			} else {
				kept.push(job);
				continue;
			}
		}
		const spot = openSpot(nextDinos);
		const dino = {
			id: crypto.randomUUID(),
			speciesId: job.speciesId,
			name: job.name,
			level: job.toLevel,
			xp: 0,
			x: spot.x,
			y: spot.y,
			pen: job.pen,
			fuseRank: job.toRank
		};
		nextDinos = [...nextDinos, dino];
		hatched = dino.id;
		done.push(job);
	}
	const toast = done.length ? {
		id: nextSeq(),
		title: done.length > 1 ? `${done.length} fusions finished` : `${done[done.length - 1].name} fused`,
		detail: done.length > 1 ? "The pens settled. Those animals are minting again." : `Level ${done[0].toLevel} ${SPECIES[done[0].speciesId].common}. ${rankWord(done[0].toRank)}.`
	} : null;
	return {
		dinos: nextDinos,
		stored: nextStored,
		hatched,
		toast,
		kept,
		done
	};
}
function settleFuses(fuses, dinos, stored, pens, now) {
	const ready = fuses.filter((job) => job.readyAt <= now);
	const waiting = fuses.filter((job) => job.readyAt > now);
	if (ready.length === 0) return {
		fuses,
		dinos,
		stored,
		hatched: null,
		toast: null
	};
	const result = materialize(ready, dinos, stored, pens, waiting);
	return {
		fuses: [...waiting, ...result.kept],
		dinos: result.dinos,
		stored: result.stored,
		hatched: result.hatched,
		toast: result.toast
	};
}
function putBack(dino, dinos, stored, pens, fuses) {
	if (dino.pen >= 0 && dino.pen < pens && !dinos.some((entry) => entry.pen === dino.pen) && !fuses.some((job) => job.pen === dino.pen)) return {
		dinos: [...dinos, dino],
		stored
	};
	const pen = openPen(dinos, pens, fuses, null);
	if (pen != null) return {
		dinos: [...dinos, {
			...dino,
			pen
		}],
		stored
	};
	return {
		dinos,
		stored: [...stored, {
			...dino,
			pen: -1
		}]
	};
}
function settleBreed(breed, dinos, stored, pens, fuses, pending, now) {
	if (!breed || breed.readyAt > now) return {
		breed,
		dinos,
		stored,
		pending,
		hatched: null,
		toast: null,
		unlock: null
	};
	const first = putBack(breed.parentA, dinos, stored, pens, fuses);
	const second = putBack(breed.parentB, first.dinos, first.stored, pens, fuses);
	const placed = grantAnimal(breed.mutantId, second.dinos, second.stored, pending, pens, fuses, null);
	const species = SPECIES[breed.mutantId];
	return {
		breed: null,
		dinos: placed.dinos,
		stored: placed.stored,
		pending: placed.pending,
		hatched: placed.justHatchedId,
		unlock: breed.mutantId,
		toast: {
			id: nextSeq(),
			title: species.common,
			detail: placed.where === "pen" ? "The barn finished. The mutant took a pen." : placed.where === "storage" ? "The barn finished. The mutant went to storage." : "The barn finished. The mutant is waiting at the gate."
		}
	};
}
function grantAnimal(speciesId, dinos, stored, pending, pens, fuses, breed = null) {
	const pen = openPen(dinos, pens, fuses, breed);
	if (pen != null) {
		const dino = makeDino(speciesId, dinos, stored, pen);
		return {
			dinos: [...dinos, dino],
			stored,
			pending,
			justHatchedId: dino.id,
			where: "pen"
		};
	}
	if (stored.length < 24) {
		const dino = makeDino(speciesId, dinos, stored, -1);
		return {
			dinos,
			stored: [...stored, dino],
			pending,
			justHatchedId: null,
			where: "storage"
		};
	}
	return {
		dinos,
		stored,
		pending: [...pending, speciesId],
		justHatchedId: null,
		where: "gate"
	};
}
var useGame = create((set, get) => ({
	...freshData(),
	lastTick: 0,
	hydrated: false,
	offlineCoins: 0,
	offlineCapped: false,
	toast: null,
	floaters: [],
	justHatchedId: null,
	dailyOpen: false,
	jumping: false,
	jumpEarned: 0,
	hydrate: () => {
		if (get().hydrated) return;
		const loaded = readSave();
		const now = Date.now();
		if (!loaded) {
			set({
				hydrated: true,
				lastTick: now
			});
			return;
		}
		const last = Math.min(loaded.lastTick, now);
		const elapsed = Math.min(OFFLINE_CAP_SEC, Math.max(0, (now - last) / 1e3));
		const settled = settleFuses(loaded.fuses, loaded.dinos, loaded.stored, loaded.pens, now);
		const bred = settleBreed(loaded.breed, settled.dinos, settled.stored, loaded.pens, settled.fuses, loaded.pending, now);
		const away = awayPay(loaded.dinos, elapsed, fuseAway(loaded.fuses, last, now));
		const view = dailyView(loaded.lastClaim, loaded.dailyIndex, now);
		set({
			coins: loaded.coins + away.gain,
			cash: loaded.cash,
			food: loaded.food,
			pens: loaded.pens,
			dinos: bred.dinos,
			stored: bred.stored,
			fuses: settled.fuses,
			breed: bred.breed,
			sealed: loaded.sealed,
			goalDay: loaded.goalDay,
			goalProg: loaded.goalDay === localDay() ? loaded.goalProg : {},
			seenIntro: loaded.seenIntro,
			muted: loaded.muted,
			unlocked: bred.unlock && !loaded.unlocked.includes(bred.unlock) ? [...loaded.unlocked, bred.unlock] : loaded.unlocked,
			cleared: loaded.cleared,
			pending: bred.pending,
			cooldowns: loaded.cooldowns,
			lastClaim: loaded.lastClaim,
			dailyIndex: loaded.dailyIndex,
			wheelAt: loaded.wheelAt,
			lastTick: now,
			hydrated: true,
			offlineCoins: elapsed >= 30 && away.gain >= 1 ? away.gain : 0,
			offlineCapped: elapsed >= 30 && away.gain >= 1 && away.capped,
			toast: bred.toast ?? settled.toast,
			floaters: [],
			justHatchedId: bred.hatched ?? settled.hatched,
			dailyOpen: loaded.seenIntro && view.canClaim,
			jumping: false,
			jumpEarned: 0
		});
	},
	tick: (dt) => {
		const state = get();
		if (!state.hydrated || dt <= 0) return;
		const now = Date.now();
		const gain = totalCps(state.dinos) * dt;
		const settled = settleFuses(state.fuses, state.dinos, state.stored, state.pens, now);
		const bred = settleBreed(state.breed, settled.dinos, settled.stored, state.pens, settled.fuses, state.pending, now);
		const day = localDay();
		set({
			coins: state.coins + gain,
			lastTick: now,
			dinos: bred.dinos,
			stored: bred.stored,
			fuses: settled.fuses,
			breed: bred.breed,
			pending: bred.pending,
			unlocked: bred.unlock && !state.unlocked.includes(bred.unlock) ? [...state.unlocked, bred.unlock] : state.unlocked,
			goalDay: day,
			goalProg: state.goalDay === day ? state.goalProg : {},
			toast: bred.toast ?? settled.toast ?? state.toast,
			justHatchedId: bred.hatched ?? settled.hatched ?? state.justHatchedId
		});
	},
	catchUp: () => {
		const state = get();
		if (!state.hydrated) return;
		const now = Date.now();
		const last = state.lastTick || now;
		const elapsed = Math.min(OFFLINE_CAP_SEC, Math.max(0, (now - last) / 1e3));
		const settled = settleFuses(state.fuses, state.dinos, state.stored, state.pens, now);
		const bred = settleBreed(state.breed, settled.dinos, settled.stored, state.pens, settled.fuses, state.pending, now);
		if (elapsed < 1 && settled.hatched == null && bred.hatched == null) {
			set({
				lastTick: now,
				fuses: settled.fuses,
				breed: bred.breed,
				dinos: bred.dinos,
				stored: bred.stored,
				pending: bred.pending,
				unlocked: bred.unlock && !state.unlocked.includes(bred.unlock) ? [...state.unlocked, bred.unlock] : state.unlocked
			});
			return;
		}
		const away = awayPay(state.dinos, elapsed, fuseAway(state.fuses, last, now));
		set({
			coins: state.coins + (elapsed >= 1 ? away.gain : 0),
			lastTick: now,
			dinos: bred.dinos,
			stored: bred.stored,
			fuses: settled.fuses,
			breed: bred.breed,
			pending: bred.pending,
			unlocked: bred.unlock && !state.unlocked.includes(bred.unlock) ? [...state.unlocked, bred.unlock] : state.unlocked,
			toast: bred.toast ?? settled.toast ?? state.toast,
			justHatchedId: bred.hatched ?? settled.hatched ?? state.justHatchedId,
			offlineCoins: elapsed >= 30 && away.gain >= 1 ? state.offlineCoins + away.gain : state.offlineCoins,
			offlineCapped: elapsed >= 30 && away.gain >= 1 ? state.offlineCapped || away.capped : state.offlineCapped
		});
	},
	save: () => writeSave(get()),
	dismissIntro: () => set({
		seenIntro: true,
		dailyOpen: true
	}),
	dismissOffline: () => set({
		offlineCoins: 0,
		offlineCapped: false
	}),
	clearToast: () => set({ toast: null }),
	clearJustHatched: () => set({ justHatchedId: null }),
	pruneFloaters: () => {
		const now = Date.now();
		set({ floaters: get().floaters.filter((floater) => now - floater.at < 900) });
	},
	toggleMute: () => set({ muted: !get().muted }),
	openDaily: () => set({ dailyOpen: true }),
	closeDaily: () => set({ dailyOpen: false }),
	claimDaily: () => {
		const state = get();
		const now = Date.now();
		const view = dailyView(state.lastClaim, state.dailyIndex, now);
		if (!view.canClaim) return false;
		const reward = DAILY[view.index];
		let dinos = state.dinos;
		let stored = state.stored;
		let pending = state.pending;
		let unlocked = state.unlocked;
		let justHatchedId = state.justHatchedId;
		let coins = state.coins;
		let cash = state.cash;
		let food = state.food;
		let detail = reward.label;
		if (reward.kind === "food") food = Math.min(FOOD_CAP, food + reward.amount);
		if (reward.kind === "cash") cash += reward.amount;
		if (reward.kind === "dino") {
			const placed = grantAnimal(reward.speciesId, dinos, stored, pending, state.pens, state.fuses);
			dinos = placed.dinos;
			stored = placed.stored;
			pending = placed.pending;
			justHatchedId = placed.justHatchedId ?? justHatchedId;
			if (!unlocked.includes(reward.speciesId)) unlocked = [...unlocked, reward.speciesId];
			detail = placed.where === "pen" ? "A mythic yutyrannus took a pen." : placed.where === "storage" ? "A mythic yutyrannus went to storage." : "A mythic yutyrannus is waiting at the gate.";
		}
		set({
			coins,
			cash,
			food,
			dinos,
			stored,
			pending,
			unlocked,
			justHatchedId,
			lastClaim: now,
			dailyIndex: (view.index + 1) % 7,
			toast: {
				id: nextSeq(),
				title: view.broken ? `Day 1 · ${reward.label}` : `Day ${reward.day} · ${reward.label}`,
				detail: view.broken ? `The streak reset. ${detail}` : detail
			}
		});
		return true;
	},
	exchange: (kind, count) => {
		const n = Math.max(1, Math.min(999, Math.floor(count)));
		const state = get();
		if (kind === "coinsToCash") {
			const cost = 100 * n;
			if (state.coins < cost) return false;
			set({
				coins: state.coins - cost,
				cash: state.cash + n
			});
			return true;
		}
		if (kind === "cashToCoins") {
			if (state.cash < n) return false;
			set({
				cash: state.cash - n,
				coins: state.coins + 70 * n
			});
			return true;
		}
		if (kind === "cashToFood") {
			if (state.cash < n) return false;
			set({
				cash: state.cash - n,
				food: Math.min(FOOD_CAP, state.food + 50 * n)
			});
			return true;
		}
		const cost = 80 * n;
		if (state.food < cost) return false;
		set({
			food: state.food - cost,
			cash: state.cash + n
		});
		return true;
	},
	openDinoPack: (packId) => {
		if (!isPackId(packId)) return null;
		const pack = DINO_PACKS[packId];
		const state = get();
		if (state.sealed || state.cash < pack.cost) return null;
		const speciesId = rollPack(pack);
		const goals = progressGoal({
			...state,
			cash: state.cash - pack.cost
		}, "chance", 1);
		set({
			cash: goals.cash,
			coins: goals.coins,
			food: goals.food,
			goalDay: goals.goalDay,
			goalProg: goals.goalProg,
			sealed: {
				packId,
				speciesId
			},
			toast: goals.goalToast ?? state.toast
		});
		return { speciesId };
	},
	revealPack: () => {
		const state = get();
		if (!state.sealed) return null;
		const speciesId = state.sealed.speciesId;
		const placed = grantAnimal(speciesId, state.dinos, state.stored, state.pending, state.pens, state.fuses, state.breed);
		const species = SPECIES[speciesId];
		const unlocked = species.limited && !state.unlocked.includes(speciesId) ? [...state.unlocked, speciesId] : state.unlocked;
		const whereWord = placed.where === "pen" ? "It took a pen." : placed.where === "storage" ? "Pens were full, so it went to storage." : "No room. It is waiting at the gate.";
		const goals = progressGoal({
			goalDay: state.goalDay,
			goalProg: state.goalProg,
			cash: state.cash,
			coins: state.coins,
			food: state.food
		}, "hatch", 1);
		set({
			cash: goals.cash,
			coins: goals.coins,
			food: goals.food,
			goalDay: goals.goalDay,
			goalProg: goals.goalProg,
			sealed: null,
			dinos: placed.dinos,
			stored: placed.stored,
			pending: placed.pending,
			unlocked,
			justHatchedId: placed.justHatchedId ?? state.justHatchedId,
			toast: goals.goalToast ?? {
				id: nextSeq(),
				title: species.common,
				detail: whereWord
			}
		});
		return {
			speciesId,
			where: placed.where
		};
	},
	spinWheel: () => {
		const state = get();
		const now = Date.now();
		if (state.wheelAt > 0 && now - state.wheelAt < 864e5) return null;
		const spun = rollWheel();
		const prize = spun.prize;
		const goals = progressGoal({
			goalDay: state.goalDay,
			goalProg: state.goalProg,
			coins: state.coins + (prize.kind === "coins" ? prize.amount : 0),
			food: Math.min(FOOD_CAP, state.food + (prize.kind === "food" ? prize.amount : 0)),
			cash: state.cash + (prize.kind === "cash" ? prize.amount : 0)
		}, "chance", 1);
		set({
			wheelAt: now,
			coins: goals.coins,
			food: goals.food,
			cash: goals.cash,
			goalDay: goals.goalDay,
			goalProg: goals.goalProg,
			toast: goals.goalToast ?? {
				id: nextSeq(),
				title: prize.label,
				detail: "The wheel stops once a day."
			}
		});
		return spun;
	},
	startJump: () => {
		const state = get();
		if (state.jumping || state.cash < 5) return false;
		set({
			cash: state.cash - 5,
			jumping: true,
			jumpEarned: 0
		});
		return true;
	},
	bankJumpCash: (amount) => {
		const state = get();
		if (!state.jumping) return 0;
		const room = 12 - state.jumpEarned;
		const gain = Math.max(0, Math.min(room, Math.floor(amount)));
		if (gain <= 0) return 0;
		set({
			cash: state.cash + gain,
			jumpEarned: state.jumpEarned + gain
		});
		return gain;
	},
	noteJump: () => {
		const state = get();
		const goals = progressGoal(state, "jump", 1);
		set({
			cash: goals.cash,
			coins: goals.coins,
			food: goals.food,
			goalDay: goals.goalDay,
			goalProg: goals.goalProg,
			toast: goals.goalToast ?? state.toast
		});
	},
	endJump: () => set({ jumping: false }),
	buyPack: (packId) => {
		if (!isFoodPackId(packId)) return false;
		const pack = FOOD_PACKS[packId];
		const state = get();
		if (state.coins < pack.cost) return false;
		const goals = progressGoal({
			...state,
			coins: state.coins - pack.cost,
			food: Math.min(FOOD_CAP, state.food + pack.amount)
		}, "food", 1);
		set({
			coins: goals.coins,
			cash: goals.cash,
			food: goals.food,
			goalDay: goals.goalDay,
			goalProg: goals.goalProg,
			toast: goals.goalToast ?? state.toast
		});
		return true;
	},
	buyPen: () => {
		const state = get();
		if (state.pens >= 16 || state.coins < 50) return false;
		set({
			coins: state.coins - 50,
			pens: state.pens + 1
		});
		return true;
	},
	feed: (dinoId, sections = 1) => {
		const state = get();
		const dino = state.dinos.find((entry) => entry.id === dinoId);
		if (!dino) return {
			ok: false,
			reason: "missing"
		};
		const cap = levelCap(dino.fuseRank);
		if (dino.level >= cap) return {
			ok: false,
			reason: "max"
		};
		const portion = foodPerSection(dino.level);
		const room = 4 - dino.xp;
		const affordable = Math.floor(state.food / portion);
		const count = Math.max(0, Math.min(Math.floor(sections), room, affordable));
		if (count <= 0) return {
			ok: false,
			reason: affordable <= 0 ? "empty" : "max"
		};
		const species = SPECIES[dino.speciesId];
		let level = dino.level;
		let xp = dino.xp + count;
		let cashGain = 0;
		let coinBonus = 0;
		let leveled = false;
		if (xp >= 4 && level < cap) {
			level += 1;
			xp = 0;
			leveled = true;
			cashGain = cashForLevel(species, level);
			coinBonus = Math.round(cpsFor(species, level) * 5);
		}
		const floater = {
			id: nextSeq(),
			dinoId,
			text: leveled ? `+${cashGain} cash` : `+${count}`,
			tone: leveled ? "cash" : "xp",
			at: Date.now()
		};
		const goals = progressGoal({
			goalDay: state.goalDay,
			goalProg: state.goalProg,
			food: state.food - count * portion,
			coins: state.coins + coinBonus,
			cash: state.cash + cashGain
		}, "feed", count);
		const leveledGoals = leveled ? progressGoal(goals, "level", 1) : goals;
		set({
			food: leveledGoals.food,
			coins: leveledGoals.coins,
			cash: leveledGoals.cash,
			goalDay: leveledGoals.goalDay,
			goalProg: leveledGoals.goalProg,
			dinos: state.dinos.map((entry) => entry.id === dinoId ? {
				...entry,
				level,
				xp
			} : entry),
			toast: leveled ? {
				id: nextSeq(),
				title: `${dino.name} reached level ${level}`,
				detail: `+${cashGain} cash · ${formatRate(cpsFor(species, level))}/s now · +${formatCoins(coinBonus)} coins`
			} : leveledGoals.goalToast ?? state.toast,
			floaters: [...state.floaters.filter((entry) => entry.dinoId !== dinoId), floater].slice(-12)
		});
		return {
			ok: true,
			leveled,
			cashGain,
			coinBonus,
			level
		};
	},
	hatch: (speciesId) => {
		const state = get();
		const species = SPECIES[speciesId];
		if ((species.limited || species.mutant) && !state.unlocked.includes(speciesId)) return false;
		const coinCost = species.mutant ? species.coinCost ?? 0 : 0;
		if (state.cash < species.hatchCost || state.coins < coinCost) return false;
		if (!species.mutant && openPen(state.dinos, state.pens, state.fuses, state.breed) == null) return false;
		const placed = grantAnimal(speciesId, state.dinos, state.stored, state.pending, state.pens, state.fuses, state.breed);
		if (placed.where === "gate" && !species.mutant) return false;
		const goals = progressGoal({
			goalDay: state.goalDay,
			goalProg: state.goalProg,
			cash: state.cash - species.hatchCost,
			coins: state.coins - coinCost,
			food: state.food
		}, "hatch", 1);
		set({
			cash: goals.cash,
			coins: goals.coins,
			food: goals.food,
			goalDay: goals.goalDay,
			goalProg: goals.goalProg,
			dinos: placed.dinos,
			stored: placed.stored,
			pending: placed.pending,
			justHatchedId: placed.justHatchedId ?? state.justHatchedId,
			toast: goals.goalToast ?? state.toast
		});
		return placed.where !== "gate" || Boolean(species.mutant);
	},
	rename: (dinoId, raw) => {
		const name = raw.replace(/\s+/g, " ").trim().slice(0, 16);
		if (!name) return;
		const renameList = (list) => list.map((dino) => dino.id === dinoId ? {
			...dino,
			name
		} : dino);
		set({
			dinos: renameList(get().dinos),
			stored: renameList(get().stored)
		});
	},
	moveDino: (dinoId, x, y) => {
		set({ dinos: get().dinos.map((dino) => dino.id === dinoId ? {
			...dino,
			x: clampPct(x),
			y: clampPct(y)
		} : dino) });
	},
	storeDino: (dinoId) => {
		const state = get();
		const dino = state.dinos.find((entry) => entry.id === dinoId);
		if (!dino || state.stored.length >= 24) return false;
		set({
			dinos: state.dinos.filter((entry) => entry.id !== dinoId),
			stored: [...state.stored, {
				...dino,
				pen: -1
			}]
		});
		return true;
	},
	restoreDino: (dinoId) => {
		const state = get();
		const dino = state.stored.find((entry) => entry.id === dinoId);
		const pen = openPen(state.dinos, state.pens, state.fuses, state.breed);
		if (!dino || pen == null) return false;
		set({
			stored: state.stored.filter((entry) => entry.id !== dinoId),
			dinos: [...state.dinos, {
				...dino,
				pen
			}],
			justHatchedId: dino.id
		});
		return true;
	},
	releaseDino: (dinoId) => {
		const state = get();
		const dino = state.dinos.find((entry) => entry.id === dinoId) ?? state.stored.find((entry) => entry.id === dinoId);
		if (!dino) return false;
		if (state.dinos.length + state.stored.length + state.fuses.length <= 1) return false;
		const refund = releaseCash(SPECIES[dino.speciesId], dino.level, dino.fuseRank);
		set({
			dinos: state.dinos.filter((entry) => entry.id !== dinoId),
			stored: state.stored.filter((entry) => entry.id !== dinoId),
			cash: state.cash + refund,
			toast: {
				id: nextSeq(),
				title: `${dino.name} was sold`,
				detail: `+${refund} cash. A sale never pays more than the shop price.`
			}
		});
		return true;
	},
	fuseDino: (dinoId) => {
		const state = get();
		const all = [...state.dinos, ...state.stored];
		const dino = all.find((entry) => entry.id === dinoId);
		if (!dino) return false;
		const gate = fuseGate(dino.fuseRank, dino.level);
		if (!gate || state.cash < gate.cost) return false;
		const other = findFusePartner(dino, all);
		if (!other) return false;
		const remaining = state.dinos.filter((entry) => entry.id !== dino.id && entry.id !== other.id);
		const used = /* @__PURE__ */ new Set([...remaining.map((entry) => entry.pen), ...state.fuses.map((job) => job.pen)]);
		let pen = -1;
		if (dino.pen >= 0 && !used.has(dino.pen)) pen = dino.pen;
		else if (other.pen >= 0 && !used.has(other.pen)) pen = other.pen;
		else for (let index = 0; index < state.pens; index += 1) if (!used.has(index)) {
			pen = index;
			break;
		}
		if (pen < 0) return false;
		const job = {
			id: crypto.randomUUID(),
			speciesId: dino.speciesId,
			name: dino.name,
			pen,
			readyAt: Date.now() + gate.seconds * 1e3,
			toLevel: gate.toLevel,
			toRank: gate.toRank,
			skip: gate.skip
		};
		const goals = progressGoal({
			...state,
			cash: state.cash - gate.cost
		}, "fuse", 1);
		set({
			cash: goals.cash,
			coins: goals.coins,
			food: goals.food,
			goalDay: goals.goalDay,
			goalProg: goals.goalProg,
			dinos: remaining,
			stored: state.stored.filter((entry) => entry.id !== dino.id && entry.id !== other.id),
			fuses: [...state.fuses, job],
			toast: goals.goalToast ?? {
				id: nextSeq(),
				title: `${dino.name} is fusing`,
				detail: `Two level ${dino.level}s. ${gate.cost} cash. Ready in ${formatWait(gate.seconds * 1e3)}.`
			}
		});
		return true;
	},
	markBattle: (battleId) => {
		if (!isBattleId(battleId)) return;
		const state = get();
		const ready = Date.now() + BATTLE_COOLDOWN_SEC[battleId] * 1e3;
		const goals = progressGoal(state, "fight", 1);
		set({
			cooldowns: {
				...state.cooldowns,
				[battleId]: ready
			},
			cash: goals.cash,
			coins: goals.coins,
			food: goals.food,
			goalDay: goals.goalDay,
			goalProg: goals.goalProg,
			toast: goals.goalToast ?? state.toast
		});
	},
	finishBattle: (battleId) => {
		const battle = BATTLES[battleId];
		const state = get();
		if (state.dinos.reduce((max, dino) => Math.max(max, dino.level), 0) < battle.minLevel) return null;
		const first = !state.cleared.includes(battleId);
		const payout = battle.cash + (first ? Math.round(battle.cash * .5) : 0);
		let unlockedList = state.unlocked;
		let pending = state.pending;
		let dinos = state.dinos;
		let stored = state.stored;
		let justHatchedId = state.justHatchedId;
		let unlocked = null;
		let queued = false;
		let parked = false;
		if (battle.unlock && !unlockedList.includes(battle.unlock)) {
			unlockedList = [...unlockedList, battle.unlock];
			unlocked = battle.unlock;
			if (![...dinos, ...stored].some((dino) => dino.speciesId === battle.unlock)) {
				const pen = openPen(dinos, state.pens, state.fuses, state.breed);
				if (pen != null) {
					const dino = makeDino(battle.unlock, dinos, stored, pen);
					dinos = [...dinos, dino];
					justHatchedId = dino.id;
				} else if (stored.length < 24) {
					const dino = makeDino(battle.unlock, dinos, stored, -1);
					stored = [...stored, dino];
					parked = true;
				} else {
					pending = [...pending, battle.unlock];
					queued = true;
				}
			}
		}
		const goals = progressGoal({
			goalDay: state.goalDay,
			goalProg: state.goalProg,
			cash: state.cash + payout,
			coins: state.coins,
			food: state.food
		}, "win", 1);
		set({
			cash: goals.cash,
			coins: goals.coins,
			food: goals.food,
			goalDay: goals.goalDay,
			goalProg: goals.goalProg,
			cleared: first ? [...state.cleared, battleId] : state.cleared,
			unlocked: unlockedList,
			pending,
			dinos,
			stored,
			justHatchedId,
			toast: goals.goalToast ?? state.toast
		});
		return {
			cash: payout,
			unlocked,
			queued,
			stored: parked
		};
	},
	releasePending: () => {
		const state = get();
		const speciesId = state.pending[0];
		const pen = openPen(state.dinos, state.pens, state.fuses, state.breed);
		if (!speciesId || pen == null) return false;
		const dino = makeDino(speciesId, state.dinos, state.stored, pen);
		set({
			pending: state.pending.slice(1),
			dinos: [...state.dinos, dino],
			justHatchedId: dino.id
		});
		return true;
	},
	skipFuse: (fuseId) => {
		const state = get();
		const job = state.fuses.find((entry) => entry.id === fuseId);
		if (!job || state.cash < job.skip) return false;
		const settled = settleFuses(state.fuses.map((entry) => entry.id === fuseId ? {
			...entry,
			readyAt: Date.now() - 1
		} : entry), state.dinos, state.stored, state.pens, Date.now());
		set({
			cash: state.cash - job.skip,
			fuses: settled.fuses,
			dinos: settled.dinos,
			stored: settled.stored,
			toast: settled.toast ?? {
				id: nextSeq(),
				title: "Fusion finished",
				detail: "Cash cut the wait."
			},
			justHatchedId: settled.hatched ?? state.justHatchedId
		});
		return true;
	},
	startBreed: (aId, bId) => {
		const state = get();
		if (state.breed || aId === bId) return false;
		const all = [...state.dinos, ...state.stored];
		const parentA = all.find((dino) => dino.id === aId);
		const parentB = all.find((dino) => dino.id === bId);
		if (!parentA || !parentB) return false;
		if (SPECIES[parentA.speciesId].mutant || SPECIES[parentB.speciesId].mutant) return false;
		const species = findBreed(parentA.speciesId, parentB.speciesId);
		if (!species?.mutant) return false;
		const dinos = state.dinos.filter((dino) => dino.id !== aId && dino.id !== bId);
		const stored = state.stored.filter((dino) => dino.id !== aId && dino.id !== bId);
		const held = [parentA.pen, parentB.pen].filter((pen) => pen >= 0);
		const babyPen = openPen(dinos, state.pens, state.fuses, {
			id: "hold",
			mutantId: species.id,
			name: "",
			readyAt: 1,
			skip: 1,
			parentA,
			parentB
		});
		const returningStored = held.length === 0 ? 0 : [parentA, parentB].filter((dino) => dino.pen < 0).length;
		if (babyPen == null && stored.length + returningStored >= 24) return false;
		const job = {
			id: crypto.randomUUID(),
			mutantId: species.id,
			name: species.names[0],
			readyAt: Date.now() + (species.breedSeconds ?? 1200) * 1e3,
			skip: species.breedSkip ?? 20,
			parentA,
			parentB
		};
		const goals = progressGoal(state, "breed", 1);
		set({
			dinos,
			stored,
			breed: job,
			cash: goals.cash,
			coins: goals.coins,
			food: goals.food,
			goalDay: goals.goalDay,
			goalProg: goals.goalProg,
			toast: goals.goalToast ?? {
				id: nextSeq(),
				title: `${species.common} is breeding`,
				detail: `${parentA.name} and ${parentB.name} are in the barn.`
			}
		});
		return true;
	},
	skipBreed: () => {
		const state = get();
		const job = state.breed;
		if (!job || state.cash < job.skip) return false;
		const settled = settleBreed({
			...job,
			readyAt: Date.now() - 1
		}, state.dinos, state.stored, state.pens, state.fuses, state.pending, Date.now());
		set({
			cash: state.cash - job.skip,
			breed: settled.breed,
			dinos: settled.dinos,
			stored: settled.stored,
			pending: settled.pending,
			unlocked: settled.unlock && !state.unlocked.includes(settled.unlock) ? [...state.unlocked, settled.unlock] : state.unlocked,
			toast: settled.toast,
			justHatchedId: settled.hatched ?? state.justHatchedId
		});
		return true;
	},
	reset: () => {
		const muted = get().muted;
		set({
			...freshData(),
			seenIntro: true,
			muted,
			hydrated: true,
			lastTick: Date.now(),
			offlineCoins: 0,
			offlineCapped: false,
			toast: null,
			floaters: [],
			justHatchedId: null,
			dailyOpen: true,
			jumping: false,
			jumpEarned: 0
		});
		writeSave(get());
	}
}));
function FuseOffer({ dino }) {
	const gate = fuseGate(dino.fuseRank, dino.level);
	const partner = useGame((s) => gate ? findFusePartner(dino, [...s.dinos, ...s.stored]) : null);
	const cash = useGame((s) => s.cash);
	const fuseDino = useGame((s) => s.fuseDino);
	const save = useGame((s) => s.save);
	if (!gate) return null;
	const species = SPECIES[dino.speciesId];
	const short = Math.max(0, gate.cost - cash);
	const wait = formatWait(gate.seconds * 1e3);
	if (!partner) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "col-span-2 text-center text-xs text-pretty text-muted",
		children: [
			"Need another level ",
			gate.fromLevel,
			" ",
			species.common,
			". Fuse takes ",
			wait,
			" and ",
			gate.cost,
			" cash."
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		className: "press col-span-2 min-h-14 rounded-full bg-fern px-3 py-2 text-sm font-extrabold text-fern-ink",
		onClick: () => {
			unlockAudio();
			if (!fuseDino(dino.id)) {
				sfxDeny();
				return;
			}
			sfxHatch();
			save();
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "block",
			children: [
				"Fuse with ",
				partner.name,
				short > 0 ? ` · need ${short} cash` : ""
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "block text-xs font-bold opacity-80",
			children: [
				gate.cost,
				" cash · ",
				wait,
				" · becomes Lv ",
				gate.toLevel
			]
		})]
	});
}
var TONE = {
	Starter: "text-[#c8bfb0]",
	Novice: "text-[#b7d39a]",
	Common: "text-[#d7c4a2]",
	Uncommon: "text-[#7ec8c4]",
	Rare: "text-[#7eb6e6]",
	Elite: "text-[#c49be0]",
	Epic: "text-[#e07a5a]",
	Ancient: "text-[#d4a15a]",
	Relic: "text-[#e0c36a]",
	Apex: "text-[#f0d78c]",
	Legendary: "text-gold",
	Mythic: "text-[#f3b6c8]"
};
function RarityName({ id, className = "" }) {
	const name = RARITY_OF[id];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `font-extrabold ${TONE[name] ?? "text-muted"} ${className}`,
		children: name
	});
}
function DinoCard({ dino, index, onOpenPantry, dock = false }) {
	const food = useGame((s) => s.food);
	const floater = useGame((s) => s.floaters.find((entry) => entry.dinoId === dino.id) ?? null);
	const feed = useGame((s) => s.feed);
	const rename = useGame((s) => s.rename);
	const save = useGame((s) => s.save);
	const species = SPECIES[dino.speciesId];
	const trait = TRAITS[TRAIT_OF[dino.speciesId]];
	const cap = levelCap(dino.fuseRank);
	const gate = fuseGate(dino.fuseRank, dino.level);
	const grown = dino.level >= cap && !gate;
	const blocked = gate != null;
	const portion = foodPerSection(dino.level);
	const room = Math.max(0, 4 - dino.xp);
	const rate = cpsFor(species, dino.level);
	const nextRate = grown || blocked ? null : cpsFor(species, dino.level + 1);
	const nextCash = grown || blocked ? null : cashForLevel(species, dino.level + 1);
	const [editing, setEditing] = (0, import_react.useState)(false);
	const [draft, setDraft] = (0, import_react.useState)(dino.name);
	function onFeed(sections) {
		unlockAudio();
		const result = feed(dino.id, sections);
		if (!result.ok) {
			sfxDeny();
			return;
		}
		if (result.leveled) sfxLevel();
		else sfxFeed();
		save();
	}
	const fillCount = Math.min(room, Math.floor(food / portion));
	const feedButton = grown || blocked ? null : food >= portion ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			className: "press flex min-h-11 items-center gap-2 rounded-full border border-line bg-bg pr-3 pl-1",
			"aria-label": `Feed ${dino.name} ${portion} food, ${food} food left`,
			onClick: () => onFeed(1),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/icons/food.png",
				alt: "",
				className: "size-9 object-contain"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm font-extrabold tabular-nums",
				children: portion
			})]
		}), fillCount > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			className: "press min-h-11 rounded-full bg-gold px-3 text-sm font-extrabold text-gold-ink",
			onClick: () => onFeed(fillCount),
			children: ["Give ", fillCount * portion]
		}) : null]
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick: onOpenPantry,
		className: "press min-h-11 shrink-0 rounded-full bg-gold px-4 font-extrabold text-gold-ink",
		children: "Buy food"
	});
	if (dock) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rounded-card border border-line bg-surface/95 px-3 py-2 backdrop-blur",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "truncate font-display text-2xl leading-none font-semibold",
					children: [dino.name, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "ml-2 text-base text-gold",
						children: ["Lv ", dino.level]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						species.common,
						" · ",
						trait.name,
						" · ",
						formatRate(rate),
						"/s",
						blocked ? ` · fuse to pass ${dino.level}` : grown ? "" : ` · bite ${portion}`
					]
				})]
			}), feedButton]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenActions, { dino })]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "relative rounded-card border border-line bg-surface px-4 pt-3 pb-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "absolute top-3 right-4 rounded-full bg-bg px-3 py-1 text-sm font-extrabold text-gold tabular-nums",
				children: ["Lv ", dino.level]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto grid h-40 place-items-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "absolute bottom-2 h-3 w-28 rounded-full bg-bg",
						"aria-hidden": true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "sprite-pop relative",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: species.art,
							alt: "",
							width: 512,
							height: 512,
							draggable: false,
							className: "dino-bob h-36 w-36 object-contain",
							style: { animationDelay: `${index % 5 * .28}s` }
						})
					}, dino.level),
					floater ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `floater pointer-events-none absolute top-2 right-2 text-sm font-extrabold ${floater.tone === "cash" ? "text-fern" : "text-gold"}`,
						children: floater.text
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-1 flex items-end justify-between gap-3",
				children: editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					autoFocus: true,
					value: draft,
					maxLength: 16,
					"aria-label": `Rename ${dino.name}`,
					className: "w-full rounded-xl border border-line bg-bg px-3 py-2 font-display text-2xl font-semibold text-fg",
					onChange: (event) => setDraft(event.target.value),
					onBlur: () => {
						rename(dino.id, draft);
						setEditing(false);
						save();
					},
					onKeyDown: (event) => {
						if (event.key === "Enter") event.currentTarget.blur();
						if (event.key === "Escape") {
							setDraft(dino.name);
							setEditing(false);
						}
					}
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						setDraft(dino.name);
						setEditing(true);
					},
					className: "press text-left font-display text-3xl leading-none font-semibold",
					children: dino.name
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RarityName, { id: dino.speciesId }),
					" · ",
					species.common,
					" · ",
					trait.name,
					dino.fuseRank > 0 ? ` · ${dino.fuseRank >= 5 ? "perfected" : `fuse ${dino.fuseRank}`}` : ""
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-extrabold text-gold tabular-nums",
						children: [formatRate(rate), "/s"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted",
						children: " coins now"
					}),
					nextRate != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted",
						children: " · next "
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-extrabold tabular-nums",
						children: [formatRate(nextRate), "/s"]
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted",
						children: " · fully grown"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 flex gap-1",
				"aria-hidden": true,
				children: Array.from({ length: 4 }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `h-2 flex-1 rounded-full ${index < dino.xp || grown || blocked ? "bg-gold" : "bg-bg"}` }, index))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-muted tabular-nums",
				children: [grown ? "Fully grown · still minting coins" : blocked ? `Level ${dino.level} is the wall. Fuse two of this kind.` : `${dino.xp}/4 bites · ${portion} food each`, nextCash != null ? ` · level-up pays ${nextCash} cash` : ""]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3",
				children: feedButton
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenActions, { dino })
		]
	});
}
function PenActions({ dino }) {
	const storeDino = useGame((s) => s.storeDino);
	const releaseDino = useGame((s) => s.releaseDino);
	const save = useGame((s) => s.save);
	const storageFull = useGame((s) => s.stored.length >= 24);
	const lastOne = useGame((s) => s.dinos.length + s.stored.length + s.fuses.length <= 1);
	const refund = releaseCash(SPECIES[dino.speciesId], dino.level, dino.fuseRank);
	const [confirm, setConfirm] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-2 grid grid-cols-2 gap-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FuseOffer, { dino }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: storageFull,
				className: "press min-h-11 rounded-full border border-line bg-surface-2 text-sm font-extrabold disabled:text-muted",
				onClick: () => {
					unlockAudio();
					if (!storeDino(dino.id)) {
						sfxDeny();
						return;
					}
					save();
				},
				children: storageFull ? "Storage full" : "Store"
			}),
			confirm ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "press min-h-11 rounded-full bg-threat text-sm font-extrabold text-white",
				onClick: () => {
					unlockAudio();
					if (!releaseDino(dino.id)) {
						sfxDeny();
						return;
					}
					save();
				},
				children: [
					"Sell · +",
					refund,
					" cash"
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: lastOne,
				className: "press min-h-11 rounded-full border border-line text-sm font-extrabold disabled:text-muted",
				onClick: () => setConfirm(true),
				children: lastOne ? "Last dinosaur" : "Sell"
			})
		]
	});
}
function DinoRoster({ onOpen }) {
	const dinos = useGame((s) => s.dinos);
	const stored = useGame((s) => s.stored);
	const pens = useGame((s) => s.pens);
	const unlocked = useGame((s) => s.unlocked);
	const restoreDino = useGame((s) => s.restoreDino);
	const releaseDino = useGame((s) => s.releaseDino);
	const save = useGame((s) => s.save);
	const fuses = useGame((s) => s.fuses);
	const pennedFull = dinos.length + fuses.length >= pens;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "h-full overflow-y-auto px-4 pb-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl leading-none font-semibold text-balance",
				children: "Dinosaurs"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-pretty text-muted",
				children: "Tap one in a pen and the park moves there. Stored animals keep their level and earn nothing until you put them back."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 flex flex-col gap-3",
				children: dinos.map((dino) => {
					const species = SPECIES[dino.speciesId];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "rounded-card border border-line bg-surface p-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onOpen(dino.id),
							className: "press flex w-full items-center gap-3 text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: species.art,
								alt: "",
								className: "h-20 w-20 shrink-0 object-contain"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "block truncate font-display text-2xl leading-none font-semibold",
										children: [dino.name, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "ml-2 text-base text-gold",
											children: ["Lv ", dino.level]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "mt-1 block text-sm text-muted",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RarityName, { id: dino.speciesId }),
											" · ",
											species.common,
											" · ",
											TRAITS[TRAIT_OF[dino.speciesId]].name,
											" · ",
											formatRate(cpsFor(species, dino.level)),
											"/s",
											fuseGate(dino.fuseRank, dino.level) ? " · ready to fuse" : dino.fuseRank > 0 ? ` · fuse ${dino.fuseRank}` : ""
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mt-1 block text-sm font-extrabold text-gold",
										children: "Open enclosure"
									})
								]
							})]
						})
					}, dino.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-8 font-display text-2xl leading-none font-semibold",
				children: "Storage"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-pretty text-muted",
				children: stored.length === 0 ? "Empty. Store a dinosaur from its pen when you need the space. It stops minting coins." : `${stored.length} held. They are not on the ranch, so they mint nothing.`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 flex flex-col gap-3",
				children: stored.map((dino) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoredRow, {
					dino,
					pennedFull,
					onRestore: () => {
						unlockAudio();
						if (!restoreDino(dino.id)) {
							sfxDeny();
							return;
						}
						save();
						onOpen(dino.id);
					},
					onDelete: () => {
						unlockAudio();
						if (!releaseDino(dino.id)) {
							sfxDeny();
							return;
						}
						save();
					}
				}, dino.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-8 font-display text-2xl leading-none font-semibold",
				children: "All species"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 grid grid-cols-2 gap-3",
				children: SPECIES_ORDER.map((id) => {
					const species = SPECIES[id];
					const penned = dinos.find((dino) => dino.speciesId === id);
					const held = stored.find((dino) => dino.speciesId === id);
					const locked = species.limited && !unlocked.includes(id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: !penned,
						onClick: () => penned && onOpen(penned.id),
						className: "press flex h-full w-full flex-col rounded-card border border-line bg-surface p-3 text-left disabled:opacity-80",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: species.art,
								alt: "",
								className: "mx-auto h-24 w-full object-contain"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-2 font-display text-xl leading-none font-semibold",
								children: species.common
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 text-xs",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RarityName, { id })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 text-sm text-pretty text-muted",
								children: penned ? `${penned.name} is in a pen` : held ? `${held.name} is in storage` : locked ? id === "rex" ? "Beat Apex in the arena." : id === "dawn" ? "Day 7 gift, or a mythic pack pull." : id === "titan" ? "A fortune in cash. Not an arena prize." : "Unlock it in the arena." : `${species.hatchCost} cash to hatch`
							})
						]
					}) }, id);
				})
			})
		]
	});
}
function StoredRow({ dino, pennedFull, onRestore, onDelete }) {
	const species = SPECIES[dino.speciesId];
	const refund = releaseCash(species, dino.level, dino.fuseRank);
	const [confirm, setConfirm] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "rounded-card border border-line bg-surface p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: species.art,
				alt: "",
				className: "h-16 w-16 shrink-0 object-contain opacity-80"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "truncate font-display text-2xl leading-none font-semibold",
					children: [dino.name, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "ml-2 text-base text-gold",
						children: ["Lv ", dino.level]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RarityName, { id: dino.speciesId }),
						" · ",
						species.common,
						" · ",
						TRAITS[TRAIT_OF[dino.speciesId]].name,
						" · not earning"
					]
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-3 grid grid-cols-2 gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FuseOffer, { dino }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: pennedFull,
					className: "press min-h-11 rounded-full bg-fern text-sm font-extrabold text-fern-ink disabled:bg-surface-2 disabled:text-muted",
					onClick: onRestore,
					children: pennedFull ? "Pens full" : "Put in a pen"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: `press min-h-11 rounded-full text-sm font-extrabold ${confirm ? "bg-threat text-white" : "border border-line"}`,
					onClick: () => {
						if (!confirm) {
							setConfirm(true);
							return;
						}
						onDelete();
					},
					children: confirm ? `Sell · +${refund} cash` : "Sell"
				})
			]
		})]
	});
}
function Hatchery({ onHatched }) {
	const cash = useGame((s) => s.cash);
	const coins = useGame((s) => s.coins);
	const dinos = useGame((s) => s.dinos);
	const fuses = useGame((s) => s.fuses);
	const stored = useGame((s) => s.stored);
	const pens = useGame((s) => s.pens);
	const full = dinos.length + fuses.length >= pens;
	const save = useGame((s) => s.save);
	const unlocked = useGame((s) => s.unlocked);
	const hatch = useGame((s) => s.hatch);
	const buyPen = useGame((s) => s.buyPen);
	const maxed = pens >= 16;
	const [tab, setTab] = (0, import_react.useState)("regular");
	const list = SPECIES_ORDER.filter((id) => tab === "mutant" ? SPECIES[id].mutant : !SPECIES[id].mutant);
	function onHatch(id) {
		unlockAudio();
		if (!hatch(id)) {
			sfxDeny();
			return;
		}
		sfxHatch();
		save();
		onHatched();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-3xl leading-none font-semibold text-balance",
			children: "Hatchery"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-2 text-sm text-pretty text-muted",
			children: [
				"Cash hatches the regular herd. Mutants are bred in the barn first, then bought again with a pile of coins and some cash. Pens ",
				dinos.length + fuses.length,
				"/",
				pens,
				"."
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 grid grid-cols-2 gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setTab("regular"),
				className: `press min-h-11 rounded-full font-extrabold ${tab === "regular" ? "bg-gold text-gold-ink" : "border border-line"}`,
				children: "Regular"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setTab("mutant"),
				className: `press min-h-11 rounded-full font-extrabold ${tab === "mutant" ? "bg-gold text-gold-ink" : "border border-line"}`,
				children: "Mutants"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 rounded-card border border-line bg-surface p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-extrabold",
					children: "Buy a pen"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-pretty text-muted",
					children: maxed ? "The grounds are as large as they get." : `Another enclosure is 50 coins. You have ${pens} of 16.`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: maxed || coins < 50,
					onClick: () => {
						unlockAudio();
						if (!buyPen()) {
							sfxDeny();
							return;
						}
						sfxBuy();
						save();
					},
					className: "press mt-3 min-h-11 w-full rounded-full bg-gold font-extrabold text-gold-ink disabled:bg-surface-2 disabled:text-muted",
					children: maxed ? "No more pens" : `Buy pen · ${formatCoins(50)} coins`
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 flex flex-col gap-3",
			children: list.map((id) => {
				const species = SPECIES[id];
				const owned = [...dinos, ...stored].filter((dino) => dino.speciesId === id).length;
				const locked = species.mutant ? !unlocked.includes(id) : species.limited && !unlocked.includes(id);
				const coinCost = species.coinCost ?? 0;
				const afford = !locked && !full && cash >= species.hatchCost && coins >= coinCost;
				const label = locked ? species.mutant && species.parents ? `Breed ${SPECIES[species.parents[0]].common} with ${SPECIES[species.parents[1]].common}` : id === "dawn" || id === "quetz" ? "Mythic · day 7, a pack, or cash" : id === "titan" || id === "mapu" ? "A fortune in cash. Not an arena prize." : "Win it in the arena" : full ? "Pens are full" : afford ? species.mutant ? `Buy · ${formatCoins(coinCost)} coins + ${formatCoins(species.hatchCost)} cash` : `Hatch · ${formatCoins(species.hatchCost)} cash` : species.mutant ? `Need ${formatCoins(coinCost)} coins and ${formatCoins(species.hatchCost)} cash` : `Need ${formatCoins(Math.max(0, species.hatchCost - cash))} cash`;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-card border border-line bg-surface p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: species.art,
								alt: "",
								width: 512,
								height: 512,
								draggable: false,
								className: "h-20 w-20 shrink-0 object-contain"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-2xl leading-none font-semibold",
										children: species.common
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RarityName, { id })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-pretty text-muted",
										children: species.blurb
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-extrabold text-gold tabular-nums",
								children: [formatRate(species.baseCps), "/s"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-muted",
								children: [
									" at level 1 · levels pay ",
									species.cashBase,
									"+ cash"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-muted",
							children: ["Owned · ", owned]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: !afford,
							onClick: () => onHatch(id),
							className: "press mt-3 min-h-11 w-full rounded-full bg-fern font-extrabold text-fern-ink disabled:bg-surface-2 disabled:text-muted",
							children: label
						})
					]
				}, id);
			})
		})
	] });
}
var PENS = [
	{
		c: 1,
		r: 1
	},
	{
		c: 3,
		r: 1
	},
	{
		c: 5,
		r: 1
	},
	{
		c: 0,
		r: 2
	},
	{
		c: 2,
		r: 2
	},
	{
		c: 4,
		r: 2
	},
	{
		c: 6,
		r: 2
	},
	{
		c: 1,
		r: 3
	},
	{
		c: 3,
		r: 3
	},
	{
		c: 5,
		r: 3
	},
	{
		c: 0,
		r: 4
	},
	{
		c: 2,
		r: 4
	},
	{
		c: 4,
		r: 4
	},
	{
		c: 6,
		r: 4
	},
	{
		c: 1,
		r: 5
	},
	{
		c: 3,
		r: 5
	}
];
var SHOP = {
	c: 7,
	r: 6
};
var ARCADE = {
	c: 5,
	r: 6
};
var BARN = {
	c: 8,
	r: 5
};
var HEIGHT = {
	pip: 78,
	het: 70,
	frill: 84,
	proto: 80,
	plate: 88,
	kent: 96,
	glide: 86,
	dimorph: 68,
	swift: 92,
	deino: 98,
	club: 74,
	euo: 100,
	carno: 104,
	majung: 108,
	allo: 108,
	cerat: 106,
	spino: 118,
	sucho: 116,
	rex: 132,
	carcha: 136,
	titan: 156,
	mapu: 124,
	dawn: 148,
	quetz: 150,
	crestling: 82,
	skim: 78,
	bramble: 92,
	rake: 96,
	brand: 112,
	keel: 122,
	monarch: 140,
	paleon: 158
};
function dinoHeight(id) {
	return HEIGHT[id] ?? 96;
}
function place(c, r) {
	return {
		left: (c - r) * 118 + 820,
		top: (c + r) * 74 + 70
	};
}
function IsoPark({ dinos, fuses, penCount, selectedId, focus, canBuyPen, onSelect, onBuyPen, onOpenShop, onOpenArcade, onOpenBarn, onSelectFuse, breed }) {
	const view = (0, import_react.useRef)(null);
	const camRef = (0, import_react.useRef)({
		x: -280,
		y: -80
	});
	const zoomRef = (0, import_react.useRef)(1);
	const [cam, setCamState] = (0, import_react.useState)(camRef.current);
	const [zoom, setZoomState] = (0, import_react.useState)(1);
	const drag = (0, import_react.useRef)(null);
	const pointers = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const pinch = (0, import_react.useRef)(null);
	const suppress = (0, import_react.useRef)(false);
	const [now, setNow] = (0, import_react.useState)(() => Date.now());
	(0, import_react.useEffect)(() => {
		if (fuses.length === 0 && !breed) return;
		const id = window.setInterval(() => setNow(Date.now()), 1e3);
		return () => window.clearInterval(id);
	}, [fuses.length, breed]);
	function setCam(next) {
		camRef.current = next;
		setCamState(next);
	}
	function setZoom(next) {
		const z = Math.max(.38, Math.min(1.7, next));
		zoomRef.current = z;
		setZoomState(z);
	}
	function centerOn(c, r, animate) {
		const box = view.current?.getBoundingClientRect();
		if (!box) return;
		const p = place(c, r);
		const z = zoomRef.current;
		const target = {
			x: box.width / 2 - p.left * z,
			y: box.height / 2 - (p.top + 24) * z
		};
		if (!animate) {
			setCam(target);
			return;
		}
		const from = camRef.current;
		const start = performance.now();
		let frame = 0;
		const step = (now) => {
			const u = Math.min(1, (now - start) / 520);
			const eased = 1 - (1 - u) ** 3;
			setCam({
				x: from.x + (target.x - from.x) * eased,
				y: from.y + (target.y - from.y) * eased
			});
			if (u < 1) frame = requestAnimationFrame(step);
		};
		frame = requestAnimationFrame(step);
		return () => cancelAnimationFrame(frame);
	}
	function zoomAbout(nextZoom) {
		const box = view.current?.getBoundingClientRect();
		if (!box) return;
		const z = Math.max(.38, Math.min(1.7, nextZoom));
		const cx = box.width / 2;
		const cy = box.height / 2;
		const wx = (cx - camRef.current.x) / zoomRef.current;
		const wy = (cy - camRef.current.y) / zoomRef.current;
		setZoom(z);
		setCam({
			x: cx - wx * z,
			y: cy - wy * z
		});
	}
	function frameAll() {
		const box = view.current?.getBoundingClientRect();
		if (!box) return;
		const count = penCount < 16 ? penCount + 1 : penCount;
		let minL = 1e400;
		let minT = 1e400;
		let maxL = -1e400;
		let maxT = -1e400;
		for (const spot of [
			...PENS.slice(0, count),
			SHOP,
			ARCADE,
			BARN
		]) {
			const p = place(spot.c, spot.r);
			minL = Math.min(minL, p.left - 110);
			maxL = Math.max(maxL, p.left + 90);
			minT = Math.min(minT, p.top - 130);
			maxT = Math.max(maxT, p.top + 70);
		}
		const w = Math.max(1, maxL - minL);
		const h = Math.max(1, maxT - minT);
		const z = Math.max(.38, Math.min(1.15, Math.min(box.width / w, box.height / h) * .92));
		setZoom(z);
		setCam({
			x: box.width / 2 - (minL + maxL) / 2 * z,
			y: box.height / 2 - (minT + maxT) / 2 * z
		});
	}
	(0, import_react.useEffect)(() => {
		centerOn(PENS[0].c, PENS[0].r, false);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!focus) return;
		const dino = dinos.find((entry) => entry.id === focus.id);
		const spot = dino ? PENS[dino.pen] : void 0;
		if (!spot) return;
		return centerOn(spot.c, spot.r, true);
	}, [focus]);
	const slots = penCount < 16 ? penCount + 1 : penCount;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: view,
		className: "absolute inset-0 touch-none overflow-hidden bg-[#1d3a28]",
		onPointerDown: (event) => {
			pointers.current.set(event.pointerId, {
				x: event.clientX,
				y: event.clientY
			});
			if (pointers.current.size >= 2) {
				drag.current = null;
				const pts = [...pointers.current.values()];
				const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
				const cx = (pts[0].x + pts[1].x) / 2;
				const cy = (pts[0].y + pts[1].y) / 2;
				const z = zoomRef.current;
				pinch.current = {
					dist,
					zoom: z,
					wx: (cx - camRef.current.x) / z,
					wy: (cy - camRef.current.y) / z
				};
				return;
			}
			if (event.target.closest("button")) return;
			drag.current = {
				x: event.clientX,
				y: event.clientY,
				ox: camRef.current.x,
				oy: camRef.current.y,
				moved: false
			};
			event.currentTarget.setPointerCapture(event.pointerId);
		},
		onPointerMove: (event) => {
			if (pointers.current.has(event.pointerId)) pointers.current.set(event.pointerId, {
				x: event.clientX,
				y: event.clientY
			});
			if (pointers.current.size >= 2 && pinch.current) {
				const pts = [...pointers.current.values()];
				const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
				const next = Math.max(.38, Math.min(1.7, pinch.current.zoom * (dist / pinch.current.dist)));
				const cx = (pts[0].x + pts[1].x) / 2;
				const cy = (pts[0].y + pts[1].y) / 2;
				setZoom(next);
				setCam({
					x: cx - pinch.current.wx * next,
					y: cy - pinch.current.wy * next
				});
				return;
			}
			const current = drag.current;
			if (!current) return;
			const dx = event.clientX - current.x;
			const dy = event.clientY - current.y;
			if (Math.hypot(dx, dy) > 6) current.moved = true;
			setCam({
				x: current.ox + dx,
				y: current.oy + dy
			});
		},
		onPointerUp: (event) => {
			pointers.current.delete(event.pointerId);
			if (pointers.current.size < 2) pinch.current = null;
			if (drag.current?.moved) {
				suppress.current = true;
				window.setTimeout(() => {
					suppress.current = false;
				}, 50);
			}
			drag.current = null;
		},
		onPointerCancel: (event) => {
			pointers.current.delete(event.pointerId);
			pinch.current = null;
			drag.current = null;
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "absolute top-3 right-3 z-20 flex gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Zoom out",
					className: "press grid size-11 place-items-center rounded-full border border-[#3d3428] bg-[#1c1814]/90 text-lg font-extrabold text-[#f3ead7]",
					onClick: () => zoomAbout(zoomRef.current / 1.2),
					children: "−"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "See the whole park",
					className: "press min-h-11 rounded-full border border-[#3d3428] bg-[#1c1814]/90 px-3 text-sm font-extrabold text-[#f3ead7]",
					onClick: frameAll,
					children: "All"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Zoom in",
					className: "press grid size-11 place-items-center rounded-full border border-[#3d3428] bg-[#1c1814]/90 text-lg font-extrabold text-[#f3ead7]",
					onClick: () => zoomAbout(zoomRef.current * 1.2),
					children: "+"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "absolute top-0 left-0 h-[1280px] w-[1900px]",
			style: {
				transform: `translate(${cam.x}px, ${cam.y}px) scale(${zoom})`,
				transformOrigin: "0 0",
				backgroundColor: "#1a2416",
				backgroundImage: "url(/park/ground.jpg)",
				backgroundSize: "cover"
			},
			children: [
				PENS.slice(0, slots).map((spot, index) => {
					const sale = index >= penCount;
					const dino = sale ? void 0 : dinos.find((entry) => entry.pen === index);
					const job = sale ? void 0 : fuses.find((entry) => entry.pen === index);
					const p = place(spot.c, spot.r);
					const selected = dino?.id === selectedId;
					const wait = job ? formatRemain(Math.max(0, job.readyAt - now)) : "";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute",
						style: {
							left: p.left - 86,
							top: p.top - 108,
							width: 172,
							height: 176,
							zIndex: selected ? 30 : spot.c + spot.r
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-label": sale ? canBuyPen ? `Buy an enclosure for 50 coins` : `Enclosure costs 50 coins` : job ? `${job.name} is fusing, ${wait} left` : dino ? `${dino.name}, level ${dino.level}, ${SPECIES[dino.speciesId].common}` : "Empty enclosure",
								onClick: () => {
									if (suppress.current) return;
									if (sale) {
										onBuyPen();
										return;
									}
									if (job) {
										onSelect(null);
										onSelectFuse(job.id);
										return;
									}
									onSelectFuse(null);
									onSelect(dino?.id ?? null);
								},
								className: "absolute inset-x-1 bottom-0 h-[112px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Yard, {
									selected: selected || Boolean(job),
									sale,
									fusing: Boolean(job)
								}), sale ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "absolute inset-x-0 bottom-6 flex flex-col items-center text-[#f6efe4]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: "/icons/coin.png",
										alt: "",
										className: "size-5 object-contain"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-extrabold",
										children: [50, " coins"]
									})]
								}) : dino || job ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute inset-x-0 bottom-7 text-center text-[11px] font-extrabold tracking-wide text-[#f6efe4]",
									children: "OPEN"
								})]
							}),
							job ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "pointer-events-none absolute inset-x-0 bottom-6 flex items-end justify-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "fuse-sway-a",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: SPECIES[job.speciesId].art,
										alt: "",
										draggable: false,
										className: "dino-bob w-auto object-contain drop-shadow-[0_10px_6px_rgba(0,0,0,0.45)]",
										style: { height: Math.round(dinoHeight(job.speciesId) * .62) }
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "fuse-sway-b",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: SPECIES[job.speciesId].art,
										alt: "",
										draggable: false,
										className: "dino-bob w-auto object-contain drop-shadow-[0_10px_6px_rgba(0,0,0,0.45)]",
										style: {
											height: Math.round(dinoHeight(job.speciesId) * .62),
											animationDelay: "0.4s"
										}
									})
								})]
							}) : dino ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "pointer-events-none absolute inset-x-0 bottom-8 flex justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: SPECIES[dino.speciesId].art,
									alt: "",
									draggable: false,
									className: "dino-bob w-auto max-w-[150px] object-contain drop-shadow-[0_10px_6px_rgba(0,0,0,0.45)]",
									style: {
										height: dinoHeight(dino.speciesId),
										animationDelay: `${index * .17}s`
									}
								})
							}) : null,
							job ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "pointer-events-none absolute top-0 right-1 left-1 truncate border border-[#c6a15a]/40 bg-[#14110e]/88 px-2 py-1 text-center text-xs font-extrabold text-[#f3eadc]",
								children: ["Fusing · ", wait]
							}) : dino ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "pointer-events-none absolute top-0 right-1 left-1 truncate border border-[#c6a15a]/40 bg-[#14110e]/88 px-2 py-1 text-center text-xs font-extrabold text-[#f3eadc]",
								children: [
									dino.name,
									" · Lv ",
									dino.level
								]
							}) : null
						]
					}, `${spot.c}-${spot.r}`);
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopBuilding, { onClick: onOpenShop }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArcadeBuilding, { onClick: onOpenArcade }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarnBuilding, {
					breed,
					now,
					onClick: onOpenBarn
				})
			]
		})]
	});
}
function Yard({ selected, sale, fusing = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "absolute inset-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: "/park/pen.png",
			alt: "",
			draggable: false,
			decoding: "async",
			className: "pointer-events-none absolute inset-0 h-full w-full object-contain",
			style: { filter: sale ? "grayscale(0.35) brightness(0.72)" : fusing ? "sepia(0.25) saturate(1.1)" : void 0 }
		}), selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "pointer-events-none absolute inset-1 border-2 border-[#c6a15a]" }) : null]
	});
}
function ShopBuilding({ onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotoBuilding, {
		spot: SHOP,
		src: "/park/shop.png",
		title: "Trading post",
		label: "SHOP",
		onClick
	});
}
function ArcadeBuilding({ onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotoBuilding, {
		spot: ARCADE,
		src: "/park/arcade.png",
		title: "Arcade",
		label: "PLAY",
		onClick
	});
}
function PhotoBuilding({ spot, src, title, label, onClick }) {
	const p = place(spot.c, spot.r);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "absolute",
		style: {
			left: p.left - 78,
			top: p.top - 148,
			width: 156,
			height: 184,
			zIndex: spot.c + spot.r + 2
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			"aria-label": title,
			onClick,
			className: "absolute inset-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src,
				alt: "",
				draggable: false,
				decoding: "async",
				className: "h-full w-full object-contain drop-shadow-[0_10px_8px_rgba(0,0,0,0.45)]"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute inset-x-3 top-1 border border-[#c6a15a]/40 bg-[#14110e]/88 px-1 py-0.5 text-center text-[11px] font-extrabold tracking-wide text-[#f3eadc]",
				children: label
			})]
		})
	});
}
function BarnBuilding({ breed, now, onClick }) {
	const p = place(BARN.c, BARN.r);
	const wait = breed ? formatRemain(Math.max(0, breed.readyAt - now)) : "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute",
		style: {
			left: p.left - 86,
			top: p.top - 168,
			width: 172,
			height: 208,
			zIndex: BARN.c + BARN.r + 4
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			"aria-label": breed ? `Breeding barn, ${breed.name}, ${wait} left` : "Breeding barn",
			onClick,
			className: "absolute inset-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/park/barn.png",
					alt: "",
					draggable: false,
					decoding: "async",
					className: "h-full w-full object-contain drop-shadow-[0_10px_8px_rgba(0,0,0,0.45)]"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute inset-x-4 top-1 border border-[#c6a15a]/40 bg-[#14110e]/88 px-1 py-0.5 text-center text-[11px] font-extrabold tracking-wide text-[#f3eadc]",
					children: "BARN"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute inset-x-2 bottom-0 border border-[#c6a15a]/30 bg-[#14110e]/80 text-center text-[11px] font-extrabold text-[#f3eadc]",
					children: breed ? `Breeding · ${wait}` : "Breed"
				})
			]
		}), breed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "pointer-events-none absolute inset-x-0 bottom-8 flex items-end justify-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "fuse-sway-a",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: SPECIES[breed.parentA.speciesId].art,
					alt: "",
					draggable: false,
					className: "dino-bob w-auto object-contain drop-shadow-[0_8px_4px_rgba(0,0,0,0.55)]",
					style: { height: Math.round(dinoHeight(breed.parentA.speciesId) * .42) }
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "fuse-sway-b",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: SPECIES[breed.parentB.speciesId].art,
					alt: "",
					draggable: false,
					className: "dino-bob w-auto object-contain drop-shadow-[0_8px_4px_rgba(0,0,0,0.55)]",
					style: {
						height: Math.round(dinoHeight(breed.parentB.speciesId) * .42),
						animationDelay: "0.35s"
					}
				})
			})]
		}) : null]
	});
}
var MIN_MS = 2600;
function LoadScreen({ children }) {
	const [pct, setPct] = (0, import_react.useState)(6);
	const [done, setDone] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const urls = ["/park/arrival.jpg", ...SPECIES_ORDER.map((id) => SPECIES[id].art)];
		let loaded = 0;
		let dead = false;
		const started = performance.now();
		const timer = window.setInterval(() => {
			const timePct = Math.min(96, (performance.now() - started) / MIN_MS * 100);
			const loadPct = loaded / urls.length * 100;
			if (!dead) setPct(Math.min(99, Math.round(Math.max(loadPct * .85, timePct))));
		}, 50);
		let left = urls.length;
		const step = () => {
			loaded += 1;
			left -= 1;
			if (left > 0) return;
			const wait = Math.max(0, MIN_MS - (performance.now() - started));
			window.setTimeout(() => {
				if (dead) return;
				setPct(100);
				window.setTimeout(() => {
					if (!dead) setDone(true);
				}, 320);
			}, wait);
		};
		for (const url of urls) {
			const img = new Image();
			img.onload = step;
			img.onerror = step;
			img.src = url;
		}
		return () => {
			dead = true;
			window.clearInterval(timer);
		};
	}, []);
	if (!done) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-40 overflow-hidden bg-[#0c0907]",
		onPointerDown: () => unlockAudio(),
		role: "status",
		"aria-live": "polite",
		"aria-label": `Loading Extinct Dino World, ${pct} percent`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/park/arrival.jpg",
				alt: "",
				className: "absolute inset-0 h-full w-full bg-[#0c0907] object-contain"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-black/15 via-black/10 to-black/80" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "nav-pad relative flex h-full flex-col items-center justify-end px-6 pb-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-extrabold tracking-[0.35em] text-gold",
						children: "EXTINCT"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-1 text-center font-display text-5xl leading-none font-semibold text-balance text-white",
						children: "Dino World"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 h-3 w-full max-w-xs overflow-hidden rounded-full bg-white/20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full rounded-full bg-gold",
							style: { width: `${pct}%` }
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm font-extrabold text-white tabular-nums",
						children: [pct, "%"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-8 text-sm font-extrabold tracking-wide text-white/90",
						children: "Created by Anmar"
					})
				]
			})
		]
	});
	return children;
}
function BuyButton({ packId }) {
	const pack = FOOD_PACKS[packId];
	const afford = useGame((s) => s.coins >= pack.cost);
	const buyPack = useGame((s) => s.buyPack);
	const save = useGame((s) => s.save);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		disabled: !afford,
		onClick: () => {
			unlockAudio();
			if (!buyPack(packId)) {
				sfxDeny();
				return;
			}
			sfxBuy();
			save();
		},
		className: "press min-h-11 w-full rounded-full bg-gold font-extrabold text-gold-ink disabled:bg-surface-2 disabled:text-muted",
		children: [
			"Buy · ",
			formatCoins(pack.cost),
			" coins"
		]
	});
}
function Pantry() {
	const food = useGame((s) => s.food);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-3xl leading-none font-semibold text-balance",
			children: "Feed"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-2 text-sm text-pretty text-muted",
			children: [
				"One food. A level takes ",
				4,
				" bites, and each bite costs as much food as the level. Level 1 is 1 food, four times. Level 2 is 2 food, four times. You can give one bite or the whole stretch."
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex items-center gap-3 rounded-card border border-line bg-surface px-4 py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid size-12 shrink-0 place-items-center rounded-full bg-bg text-[#e07a3d]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Drumstick, {
					className: "size-6",
					"aria-hidden": true
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-extrabold tracking-widest text-muted",
				children: "IN STOCK"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-3xl leading-none font-semibold tabular-nums",
				children: formatCoins(food)
			})] })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 flex flex-col gap-3",
			children: FOOD_PACK_LIST.map((id) => {
				const pack = FOOD_PACKS[id];
				const each = pack.cost / pack.amount;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-card border border-line bg-surface p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid size-12 shrink-0 place-items-center rounded-full bg-bg text-[#e07a3d]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Drumstick, {
										className: "size-6",
										"aria-hidden": true
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-extrabold",
										children: pack.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted",
										children: pack.blurb
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-right",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "block font-display text-2xl leading-none font-semibold text-gold tabular-nums",
										children: ["+", pack.amount]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-extrabold text-muted",
										children: "food"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-sm text-muted",
							children: [each < 10 ? each.toFixed(1) : Math.round(each), " coins per bite"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuyButton, { packId: id })
						})
					]
				}, id);
			})
		})
	] });
}
var STRIKE_MS = 1100;
function pose(anim, now, side) {
	if (!anim) return {
		x: 0,
		y: 0,
		rot: 0,
		sy: 1,
		flash: 0
	};
	const t = Math.min(1, (now - anim.at) / STRIKE_MS);
	const wind = t < .22 ? Math.sin(t / .22 * Math.PI) : 0;
	let hit = 0;
	if (t >= .22 && t < .42) hit = (t - .22) / .2;
	else if (t < .64) hit = 1;
	else hit = Math.max(0, 1 - (t - .64) / .36);
	const reach = anim.move === "lunge" ? anim.blocked ? 16 : 70 : anim.move === "guard" ? -18 : 34;
	const fall = anim.down ? Math.min(1, Math.max(0, (t - .34) / .5)) : 0;
	return {
		x: side * (-wind * 22 + hit * reach),
		y: anim.move === "guard" ? 14 : fall * 36 - hit * 8,
		rot: side * (fall * 28 + hit * (anim.move === "lunge" ? -10 : -4) + (anim.flinch ? hit * 6 : 0)),
		sy: anim.move === "guard" ? .9 : 1 - fall * .15,
		flash: t > .38 && t < .7 ? 1 - (t - .38) / .32 : 0
	};
}
function PhotoDuel({ you, foe, youAnim, foeAnim }) {
	const [now, setNow] = (0, import_react.useState)(() => performance.now());
	(0, import_react.useEffect)(() => {
		let frame = 0;
		const loop = () => {
			setNow(performance.now());
			frame = requestAnimationFrame(loop);
		};
		frame = requestAnimationFrame(loop);
		return () => cancelAnimationFrame(frame);
	}, []);
	const yours = pose(youAnim, now, 1);
	const theirs = pose(foeAnim, now, -1);
	const flash = Math.max(yours.flash, theirs.flash);
	const shake = flash > .2 ? Math.sin(now / 28) * 5 * flash : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative h-full overflow-hidden bg-[#10210f]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/park/gate.jpg",
				alt: "",
				className: "absolute inset-0 h-full w-full object-cover opacity-55"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/55" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-x-3 bottom-[8%] top-[18%]",
				style: { transform: `translateX(${shake}px)` },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-[8%] bottom-[6%] h-10 rounded-[100%] bg-black/35 blur-md" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: SPECIES[you].art,
						alt: "",
						draggable: false,
						className: "absolute bottom-0 left-0 w-[48%] object-contain object-bottom drop-shadow-xl",
						style: {
							height: "92%",
							transform: `translate(${yours.x}px, ${yours.y}px) rotate(${yours.rot}deg) scaleY(${yours.sy})`,
							transformOrigin: "50% 100%"
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: SPECIES[foe].art,
						alt: "",
						draggable: false,
						className: "absolute right-0 bottom-0 w-[48%] object-contain object-bottom drop-shadow-xl",
						style: {
							height: "92%",
							transform: `translate(${theirs.x}px, ${theirs.y}px) rotate(${theirs.rot}deg) scale(-1, ${theirs.sy})`,
							transformOrigin: "50% 100%"
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pointer-events-none absolute bottom-[18%] left-1/2 size-16 -translate-x-1/2 rounded-full bg-gold blur-md",
						style: { opacity: flash * .85 }
					})
				]
			})
		]
	});
}
function BattleView({ onOpenPark, onFighting }) {
	const dinos = useGame((s) => s.dinos);
	const cleared = useGame((s) => s.cleared);
	const finishBattle = useGame((s) => s.finishBattle);
	const markBattle = useGame((s) => s.markBattle);
	const cooldowns = useGame((s) => s.cooldowns);
	const save = useGame((s) => s.save);
	const best = dinos.reduce((max, dino) => Math.max(max, dino.level), 0);
	const [fighterId, setFighterId] = (0, import_react.useState)(dinos[0]?.id ?? "");
	const fighter = dinos.find((dino) => dino.id === fighterId) ?? dinos[0];
	const [fight, setFight] = (0, import_react.useState)(null);
	const [result, setResult] = (0, import_react.useState)(null);
	const [now, setNow] = (0, import_react.useState)(() => Date.now());
	const [swing, setSwing] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const token = (0, import_react.useRef)(0);
	const foeName = fight ? BATTLES[fight.battleId].name : "";
	(0, import_react.useEffect)(() => {
		const id = window.setInterval(() => setNow(Date.now()), 1e3);
		return () => window.clearInterval(id);
	}, []);
	(0, import_react.useEffect)(() => {
		onFighting(fight != null);
		return () => onFighting(false);
	}, [fight, onFighting]);
	(0, import_react.useEffect)(() => () => {
		token.current += 1;
	}, []);
	function begin(id) {
		if (!fighter) return;
		const battle = BATTLES[id];
		if (best < battle.minLevel) {
			sfxDeny();
			return;
		}
		if (Date.now() < (useGame.getState().cooldowns[id] ?? 0)) {
			sfxDeny();
			return;
		}
		unlockAudio();
		const you = combatStats(SPECIES[fighter.speciesId], fighter.level);
		const foe = combatStats(SPECIES[battle.speciesId], battle.level);
		setResult(null);
		setFight({
			battleId: id,
			dinoId: fighter.id,
			youHp: you.hp,
			foeHp: foe.hp,
			youMax: you.hp,
			foeMax: foe.hp,
			log: `${fighter.name} faces ${battle.name}.`
		});
	}
	function act(move) {
		if (!fight || !fighter || busy) return;
		const battle = BATTLES[fight.battleId];
		const yours = combatStats(SPECIES[fighter.speciesId], fighter.level);
		const theirs = combatStats(SPECIES[battle.speciesId], battle.level);
		const them = enemyMove(battle.style);
		const round = resolveRound(move, them, yours, theirs, TRAIT_OF[fighter.speciesId], TRAIT_OF[SPECIES[battle.speciesId].id]);
		const youHp = Math.max(0, fight.youHp - round.themDmg);
		const foeHp = Math.max(0, fight.foeHp - round.youDmg);
		const line = `${traitNote(TRAIT_OF[fighter.speciesId], TRAIT_OF[battle.speciesId])}. ${label(move, fighter.name, round.youDmg)} ${label(them, battle.name, round.themDmg)}`;
		const at = performance.now();
		const roundId = token.current + 1;
		token.current = roundId;
		unlockAudio();
		setBusy(true);
		setFight({
			...fight,
			log: line
		});
		setSwing({
			you: {
				move,
				at,
				blocked: them === "guard" && move === "lunge",
				flinch: them === "lunge" ? move !== "guard" : true,
				down: youHp <= 0
			},
			foe: {
				move: them,
				at,
				blocked: move === "guard" && them === "lunge",
				flinch: move === "lunge" ? them !== "guard" : move === "strike",
				down: foeHp <= 0
			}
		});
		window.setTimeout(() => {
			if (token.current !== roundId) return;
			sfxHit();
			setFight((current) => current ? {
				...current,
				youHp,
				foeHp,
				log: line
			} : current);
		}, Math.round(STRIKE_MS * .42));
		window.setTimeout(() => {
			if (token.current !== roundId) return;
			setSwing(null);
			setBusy(false);
			if (youHp <= 0 && foeHp <= 0) {
				markBattle(fight.battleId);
				save();
				setFight(null);
				setResult("Both of you went down. No payout.");
				sfxLose();
				return;
			}
			if (foeHp <= 0) {
				markBattle(fight.battleId);
				const grant = finishBattle(fight.battleId);
				save();
				setFight(null);
				sfxWin();
				if (!grant) {
					setResult("The fight ended, but the gate stayed shut.");
					return;
				}
				const prize = grant.unlocked ? grant.queued ? `${SPECIES[grant.unlocked].common} is waiting. Free a pen, then release it.` : grant.stored ? `${SPECIES[grant.unlocked].common} went to storage. Pens were full.` : `${SPECIES[grant.unlocked].common} is in a pen.` : "The grounds hold.";
				setResult(`Won. +${grant.cash} cash. ${prize}`);
				return;
			}
			if (youHp <= 0) {
				markBattle(fight.battleId);
				save();
				setFight(null);
				setResult(`${fighter.name} was driven off. Nothing earned.`);
				sfxLose();
				return;
			}
			setFight((current) => current ? {
				...current,
				youHp,
				foeHp,
				log: line
			} : current);
		}, STRIKE_MS);
	}
	const roster = (0, import_react.useMemo)(() => dinos, [dinos]);
	if (!fighter) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted",
		children: "You have nothing to send in."
	});
	if (fight) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "flex h-full min-h-0 flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative min-h-48 flex-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotoDuel, {
				you: fighter.speciesId,
				foe: BATTLES[fight.battleId].speciesId,
				youAnim: swing?.you ?? null,
				foeAnim: swing?.foe ?? null
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-none absolute inset-x-3 top-3 grid gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Health, {
					name: fighter.name,
					hp: fight.youHp,
					max: fight.youMax,
					mine: true
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Health, {
					name: foeName,
					hp: fight.foeHp,
					max: fight.foeMax,
					mine: false
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "shrink-0 px-4 pt-3 pb-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "min-h-12 text-sm text-pretty text-muted",
					children: fight.log
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid grid-cols-3 gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoveButton, {
							label: "Strike",
							disabled: busy,
							onClick: () => act("strike")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoveButton, {
							label: "Guard",
							disabled: busy,
							onClick: () => act("guard")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoveButton, {
							label: "Lunge",
							disabled: busy,
							onClick: () => act("lunge")
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "press mt-3 min-h-11 w-full rounded-full border border-line text-sm font-extrabold text-muted",
					onClick: () => {
						markBattle(fight.battleId);
						save();
						token.current += 1;
						setBusy(false);
						setSwing(null);
						setFight(null);
					},
					children: "Pull back"
				})
			]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "h-full overflow-y-auto px-4 pb-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl leading-none font-semibold text-balance",
				children: "Arena"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-pretty text-muted",
				children: "Lunge beats a strike. Guard catches a lunge. A strike still lands through a guard. The arena is a real fight. Wins pay cash. The first fight waits 3 seconds. The rare fights wait less than they used to, up to about 40 minutes. Fang beats Herd, Herd beats Hide, and Hide beats Fang."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 flex gap-2 overflow-x-auto pb-1",
				children: roster.map((dino) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setFighterId(dino.id),
					className: `press flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-2 pr-3 ${dino.id === fighter.id ? "border-gold bg-surface-2" : "border-line bg-surface"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: SPECIES[dino.speciesId].art,
						alt: "",
						className: "h-9 w-9 object-contain"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-sm font-extrabold",
						children: [
							dino.name,
							" · Lv ",
							dino.level,
							" · ",
							combatStats(SPECIES[dino.speciesId], dino.level).hp,
							" hp"
						]
					})]
				}, dino.id))
			}),
			result ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 rounded-card border border-line bg-surface-2 px-4 py-3 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: result }), result.includes("pen") || result.includes("paddock") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "press mt-3 min-h-11 font-extrabold text-gold",
					onClick: onOpenPark,
					children: "Walk the grounds"
				}) : null]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 flex flex-col gap-3",
				children: BATTLE_LIST.map((id) => {
					const battle = BATTLES[id];
					const foe = combatStats(SPECIES[battle.speciesId], battle.level);
					const locked = best < battle.minLevel;
					const done = cleared.includes(id);
					const wait = Math.max(0, (cooldowns[id] ?? 0) - now);
					const cooling = wait > 0;
					const edge = fighter ? traitNote(TRAIT_OF[fighter.speciesId], TRAIT_OF[battle.speciesId]) : "";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-card border border-line bg-surface p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: SPECIES[battle.speciesId].art,
									alt: "",
									className: "h-16 w-16 object-contain"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-2xl leading-none font-semibold",
										children: battle.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-pretty text-muted",
										children: battle.blurb
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-extrabold text-gold",
									children: [
										"+",
										battle.cash,
										" cash"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-muted",
									children: [
										" ",
										"· foe ",
										foe.hp,
										" hp · ",
										foe.atk,
										" atk",
										battle.unlock ? ` · unlocks ${SPECIES[battle.unlock].common}` : "",
										done ? " · cleared" : "",
										edge ? ` · ${edge}` : ""
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: locked || cooling,
								onClick: () => begin(id),
								className: "press mt-3 min-h-11 w-full rounded-full bg-threat font-extrabold text-threat-ink disabled:bg-surface-2 disabled:text-muted",
								children: locked ? `Need a level ${battle.minLevel} animal` : cooling ? `Wait ${formatWait(wait)}` : `Send ${fighter.name}`
							})
						]
					}, id);
				})
			})
		]
	});
}
function Health({ name, hp, max, mine }) {
	const pct = max <= 0 ? 0 : Math.max(0, Math.min(100, hp / max * 100));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-1 flex items-baseline justify-between gap-3 text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-extrabold",
			children: name
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "tabular-nums text-muted",
			children: [
				hp,
				"/",
				max
			]
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-2 overflow-hidden rounded-full bg-bg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `h-full ${mine ? "bg-gold" : "bg-threat"}`,
			style: { width: `${pct}%` }
		})
	})] });
}
function MoveButton({ label, onClick, disabled }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		disabled,
		className: "press min-h-12 rounded-full bg-gold font-extrabold text-gold-ink disabled:bg-surface-2 disabled:text-muted",
		children: label
	});
}
function label(move, name, amount) {
	if (move === "guard") return `${name} guards and answers for ${amount}.`;
	if (move === "lunge") return `${name} lunges for ${amount}.`;
	return `${name} strikes for ${amount}.`;
}
function DailyModal() {
	const hydrated = useGame((s) => s.hydrated);
	const seenIntro = useGame((s) => s.seenIntro);
	const open = useGame((s) => s.dailyOpen);
	const lastClaim = useGame((s) => s.lastClaim);
	const dailyIndex = useGame((s) => s.dailyIndex);
	const closeDaily = useGame((s) => s.closeDaily);
	const claimDaily = useGame((s) => s.claimDaily);
	const save = useGame((s) => s.save);
	const [now, setNow] = (0, import_react.useState)(() => Date.now());
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const id = window.setInterval(() => setNow(Date.now()), 1e3);
		return () => window.clearInterval(id);
	}, [open]);
	if (!hydrated || !seenIntro || !open) return null;
	const view = dailyView(lastClaim, dailyIndex, now);
	const reward = DAILY[view.index];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-30 flex items-end justify-center bg-bg/75 sm:items-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "daily-title",
			className: "nav-pad w-full max-w-md rounded-t-card border border-line bg-surface px-5 pt-5 pb-6 sm:rounded-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-extrabold tracking-widest text-gold",
						children: "DAILY GIFT"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						id: "daily-title",
						className: "font-display text-3xl leading-none font-semibold",
						children: ["Day ", reward.day]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Close daily gift",
						onClick: closeDaily,
						className: "press grid size-11 place-items-center text-muted",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 font-display text-5xl leading-none font-semibold tabular-nums text-gold",
					children: formatClock(view.waitMs)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-muted",
					children: [view.canClaim ? "Ready. Claiming starts a 24 hour wait." : "Next gift unlocks when this hits zero.", view.broken ? " The streak reset." : ""]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-4 grid grid-cols-7 gap-1",
					children: DAILY.map((entry, index) => {
						const current = index === view.index;
						const done = !view.canClaim ? index < view.index : index < view.index;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: `flex min-h-16 flex-col items-center justify-center rounded-xl border px-0.5 text-center ${current ? "border-gold bg-gold/15" : "border-line bg-bg"} ${done ? "opacity-50" : ""}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] font-extrabold text-muted",
									children: ["D", entry.day]
								}),
								entry.kind === "dino" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: SPECIES.dawn.art,
									alt: "",
									className: "mt-1 h-6 w-6 object-contain"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 text-[10px] leading-tight font-extrabold",
									children: entry.kind === "cash" ? `${entry.amount}` : entry.amount
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[9px] font-extrabold text-muted",
									children: entry.kind === "dino" ? "Mythic" : entry.kind
								})
							]
						}, entry.day);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm text-pretty",
					children: [
						"Today: ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-extrabold",
							children: reward.label
						}),
						reward.kind === "dino" ? " — a limited feathered tyrant." : ".",
						" Miss two days and the week starts over."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: !view.canClaim,
					onClick: () => {
						unlockAudio();
						if (!claimDaily()) {
							sfxDeny();
							return;
						}
						sfxLevel();
						save();
					},
					className: "press mt-4 min-h-12 w-full rounded-full bg-gold font-extrabold text-gold-ink disabled:bg-surface-2 disabled:text-muted",
					children: view.canClaim ? `Claim ${reward.label}` : `Wait ${formatClock(view.waitMs)}`
				})
			]
		})
	});
}
var PACK_TONE = {
	brush: {
		paper: "#c4a574",
		band: "#f6efe4",
		ink: "#3f2c1c"
	},
	wild: {
		paper: "#3c6b4a",
		band: "#e7f2df",
		ink: "#102418"
	},
	apex: {
		paper: "#8a3030",
		band: "#f3d2a8",
		ink: "#2a1010"
	}
};
function ShopSheet({ onClose }) {
	const coins = useGame((s) => Math.floor(s.coins));
	const cash = useGame((s) => s.cash);
	const food = useGame((s) => s.food);
	const sealed = useGame((s) => s.sealed);
	const exchange = useGame((s) => s.exchange);
	const openDinoPack = useGame((s) => s.openDinoPack);
	const revealPack = useGame((s) => s.revealPack);
	const save = useGame((s) => s.save);
	const [shown, setShown] = (0, import_react.useState)(null);
	function trade(kind, count) {
		unlockAudio();
		if (!exchange(kind, count)) {
			sfxDeny();
			return;
		}
		sfxBuy();
		save();
	}
	function buyPack(id) {
		unlockAudio();
		if (!openDinoPack(id)) {
			sfxDeny();
			return;
		}
		sfxBuy();
		save();
	}
	function rip() {
		unlockAudio();
		const result = revealPack();
		if (!result) {
			sfxDeny();
			return;
		}
		sfxHatch();
		save();
		setShown(result);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-30 flex items-end justify-center bg-[#120e0a]/80 sm:items-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "shop-title",
			className: "nav-pad relative flex max-h-[92dvh] w-full max-w-md flex-col overflow-hidden rounded-t-[28px] border border-[#6b4a2e] bg-[#2a1c12] sm:rounded-[28px]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative shrink-0 overflow-hidden px-5 pt-4 pb-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute inset-x-0 top-0 flex h-3",
							children: Array.from({ length: 12 }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `h-full flex-1 ${index % 2 ? "bg-[#e6a23c]" : "bg-[#3caf7a]"}` }, index))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-0 top-3 h-2 bg-[#1a120c]" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] font-extrabold tracking-[0.28em] text-[#e6a23c]",
								children: "EST. RANCH GOODS"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "shop-title",
								className: "font-display text-4xl leading-none font-semibold text-[#f6efe4]",
								children: "Trading Post"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Close shop",
								onClick: onClose,
								className: "press grid size-11 place-items-center rounded-full bg-[#1a120c] text-[#f6efe4]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-pretty text-[#d7c4a2]",
							children: "A timber counter. The post keeps a cut, so trading in a circle loses money."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-h-0 flex-1 overflow-y-auto bg-[#3a2a1c] px-4 pt-4 pb-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-3 gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Purse, {
									label: "coins",
									value: formatCoins(coins),
									icon: "/icons/coin.png"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Purse, {
									label: "cash",
									value: formatCoins(cash),
									icon: "/icons/cash.png"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Purse, {
									label: "food",
									value: formatCoins(food),
									icon: "/icons/food.png"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 rounded-2xl border-4 border-[#5a3a24] bg-[#24180f] p-3 shadow-[inset_0_8px_0_#1a120c]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-extrabold tracking-widest text-[#e6a23c]",
								children: "COUNTER"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "mt-2 flex flex-col gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TradeRow, {
										title: `100 coins → 1 cash`,
										a: "1",
										b: "10",
										disabledA: coins < 100,
										disabledB: coins < 1e3,
										onA: () => trade("coinsToCash", 1),
										onB: () => trade("coinsToCash", 10)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TradeRow, {
										title: `1 cash → 70 coins`,
										a: "1",
										b: "10",
										disabledA: cash < 1,
										disabledB: cash < 10,
										onA: () => trade("cashToCoins", 1),
										onB: () => trade("cashToCoins", 10)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TradeRow, {
										title: "2 cash → 100 food",
										a: "2 cash",
										b: "10 cash",
										disabledA: cash < 2,
										disabledB: cash < 10,
										onA: () => trade("cashToFood", 2),
										onB: () => trade("cashToFood", 10)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TradeRow, {
										title: `80 food → 1 cash`,
										a: "1",
										b: "10",
										disabledA: food < 80,
										disabledB: food < 800,
										onA: () => trade("foodToCash", 1),
										onB: () => trade("foodToCash", 10)
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 rounded-2xl border-4 border-[#5a3a24] bg-[#4a3424] p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-extrabold tracking-widest text-[#f6efe4]",
									children: "SHELF · PACKS"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-pretty text-[#e7d3b4]",
									children: "Odds are on the crate. Buying puts a sealed pack in your hands. Tap it to open."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-3 flex flex-col gap-3",
									children: PACK_LIST.map((id) => {
										const pack = DINO_PACKS[id];
										const tone = PACK_TONE[id];
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "rounded-2xl bg-[#24180f] p-3",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex gap-3",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crate, {
														tone,
														name: pack.name
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0 flex-1",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "font-display text-2xl leading-none font-semibold text-[#f6efe4]",
																children: pack.name
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "mt-1 text-sm text-pretty text-[#d7c4a2]",
																children: pack.blurb
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "mt-2 flex items-center gap-1 text-sm font-extrabold text-[#9fe0c0]",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
																		src: "/icons/cash.png",
																		alt: "",
																		className: "size-4 object-contain"
																	}),
																	formatCoins(pack.cost),
																	" cash"
																]
															})
														]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
													className: "mt-3 flex flex-col gap-1",
													children: pack.odds.map((odd) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
														className: "flex items-center gap-2 text-xs text-[#f6efe4]",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "w-[7.2rem] truncate",
																children: [
																	SPECIES[odd.id].common,
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																		className: "text-[#d7c4a2]",
																		children: " · "
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RarityName, { id: odd.id })
																]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "h-1.5 flex-1 overflow-hidden rounded-full bg-[#1a120c]",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "block h-full rounded-full bg-[#e6a23c]",
																	style: { width: `${Math.max(odd.p, 1.5)}%` }
																})
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "w-10 text-right font-extrabold tabular-nums",
																children: [odd.p, "%"]
															})
														]
													}, odd.id))
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: Boolean(sealed) || cash < pack.cost,
													onClick: () => buyPack(id),
													className: "press mt-3 min-h-11 w-full rounded-full bg-[#e6a23c] font-extrabold text-[#1c1712] disabled:bg-[#3a2a1c] disabled:text-[#8a7560]",
													children: sealed ? "Open the pack you are holding" : cash < pack.cost ? `Need ${formatCoins(pack.cost - cash)} cash` : "Buy sealed pack"
												})
											]
										}, id);
									})
								})
							]
						})
					]
				}),
				sealed && !shown ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SealedPack, {
					packId: sealed.packId,
					onOpen: rip
				}) : null,
				shown ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 z-10 flex items-end justify-center bg-[#120e0a]/80 sm:items-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PullCard, {
						pull: shown,
						onClose: () => setShown(null)
					})
				}) : null
			]
		})
	});
}
function Purse({ label, value, icon }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-[#6b4a2e] bg-[#24180f] px-2 py-2 text-center text-[#f6efe4]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: icon,
				alt: "",
				className: "mx-auto size-6 object-contain"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 truncate text-sm font-extrabold tabular-nums",
				children: value
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "sr-only",
				children: label
			})
		]
	});
}
function TradeRow({ title, a, b, disabledA, disabledB, onA, onB }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "flex items-center gap-2 rounded-xl bg-[#3a2a1c] px-2 py-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "min-w-0 flex-1 text-sm font-extrabold text-[#f6efe4]",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: disabledA,
				onClick: onA,
				className: "press min-h-11 min-w-11 rounded-full border border-[#c4a574] px-3 text-sm font-extrabold text-[#f6efe4] disabled:text-[#8a7560]",
				children: a
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: disabledB,
				onClick: onB,
				className: "press min-h-11 rounded-full bg-[#e6a23c] px-3 text-sm font-extrabold text-[#1c1712] disabled:bg-[#3a2a1c] disabled:text-[#8a7560]",
				children: b
			})
		]
	});
}
function Crate({ tone, name }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative h-24 w-16 shrink-0 rounded-lg shadow-[0_6px_0_#1a120c]",
		style: { background: tone.paper },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute inset-x-0 top-1/2 h-3 -translate-y-1/2",
				style: { background: tone.band }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute top-0 bottom-0 left-1/2 w-3 -translate-x-1/2",
				style: { background: tone.band }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute inset-x-1 bottom-1 text-center text-[8px] font-extrabold tracking-wide",
				style: { color: tone.ink },
				children: name.split(" ")[0]
			})
		]
	});
}
function SealedPack({ packId, onOpen }) {
	const tone = PACK_TONE[packId];
	const pack = DINO_PACKS[packId];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "absolute inset-0 z-10 flex items-center justify-center bg-[#120e0a]/88 px-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: onOpen,
			className: "press flex flex-col items-center",
			"aria-label": `Open the ${pack.name}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "relative block h-72 w-48 rounded-3xl shadow-[0_18px_0_#1a120c]",
				style: { background: tone.paper },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "absolute inset-x-0 top-1/2 h-8 -translate-y-1/2",
						style: { background: tone.band }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "absolute top-0 bottom-0 left-1/2 w-8 -translate-x-1/2",
						style: { background: tone.band }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "absolute inset-x-4 top-8 text-center font-display text-3xl leading-none font-semibold",
						style: { color: tone.ink },
						children: pack.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "absolute inset-x-6 bottom-8 rounded-full px-2 py-2 text-center text-sm font-extrabold",
						style: {
							background: tone.ink,
							color: tone.band
						},
						children: "Tap to open"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-4 text-sm font-extrabold text-[#f6efe4]",
				children: "The odds were on the shelf. This one is still sealed."
			})]
		})
	});
}
function PullCard({ pull, onClose }) {
	const species = SPECIES[pull.speciesId];
	const where = pull.where === "pen" ? "It took a pen." : pull.where === "storage" ? "It went to storage." : "It is waiting at the gate.";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full max-w-sm rounded-t-[28px] border border-[#6b4a2e] bg-[#2a1c12] px-5 py-6 text-[#f6efe4] sm:rounded-[28px]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-extrabold tracking-widest text-[#e6a23c]",
				children: RARITY_OF[pull.speciesId].toUpperCase()
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: species.art,
				alt: "",
				className: "mx-auto mt-3 h-44 w-full object-contain"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-2 text-center font-display text-3xl leading-none font-semibold",
				children: species.common
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-center text-sm text-[#d7c4a2]",
				children: where
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onClose,
				className: "press mt-4 min-h-11 w-full rounded-full bg-[#e6a23c] font-extrabold text-[#1c1712]",
				children: "Keep it"
			})
		]
	});
}
function DinoJump({ onClose }) {
	const cash = useGame((s) => s.cash);
	const startJump = useGame((s) => s.startJump);
	const bankJumpCash = useGame((s) => s.bankJumpCash);
	const endJump = useGame((s) => s.endJump);
	const save = useGame((s) => s.save);
	const canvasRef = (0, import_react.useRef)(null);
	const [phase, setPhase] = (0, import_react.useState)("ready");
	const [cleared, setCleared] = (0, import_react.useState)(0);
	const [earned, setEarned] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		if (phase !== "run") return;
		const canvas = canvasRef.current;
		const ctx = canvas?.getContext("2d");
		if (!canvas || !ctx) return;
		const sprite = new Image();
		sprite.src = "/dinos/pip.png";
		const width = 640;
		const height = 280;
		const ground = 214;
		let y = 150;
		let vy = 0;
		let speed = 240;
		let passed = 0;
		let earnedNow = 0;
		let alive = true;
		let wantJump = false;
		const obs = [];
		let gap = 320;
		let last = performance.now();
		let frame = 0;
		const jump = () => {
			wantJump = true;
		};
		const onKey = (event) => {
			if (event.key === " " || event.key === "ArrowUp") {
				event.preventDefault();
				jump();
			}
		};
		window.addEventListener("keydown", onKey);
		const step = (now) => {
			const dt = Math.min(.032, (now - last) / 1e3);
			last = now;
			if (wantJump && y >= 149.5) {
				vy = -620;
				wantJump = false;
			} else wantJump = false;
			vy += 1750 * dt;
			y += vy * dt;
			if (y > 150) {
				y = 150;
				vy = 0;
			}
			speed = Math.min(520, 240 + passed * 12);
			if (obs.length === 0 || obs[obs.length - 1].x < width - gap) {
				obs.push({
					x: 648,
					w: 16 + Math.random() * 18,
					h: 32 + Math.random() * 36,
					passed: false
				});
				gap = Math.max(200, 340 - passed * 3 + Math.random() * 80);
			}
			for (const item of obs) item.x -= speed * dt;
			while (obs.length && obs[0].x + obs[0].w < -20) obs.shift();
			const dx = 78;
			const dy = y + 8;
			const dh = 48;
			for (const item of obs) {
				const ox = item.x + 4;
				const oy = ground - item.h;
				const ow = item.w - 6;
				const oh = item.h;
				if (dx < ox + ow && 114 > ox && dy < oy + oh && dy + dh > oy) {
					alive = false;
					sfxHit();
				}
				if (!item.passed && item.x + item.w < 78) {
					item.passed = true;
					passed += 1;
					if (passed % 3 === 0) {
						const gain = bankJumpCash(1);
						if (gain > 0) {
							earnedNow += gain;
							sfxWin();
						}
					}
					setCleared(passed);
					setEarned(earnedNow);
				}
			}
			ctx.clearRect(0, 0, width, height);
			const sky = ctx.createLinearGradient(0, 0, 0, height);
			sky.addColorStop(0, "#1a2a22");
			sky.addColorStop(1, "#3d4a32");
			ctx.fillStyle = sky;
			ctx.fillRect(0, 0, width, height);
			ctx.fillStyle = "#2a4a30";
			ctx.fillRect(0, ground, width, 66);
			ctx.fillStyle = "#d7b56a";
			ctx.fillRect(0, ground, width, 4);
			for (const item of obs) {
				ctx.fillStyle = "#234a2c";
				ctx.fillRect(item.x, ground - item.h, item.w, item.h);
				ctx.fillStyle = "#3a6e3e";
				ctx.fillRect(item.x - 6, ground - item.h + 6, item.w * .45, 6);
				ctx.fillRect(item.x + item.w * .4, ground - item.h + 16, item.w * .4, 6);
			}
			if (sprite.complete && sprite.naturalWidth > 0) ctx.drawImage(sprite, 64, y, 56, 64);
			else {
				ctx.fillStyle = "#e6a23c";
				ctx.fillRect(70, y, 40, 50);
			}
			ctx.fillStyle = "#f6efe4";
			ctx.font = "700 22px sans-serif";
			ctx.fillText(`${passed}`, 24, 36);
			ctx.font = "700 16px sans-serif";
			ctx.fillText(`${earnedNow}/12 cash`, 24, 58);
			if (alive) frame = requestAnimationFrame(step);
			else {
				endJump();
				save();
				setPhase("dead");
			}
		};
		frame = requestAnimationFrame(step);
		canvas.onclick = jump;
		return () => {
			alive = false;
			cancelAnimationFrame(frame);
			window.removeEventListener("keydown", onKey);
		};
	}, [
		phase,
		bankJumpCash,
		endJump,
		save
	]);
	function begin() {
		unlockAudio();
		if (!startJump()) {
			sfxDeny();
			return;
		}
		sfxBuy();
		save();
		setCleared(0);
		setEarned(0);
		setPhase("run");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-30 flex flex-col bg-[#121610] text-[#f6efe4]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "safe-top flex items-center justify-between px-4 pt-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-extrabold tracking-widest text-gold",
					children: "DINO JUMP"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl leading-none font-semibold",
					children: "Clear the ferns"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Close jump game",
					onClick: () => {
						endJump();
						save();
						onClose();
					},
					className: "press grid size-11 place-items-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "px-4 pt-2 text-sm text-pretty text-[#d7cbb8]",
				children: [
					"Tap or press space. ",
					5,
					" cash to run. One cash every three clears, capped at ",
					12,
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-4 mt-3 overflow-hidden rounded-card border border-[#3d3428] bg-[#1d3a28]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
					ref: canvasRef,
					width: 640,
					height: 280,
					className: "h-auto w-full touch-none"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 pt-3 text-sm font-extrabold tabular-nums",
				children: [
					"Cleared ",
					cleared,
					" · picked up ",
					earned,
					" cash · purse ",
					cash
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-auto nav-pad grid grid-cols-2 gap-2 px-4 pb-4",
				children: phase === "run" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => canvasRef.current?.click(),
					className: "press col-span-2 min-h-14 rounded-full bg-gold text-lg font-extrabold text-gold-ink",
					children: "Jump"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: cash < 5,
					onClick: begin,
					className: "press col-span-2 min-h-14 rounded-full bg-fern text-lg font-extrabold text-fern-ink disabled:bg-surface disabled:text-muted",
					children: phase === "dead" ? `Run again · 5 cash` : cash < 5 ? `Need 5 cash` : `Start · 5 cash`
				})
			})
		]
	});
}
var SLICE = [
	"#e6a23c",
	"#e07a5a",
	"#3caf7a",
	"#f6efe4",
	"#7eb6e6",
	"#c49be0",
	"#d7b56a",
	"#7ec8c4"
];
function ArcadeSheet({ onClose }) {
	const [jump, setJump] = (0, import_react.useState)(false);
	if (jump) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DinoJump, { onClose: () => setJump(false) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-30 flex items-end justify-center bg-[#07060d]/80 sm:items-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "arcade-title",
			className: "nav-pad max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-t-[28px] border-4 border-[#3a2a55] bg-[#161022] px-4 pt-4 pb-6 sm:rounded-[28px]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-[#2a1848] px-3 py-3 shadow-[inset_0_-8px_0_#100818]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-2 flex justify-between px-1",
						children: Array.from({ length: 10 }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `size-3 rounded-full ${index % 2 ? "bg-[#e6a23c]" : "bg-[#f3b6c8]"} shadow-[0_0_8px_currentColor]` }, index))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] font-extrabold tracking-[0.28em] text-[#f3b6c8]",
							children: "OPEN ALL NIGHT"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "arcade-title",
							className: "font-display text-4xl leading-none font-semibold text-[#f6efe4]",
							children: "Arcade"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Close arcade",
							onClick: onClose,
							className: "press grid size-11 place-items-center rounded-full bg-[#100818] text-[#f6efe4]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wheel, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 overflow-hidden rounded-2xl border-4 border-[#241818] bg-[#1a120c]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between bg-[#3a2420] px-3 py-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-2xl leading-none font-semibold text-[#f6efe4]",
								children: "Fern Run"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "rounded-full bg-[#e6a23c] px-2 py-1 text-[10px] font-extrabold text-[#1c1712]",
								children: [5, " CASH"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative h-24 bg-gradient-to-b from-[#243044] to-[#1d3a28]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-3 left-6 h-10 w-8 rounded-t-full bg-[#f6efe4]" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute right-10 bottom-3 h-8 w-3 bg-[#2f6a38]" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute right-16 bottom-3 h-12 w-3 bg-[#245832]" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-x-0 bottom-0 h-3 bg-[#6b4a2e]" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-3 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-pretty text-[#d7c4a2]",
								children: [
									"A cabinet on the floor. ",
									5,
									" cash to start. One cash every three clears, and it stops paying at ",
									12,
									"."
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setJump(true),
								className: "press mt-3 min-h-11 w-full rounded-full bg-[#e6a23c] font-extrabold text-[#1c1712]",
								children: "Insert cash"
							})]
						})
					]
				})
			]
		})
	});
}
function Wheel() {
	const wheelAt = useGame((s) => s.wheelAt);
	const spinWheel = useGame((s) => s.spinWheel);
	const save = useGame((s) => s.save);
	const [now, setNow] = (0, import_react.useState)(() => Date.now());
	const [spin, setSpin] = (0, import_react.useState)(0);
	const [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const id = window.setInterval(() => setNow(Date.now()), 1e3);
		return () => window.clearInterval(id);
	}, []);
	const left = Math.max(0, wheelAt + DAY_MS - now);
	const ready = wheelAt <= 0 || left <= 0;
	const slices = (0, import_react.useMemo)(() => wheelSlices(), []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4 rounded-2xl border-4 border-[#3a2a55] bg-[#100818] p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-2xl leading-none font-semibold text-[#f6efe4]",
					children: "Prize wheel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs font-extrabold text-[#f3b6c8]",
					children: "1 spin a day"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto mt-3 size-[280px]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute top-0 left-1/2 z-10 -translate-x-1/2 border-x-[10px] border-t-[16px] border-x-transparent border-t-[#e6a23c]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
					viewBox: "0 0 280 280",
					className: "size-full drop-shadow-[0_10px_0_#07060d]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
						style: {
							transform: `rotate(${spin}deg)`,
							transformOrigin: "140px 140px",
							transition: busy ? "transform 3.8s cubic-bezier(0.12, 0.7, 0.08, 1)" : "none"
						},
						children: [slices.map((slice) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: slice.d,
							fill: slice.fill,
							stroke: "#161022",
							strokeWidth: "2"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("text", {
							x: slice.x,
							y: slice.y,
							fill: slice.ink,
							fontSize: "11",
							fontWeight: "800",
							textAnchor: "middle",
							transform: `rotate(${slice.rot}, ${slice.x}, ${slice.y})`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tspan", {
								x: slice.x,
								dy: "-2",
								children: slice.top
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tspan", {
								x: slice.x,
								dy: "12",
								children: slice.bottom
							})]
						})] }, slice.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: "140",
							cy: "140",
							r: "22",
							fill: "#161022",
							stroke: "#e6a23c",
							strokeWidth: "4"
						})]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: !ready || busy,
				onClick: () => {
					unlockAudio();
					const spun = spinWheel();
					if (!spun) {
						sfxDeny();
						return;
					}
					sfxBuy();
					save();
					const center = spun.index * 45 + 22.5;
					setBusy(true);
					setSpin((value) => value + 2160 + (360 - center - value % 360 + 360) % 360);
					window.setTimeout(() => {
						sfxWin();
						setBusy(false);
					}, 3900);
				},
				className: "press mt-3 min-h-12 w-full rounded-full bg-[#e6a23c] font-extrabold text-[#1c1712] disabled:bg-[#2a1848] disabled:text-[#8a7aa0]",
				children: busy ? "Spinning" : ready ? "Spin the wheel" : `Next spin ${formatClock(left)}`
			})
		]
	});
}
function wheelSlices() {
	const cx = 140;
	const cy = 140;
	const r = 132;
	return WHEEL.map((prize, index) => {
		const a0 = (index * 45 - 90) * Math.PI / 180;
		const a1 = ((index + 1) * 45 - 90) * Math.PI / 180;
		const x0 = cx + r * Math.cos(a0);
		const y0 = cy + r * Math.sin(a0);
		const x1 = cx + r * Math.cos(a1);
		const y1 = cy + r * Math.sin(a1);
		const mid = ((index + .5) * 45 - 90) * Math.PI / 180;
		const [top, ...rest] = prize.label.split(" ");
		return {
			id: prize.id,
			d: `M ${cx} ${cy} L ${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1} Z`,
			fill: SLICE[index],
			ink: index === 3 || index === 6 || index === 7 ? "#1c1712" : "#1c1712",
			x: cx + r * .64 * Math.cos(mid),
			y: cy + r * .64 * Math.sin(mid),
			rot: (index + .5) * 45,
			top,
			bottom: rest.join(" ") || "prize"
		};
	});
}
function BarnSheet({ onClose }) {
	const dinos = useGame((s) => s.dinos);
	const stored = useGame((s) => s.stored);
	const breed = useGame((s) => s.breed);
	const cash = useGame((s) => s.cash);
	const startBreed = useGame((s) => s.startBreed);
	const skipBreed = useGame((s) => s.skipBreed);
	const save = useGame((s) => s.save);
	const herd = [...dinos, ...stored];
	const recipes = SPECIES_ORDER.filter((id) => SPECIES[id].mutant);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-30 flex items-end justify-center bg-[#120e0a]/80 sm:items-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "barn-title",
			className: "nav-pad flex max-h-[92dvh] w-full max-w-md flex-col overflow-hidden rounded-t-[28px] border-4 border-[#6b4428] bg-[#24180f] sm:rounded-[28px]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3 px-4 pt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] font-extrabold tracking-[0.28em] text-[#e6a23c]",
						children: "HAY AND HEAT"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: "barn-title",
						className: "font-display text-4xl leading-none font-semibold text-[#f6efe4]",
						children: "Breeding barn"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Close the barn",
						onClick: onClose,
						className: "press grid size-11 place-items-center rounded-full bg-[#1a120c] text-[#f6efe4]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-4 pt-2 text-sm text-pretty text-[#d7c4a2]",
					children: "Pair two different kinds. They pace the barn, then come home with a mutant. Cash can finish the wait."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-h-0 flex-1 overflow-y-auto px-4 pt-3 pb-6",
					children: [breed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BreedingNow, {
						cash,
						onSkip: () => {
							unlockAudio();
							if (!skipBreed()) {
								sfxDeny();
								return;
							}
							sfxHatch();
							save();
						}
					}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 flex flex-col gap-3",
						children: recipes.map((id) => {
							const species = SPECIES[id];
							const parents = species.parents;
							if (!parents) return null;
							const left = herd.find((dino) => dino.speciesId === parents[0]);
							const right = herd.find((dino) => dino.speciesId === parents[1] && dino.id !== left?.id);
							const ready = Boolean(left && right) && !breed;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rounded-2xl border border-[#6b4a2e] bg-[#3a2a1c] p-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: SPECIES[parents[0]].art,
												alt: "",
												className: "h-14 w-14 object-contain"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm font-extrabold text-[#e6a23c]",
												children: "+"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: SPECIES[parents[1]].art,
												alt: "",
												className: "h-14 w-14 object-contain"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm font-extrabold text-[#e6a23c]",
												children: "→"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: species.art,
												alt: "",
												className: "h-14 w-14 object-contain"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 font-display text-2xl leading-none font-semibold text-[#f6efe4]",
										children: species.common
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 text-sm text-pretty text-[#d7c4a2]",
										children: [
											SPECIES[parents[0]].common,
											" with ",
											SPECIES[parents[1]].common,
											". ",
											Math.round((species.breedSeconds ?? 0) / 60),
											" min, or ",
											species.breedSkip,
											" cash to finish."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: !ready,
										onClick: () => {
											if (!left || !right) return;
											unlockAudio();
											if (!startBreed(left.id, right.id)) {
												sfxDeny();
												return;
											}
											sfxHatch();
											save();
										},
										className: "press mt-3 min-h-11 w-full rounded-full bg-[#3caf7a] font-extrabold text-[#102418] disabled:bg-[#24180f] disabled:text-[#8a7560]",
										children: breed ? "Barn is busy" : ready ? `Breed ${left?.name} and ${right?.name}` : "Need both parents on the ranch"
									})
								]
							}, id);
						})
					})]
				})
			]
		})
	});
}
function BreedingNow({ cash, onSkip }) {
	const breed = useGame((s) => s.breed);
	const [now, setNow] = (0, import_react.useState)(() => Date.now());
	(0, import_react.useEffect)(() => {
		const id = window.setInterval(() => setNow(Date.now()), 1e3);
		return () => window.clearInterval(id);
	}, []);
	if (!breed) return null;
	const species = SPECIES[breed.mutantId];
	const short = Math.max(0, breed.skip - cash);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-[#e6a23c] bg-[#1a120c] p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-display text-2xl leading-none font-semibold text-[#f6efe4]",
				children: ["Breeding · ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[#e6a23c] tabular-nums",
					children: formatRemain(breed.readyAt - now)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mt-3 h-28 overflow-hidden rounded-xl bg-[#3a2a1c]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Parent, {
					art: SPECIES[breed.parentA.speciesId].art,
					className: "fuse-sway-a left-6"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Parent, {
					art: SPECIES[breed.parentB.speciesId].art,
					className: "fuse-sway-b right-6"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-sm text-[#d7c4a2]",
				children: [
					breed.parentA.name,
					" and ",
					breed.parentB.name,
					" are making a ",
					species.common,
					". They are not minting coins."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: short > 0,
				onClick: onSkip,
				className: "press mt-3 min-h-11 w-full rounded-full bg-[#e6a23c] font-extrabold text-[#1c1712] disabled:bg-[#3a2a1c] disabled:text-[#8a7560]",
				children: short > 0 ? `Need ${short} more cash` : `Finish now · ${breed.skip} cash`
			})
		]
	});
}
function Parent({ art, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `absolute bottom-2 ${className}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: art,
			alt: "",
			className: "dino-bob h-24 w-24 object-contain"
		})
	});
}
function GoalsSheet({ onClose }) {
	const goalDay = useGame((s) => s.goalDay);
	const goalProg = useGame((s) => s.goalProg);
	const [now, setNow] = (0, import_react.useState)(() => Date.now());
	(0, import_react.useEffect)(() => {
		const id = window.setInterval(() => setNow(Date.now()), 1e3);
		return () => window.clearInterval(id);
	}, []);
	const fresh = goalDay === localDay(now);
	const doneCount = GOALS.filter((goal) => (fresh ? goalProg[goal.id] ?? 0 : 0) >= goal.need).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-30 flex items-end justify-center bg-bg/80 sm:items-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "goals-title",
			className: "nav-pad flex max-h-[88dvh] w-full max-w-md flex-col rounded-t-card border border-line bg-surface sm:rounded-card",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3 px-5 pt-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-extrabold tracking-widest text-gold",
						children: "TODAY"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: "goals-title",
						className: "font-display text-3xl leading-none font-semibold",
						children: "Daily goals"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-muted",
						children: [
							doneCount,
							"/10 paid · refreshes in ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-extrabold tabular-nums text-fg",
								children: formatClock(msUntilMidnight(now))
							})
						]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Close goals",
					onClick: onClose,
					className: "press grid size-11 place-items-center text-muted",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 min-h-0 flex-1 overflow-y-auto px-5 pb-6",
				children: GOALS.map((goal) => {
					const have = Math.min(goal.need, fresh ? goalProg[goal.id] ?? 0 : 0);
					const done = have >= goal.need;
					const reward = goal.kind === "coins" ? `${goal.amount} coins` : goal.kind === "cash" ? `${goal.amount} cash` : `${goal.amount} food`;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "mb-2 rounded-card border border-line bg-bg px-3 py-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-extrabold",
									children: goal.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted",
									children: goal.detail
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: `shrink-0 text-sm font-extrabold ${done ? "text-fern" : "text-gold"}`,
									children: done ? "Paid" : reward
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 h-2 overflow-hidden rounded-full bg-surface-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `h-full rounded-full ${done ? "bg-fern" : "bg-gold"}`,
									style: { width: `${have / goal.need * 100}%` }
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-xs font-extrabold text-muted tabular-nums",
								children: [
									have,
									"/",
									goal.need
								]
							})
						]
					}, goal.id);
				})
			})]
		})
	});
}
var wanted = "ranch";
var playing = null;
var master = null;
var source = null;
var buffers = /* @__PURE__ */ new Map();
function renderBuffer(ctx, mode) {
	const sr = 22050;
	const length = Math.floor(sr * (mode === "ranch" ? 16 : 8));
	const buffer = ctx.createBuffer(1, length, sr);
	const data = buffer.getChannelData(0);
	const beat = 60 / (mode === "ranch" ? 78 : 100);
	const melody = mode === "ranch" ? [
		293.66,
		349.23,
		440,
		523.25,
		440,
		349.23,
		329.63,
		293.66,
		261.63,
		293.66,
		349.23,
		392,
		349.23,
		329.63,
		293.66,
		261.63
	] : [
		293.66,
		261.63,
		220,
		196,
		220,
		261.63,
		174.61,
		196
	];
	const hook = [
		523.25,
		659.25,
		587.33,
		523.25
	];
	const pad = mode === "ranch" ? [
		73.42,
		110,
		146.83,
		174.61
	] : [
		55,
		82.41,
		110,
		130.81
	];
	let noise = 0;
	let peak = 1e-4;
	for (let i = 0; i < length; i += 1) {
		const t = i / sr;
		const step = Math.floor(t / beat) % melody.length;
		const lt = t % beat / beat;
		let sample = 0;
		for (const freq of pad) {
			sample += Math.sin(2 * Math.PI * freq * t) * .045;
			sample += Math.sin(2 * Math.PI * freq * 1.004 * t) * .02;
		}
		sample *= .72 + .28 * Math.sin(2 * Math.PI * .07 * t);
		const env = Math.sin(Math.min(1, lt * 1.4) * Math.PI) * Math.exp(-lt * (mode === "ranch" ? 1.35 : 2.1));
		sample += Math.sin(2 * Math.PI * melody[step] * t) * env * .08;
		if (mode === "ranch" && step % 2 === 0) {
			const hookNote = hook[step / 2 % hook.length];
			sample += Math.sin(2 * Math.PI * hookNote * t) * env * .035;
		}
		if (lt < .06) sample += Math.sin(2 * Math.PI * (mode === "ranch" ? 82 : 49) * t) * (1 - lt / .06) * (mode === "ranch" ? .05 : .1);
		const white = i * 17 % 1e3 / 500 - 1;
		noise += .035 * (white - noise);
		sample += noise * (mode === "ranch" ? .012 : .028);
		data[i] = sample;
		peak = Math.max(peak, Math.abs(sample));
	}
	const gain = .82 / peak;
	const fadeN = Math.floor(sr * .06);
	for (let i = 0; i < length; i += 1) {
		let fade = 1;
		if (i < fadeN) fade = i / fadeN;
		else if (i > length - fadeN) fade = (length - i) / fadeN;
		data[i] *= gain * fade;
	}
	return buffer;
}
function stop() {
	if (!source) return;
	try {
		source.stop();
	} catch {}
	source.disconnect();
	source = null;
	playing = null;
}
function syncMusic() {
	const { ctx, muted } = getAudio();
	if (!ctx || ctx.state !== "running" || muted) {
		stop();
		return;
	}
	if (!master) {
		master = ctx.createGain();
		master.gain.value = 1e-4;
		const filter = ctx.createBiquadFilter();
		filter.type = "lowpass";
		filter.frequency.value = 2400;
		master.connect(filter);
		filter.connect(ctx.destination);
	}
	if (playing === wanted && source) return;
	stop();
	let buffer = buffers.get(wanted);
	if (!buffer) {
		buffer = renderBuffer(ctx, wanted);
		buffers.set(wanted, buffer);
	}
	const node = ctx.createBufferSource();
	node.buffer = buffer;
	node.loop = true;
	node.connect(master);
	node.start();
	source = node;
	playing = wanted;
	const now = ctx.currentTime;
	master.gain.cancelScheduledValues(now);
	master.gain.setValueAtTime(1e-4, now);
	master.gain.exponentialRampToValueAtTime(wanted === "ranch" ? .11 : .09, now + .7);
}
function setMusicMode(mode) {
	wanted = mode;
	syncMusic();
}
if (typeof window !== "undefined") subscribeAudio(syncMusic);
function RanchApp() {
	const hydrate = useGame((s) => s.hydrate);
	const hydrated = useGame((s) => s.hydrated);
	const tick = useGame((s) => s.tick);
	const catchUp = useGame((s) => s.catchUp);
	const save = useGame((s) => s.save);
	const [tab, setTab] = (0, import_react.useState)("park");
	const [inFight, setInFight] = (0, import_react.useState)(false);
	const [focus, setFocus] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		hydrate();
	}, [hydrate]);
	(0, import_react.useEffect)(() => {
		if (!hydrated) return;
		setMusicMode(inFight ? "battle" : "ranch");
	}, [hydrated, inFight]);
	(0, import_react.useEffect)(() => {
		if (!hydrated) return;
		let frame = 0;
		let last = performance.now();
		let acc = 0;
		const loop = (now) => {
			const dt = Math.min(.1, (now - last) / 1e3);
			last = now;
			acc += dt;
			if (acc >= .25) {
				tick(acc);
				acc = 0;
			}
			frame = requestAnimationFrame(loop);
		};
		frame = requestAnimationFrame(loop);
		return () => cancelAnimationFrame(frame);
	}, [hydrated, tick]);
	(0, import_react.useEffect)(() => {
		if (!hydrated) return;
		const onVis = () => {
			if (document.visibilityState === "hidden") save();
			else {
				unlockAudio();
				catchUp();
			}
		};
		const onPointer = () => unlockAudio();
		document.addEventListener("visibilitychange", onVis);
		window.addEventListener("pagehide", save);
		window.addEventListener("pointerdown", onPointer);
		const id = window.setInterval(save, 4e3);
		return () => {
			document.removeEventListener("visibilitychange", onVis);
			window.removeEventListener("pagehide", save);
			window.removeEventListener("pointerdown", onPointer);
			window.clearInterval(id);
			save();
		};
	}, [
		hydrated,
		save,
		catchUp
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadScreen, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex h-dvh w-full flex-col overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfflineBanner, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToastBanner, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tutorial, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DailyModal, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative min-h-0 flex-1",
				children: [
					tab === "park" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Park, {
						onOpenPantry: () => setTab("pantry"),
						focus,
						onFocus: (id) => setFocus({
							id,
							n: Date.now()
						})
					}) : null,
					tab === "dinos" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DinoRoster, { onOpen: (id) => {
						setFocus({
							id,
							n: Date.now()
						});
						setTab("park");
					} }) : null,
					tab === "fight" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BattleView, {
						onOpenPark: () => setTab("park"),
						onFighting: setInFight
					}) : null,
					tab === "pantry" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full overflow-y-auto px-4 pb-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-auto max-w-md",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pantry, {})
						})
					}) : null,
					tab === "hatch" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full overflow-y-auto px-4 pb-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-auto max-w-md",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hatchery, { onHatched: () => {
								const id = useGame.getState().justHatchedId;
								if (id) setFocus({
									id,
									n: Date.now()
								});
								setTab("park");
							} })
						})
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabBar, {
				tab,
				setTab
			})
		]
	}) });
}
function Header() {
	const muted = useGame((s) => s.muted);
	const toggleMute = useGame((s) => s.toggleMute);
	const save = useGame((s) => s.save);
	const [askReset, setAskReset] = (0, import_react.useState)(false);
	const [goalsOpen, setGoalsOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setMuted(muted);
	}, [muted]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "safe-top shrink-0 bg-bg px-4 pt-3 pb-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-extrabold tracking-widest text-threat",
					children: "EXTINCT"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-[22px] leading-none font-semibold whitespace-nowrap",
					children: "Dino World"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-label": "Daily gift",
							onClick: () => useGame.getState().openDaily(),
							className: "press relative grid size-11 place-items-center rounded-full border border-line bg-surface text-fg",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "size-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GiftDot, {})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": muted,
							"aria-label": muted ? "Unmute" : "Mute",
							onClick: () => {
								toggleMute();
								save();
							},
							className: "press grid size-11 place-items-center rounded-full border border-line bg-surface text-fg",
							children: muted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Start a new ranch",
							onClick: () => setAskReset(true),
							className: "press grid size-11 place-items-center rounded-full border border-line bg-surface text-sm font-extrabold text-muted",
							children: "New"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 grid grid-cols-3 gap-1.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoinPill, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CashPill, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FoodPill, {})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RateLine, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoalsStrip, { onOpen: () => setGoalsOpen(true) }),
			askReset ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResetDialog, { onClose: () => setAskReset(false) }) : null,
			goalsOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoalsSheet, { onClose: () => setGoalsOpen(false) }) : null
		]
	});
}
function CoinPill() {
	const coins = useGame((s) => Math.floor(s.coins));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-11 items-center justify-center gap-1 rounded-full border border-line bg-surface px-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/icons/coin.png",
				alt: "",
				className: "size-5 shrink-0 object-contain"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "truncate font-extrabold text-gold tabular-nums",
				children: formatCoins(coins)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: "coins"
			})
		]
	});
}
function FoodPill() {
	const food = useGame((s) => s.food);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-11 items-center justify-center gap-1 rounded-full border border-line bg-surface px-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/icons/food.png",
				alt: "",
				className: "size-5 shrink-0 object-contain"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "truncate font-extrabold text-[#f0c9a2] tabular-nums",
				children: formatCoins(food)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: "food"
			})
		]
	});
}
function CashPill() {
	const cash = useGame((s) => s.cash);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-11 items-center justify-center gap-1 rounded-full border border-line bg-surface px-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/icons/cash.png",
				alt: "",
				className: "size-5 shrink-0 object-contain"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "truncate font-extrabold text-[#d7efe4] tabular-nums",
				children: formatCoins(cash)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: "cash"
			})
		]
	});
}
function GiftDot() {
	const lastClaim = useGame((s) => s.lastClaim);
	const dailyIndex = useGame((s) => s.dailyIndex);
	const [now, setNow] = (0, import_react.useState)(() => Date.now());
	(0, import_react.useEffect)(() => {
		const id = window.setInterval(() => setNow(Date.now()), 1e3);
		return () => window.clearInterval(id);
	}, []);
	if (!dailyView(lastClaim, dailyIndex, now).canClaim) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute top-2 right-2 size-2 rounded-full bg-gold",
		"aria-hidden": true
	});
}
function RateLine() {
	const rate = useGame((s) => totalCps(s.dinos));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "mt-1 text-center text-xs font-extrabold text-muted tabular-nums",
		children: [formatRate(rate), "/s from pens"]
	});
}
function GoalsStrip({ onOpen }) {
	const goalDay = useGame((s) => s.goalDay);
	const goalProg = useGame((s) => s.goalProg);
	const [now, setNow] = (0, import_react.useState)(() => Date.now());
	(0, import_react.useEffect)(() => {
		const id = window.setInterval(() => setNow(Date.now()), 1e3);
		return () => window.clearInterval(id);
	}, []);
	const fresh = goalDay === localDay(now);
	const done = GOALS.filter((goal) => (fresh ? goalProg[goal.id] ?? 0 : 0) >= goal.need).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: onOpen,
		className: "press mt-2 flex min-h-11 w-full items-center justify-between gap-2 rounded-full border border-line bg-surface px-3 text-xs font-extrabold",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
			"Daily goals · ",
			done,
			"/10"
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "tabular-nums text-muted",
			children: formatClock(msUntilMidnight(now))
		})]
	});
}
function OfflineBanner() {
	const amount = useGame((s) => s.offlineCoins);
	const capped = useGame((s) => s.offlineCapped);
	const dismiss = useGame((s) => s.dismissOffline);
	if (amount < 1) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-4 mb-3 flex items-start gap-2 rounded-card border border-line bg-surface-2 px-4 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "flex-1 text-sm text-pretty",
			children: [
				"While you were away the herd minted",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-extrabold text-gold tabular-nums",
					children: formatCoins(amount)
				}),
				" coins — a quarter of the usual rate",
				capped ? `, capped at ${formatCoins(AFK_COIN_CAP)}` : "",
				"."
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: dismiss,
			"aria-label": "Dismiss away earnings",
			className: "press grid size-11 shrink-0 place-items-center text-muted",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
		})]
	});
}
function ToastBanner() {
	const toast = useGame((s) => s.toast);
	const clearToast = useGame((s) => s.clearToast);
	const floaters = useGame((s) => s.floaters);
	const pruneFloaters = useGame((s) => s.pruneFloaters);
	(0, import_react.useEffect)(() => {
		if (!toast) return;
		const id = window.setTimeout(clearToast, 3600);
		return () => window.clearTimeout(id);
	}, [toast, clearToast]);
	(0, import_react.useEffect)(() => {
		if (floaters.length === 0) return;
		const id = window.setTimeout(pruneFloaters, 1e3);
		return () => window.clearTimeout(id);
	}, [floaters, pruneFloaters]);
	if (!toast) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "status",
		className: "mx-4 mb-3 rounded-card bg-fern px-4 py-3 text-fern-ink",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-xl leading-tight font-semibold text-balance",
			children: toast.title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm",
			children: toast.detail
		})]
	});
}
function Park({ onOpenPantry, focus, onFocus }) {
	const dinos = useGame((s) => s.dinos);
	const pens = useGame((s) => s.pens);
	const coins = useGame((s) => s.coins);
	const pending = useGame((s) => s.pending);
	const releasePending = useGame((s) => s.releasePending);
	const buyPen = useGame((s) => s.buyPen);
	const save = useGame((s) => s.save);
	const justHatchedId = useGame((s) => s.justHatchedId);
	const clearJustHatched = useGame((s) => s.clearJustHatched);
	const [selectedId, setSelectedId] = (0, import_react.useState)(null);
	const [fuseId, setFuseId] = (0, import_react.useState)(null);
	const [place, setPlace] = (0, import_react.useState)(null);
	const fuses = useGame((s) => s.fuses);
	const breed = useGame((s) => s.breed);
	const selected = dinos.find((dino) => dino.id === selectedId) ?? null;
	const fuse = fuses.find((job) => job.id === fuseId) ?? null;
	const onFocusRef = (0, import_react.useRef)(onFocus);
	onFocusRef.current = onFocus;
	(0, import_react.useEffect)(() => {
		if (focus) setSelectedId(focus.id);
	}, [focus]);
	(0, import_react.useEffect)(() => {
		if (selectedId && !dinos.some((dino) => dino.id === selectedId)) setSelectedId(dinos[0]?.id ?? null);
	}, [dinos, selectedId]);
	(0, import_react.useEffect)(() => {
		if (!justHatchedId) return;
		setSelectedId(justHatchedId);
		onFocusRef.current(justHatchedId);
		clearJustHatched();
	}, [justHatchedId, clearJustHatched]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IsoPark, {
				dinos,
				fuses,
				penCount: pens,
				selectedId,
				focus,
				canBuyPen: pens < 16 && coins >= 50,
				onSelect: (id) => {
					setFuseId(null);
					setSelectedId(id);
				},
				onSelectFuse: (id) => {
					setSelectedId(null);
					setFuseId(id);
				},
				onBuyPen: () => {
					unlockAudio();
					if (!buyPen()) {
						sfxDeny();
						return;
					}
					sfxBuy();
					save();
				},
				onOpenShop: () => setPlace("shop"),
				onOpenArcade: () => setPlace("arcade"),
				onOpenBarn: () => setPlace("barn"),
				breed
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-none absolute inset-x-0 bottom-3 z-10 px-3",
				children: [pending[0] ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pointer-events-auto mb-2 rounded-card border border-line bg-surface-2 px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-pretty",
						children: [
							SPECIES[pending[0]].common,
							" is waiting at the gate.",
							dinos.length + fuses.length >= pens ? " Free a pen or buy one for 50 coins." : ""
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: dinos.length + fuses.length >= pens,
						className: "press mt-3 min-h-11 rounded-full bg-gold px-4 font-extrabold text-gold-ink disabled:bg-surface disabled:text-muted",
						onClick: () => {
							if (releasePending()) save();
						},
						children: "Release it"
					})]
				}) : null, fuse ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FuseDock, { job: fuse }) : selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "pointer-events-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DinoCard, {
						dino: selected,
						index: 0,
						dock: true,
						onOpenPantry
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-card bg-bg/80 px-3 py-2 text-sm text-pretty text-fg",
					children: "Drag the park. The trading post, the arcade, and the breeding barn are on the lower grounds."
				})]
			}),
			place === "shop" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopSheet, { onClose: () => setPlace(null) }) : null,
			place === "arcade" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArcadeSheet, { onClose: () => setPlace(null) }) : null,
			place === "barn" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarnSheet, { onClose: () => setPlace(null) }) : null
		]
	});
}
function FuseDock({ job }) {
	const cash = useGame((s) => s.cash);
	const skipFuse = useGame((s) => s.skipFuse);
	const save = useGame((s) => s.save);
	const [now, setNow] = (0, import_react.useState)(() => Date.now());
	(0, import_react.useEffect)(() => {
		const id = window.setInterval(() => setNow(Date.now()), 1e3);
		return () => window.clearInterval(id);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pointer-events-auto rounded-card border border-line bg-surface/95 px-3 py-3 backdrop-blur",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-display text-2xl leading-none font-semibold",
				children: [
					job.name,
					" is fusing",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "ml-2 text-base text-gold tabular-nums",
						children: formatRemain(job.readyAt - now)
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-muted",
				children: [
					"Two ",
					SPECIES[job.speciesId].common,
					" pace the pen. They mint nothing until it finishes."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				disabled: cash < job.skip,
				onClick: () => {
					unlockAudio();
					if (!skipFuse(job.id)) {
						sfxDeny();
						return;
					}
					sfxBuy();
					save();
				},
				className: "press mt-3 min-h-11 w-full rounded-full bg-gold font-extrabold text-gold-ink disabled:bg-surface disabled:text-muted",
				children: [
					"Finish now · ",
					job.skip,
					" cash"
				]
			})
		]
	});
}
function TabBar({ tab, setTab }) {
	const needFood = useGame((s) => s.food === 0 && s.coins >= FOOD_PACKS.handful.cost);
	const canHatch = useGame((s) => {
		if (s.dinos.length + s.fuses.length >= s.pens) return false;
		return SPECIES_ORDER.some((id) => {
			const species = SPECIES[id];
			if ((species.mutant || species.limited) && !s.unlocked.includes(id)) return false;
			return s.cash >= species.hatchCost && s.coins >= (species.coinCost ?? 0);
		});
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		className: "nav-pad shrink-0 border-t border-line bg-surface",
		"aria-label": "Ranch",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto flex max-w-lg",
			children: [
				{
					id: "park",
					label: "Park",
					icon: Map$1,
					dot: false
				},
				{
					id: "dinos",
					label: "Dinosaurs",
					icon: Bone,
					dot: false
				},
				{
					id: "fight",
					label: "Fight",
					icon: Swords,
					dot: false
				},
				{
					id: "pantry",
					label: "Feed",
					icon: ShoppingBasket,
					dot: needFood && tab !== "pantry"
				},
				{
					id: "hatch",
					label: "Hatch",
					icon: Egg,
					dot: canHatch && tab !== "hatch"
				}
			].map((item) => {
				const Icon = item.icon;
				const active = tab === item.id;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"aria-current": active ? "page" : void 0,
					onClick: () => setTab(item.id),
					className: `press relative flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-[10px] font-extrabold ${active ? "text-gold" : "text-muted"}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							className: "size-5",
							"aria-hidden": true
						}),
						item.label,
						item.dot ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute top-2 right-6 size-2 rounded-full bg-gold",
							"aria-hidden": true
						}) : null
					]
				}, item.id);
			})
		})
	});
}
function Tutorial() {
	const hydrated = useGame((s) => s.hydrated);
	const seenIntro = useGame((s) => s.seenIntro);
	const dismissIntro = useGame((s) => s.dismissIntro);
	const save = useGame((s) => s.save);
	const [step, setStep] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		if (!hydrated || seenIntro) return;
		unlockAudio();
		sfxTutorial(step);
	}, [
		hydrated,
		seenIntro,
		step
	]);
	if (!hydrated || seenIntro) return null;
	const steps = [
		{
			kicker: "YOUR PARK",
			title: "Extinct Dino World",
			body: "Drag the grounds. Pinch or use All to see every pen. Tap a pen to feed it, store it, or sell it."
		},
		{
			kicker: "COINS AND FOOD",
			title: "Four bites a level",
			body: "Level 1 takes 1 food, four times. Level 2 takes 2 food, four times. Give one bite, or spend the whole stretch at once. Cash sits with the coins. The trading post swaps coins, cash, and food."
		},
		{
			kicker: "KINDS",
			title: "Fang, Herd, Hide",
			body: "Fang beats Herd, Herd beats Hide, Hide beats Fang. Cash hatches the regular herd. Giganotosaurus is a huge hunter on that list, not a mutant."
		},
		{
			kicker: "ROOM",
			title: "Sell, store, fuse",
			body: "Stored animals earn nothing. Sell for half their value in cash, and never more than the shop price, even after you feed them. Fuse two of the same kind at a wall: level 10 takes 10 minutes, then 20, 30, 40, and a perfected 50. Cash can finish a fuse early, and that skip is expensive. Both animals pace the pen until it finishes."
		},
		{
			kicker: "WAIT",
			title: "Fights and time away",
			body: `Arena waits grow from 3 seconds toward about 40 minutes. The barn breeds mutants you can buy later. Daily goals sit under your coins and refresh at midnight. Away pay is a quarter rate, capped at ${formatCoins(AFK_COIN_CAP)} coins.`
		}
	];
	const current = steps[step];
	const last = step === steps.length - 1;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-30 flex items-end justify-center bg-bg/70",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "nav-pad w-full max-w-md rounded-t-card border-t border-line bg-surface px-5 pt-6 pb-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-extrabold tracking-widest text-gold",
					children: current.kicker
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 font-display text-4xl leading-none font-semibold text-balance",
					children: current.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-pretty text-muted",
					children: current.body
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-xs font-extrabold tracking-widest text-muted",
					children: [
						step + 1,
						" / ",
						steps.length
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 grid grid-cols-2 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "press min-h-12 rounded-full border border-line font-extrabold",
						onClick: () => {
							unlockAudio();
							dismissIntro();
							save();
						},
						children: "Skip"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "press min-h-12 rounded-full bg-gold font-extrabold text-gold-ink",
						onClick: () => {
							unlockAudio();
							if (!last) {
								setStep(step + 1);
								return;
							}
							dismissIntro();
							save();
						},
						children: last ? "Enter the park" : "Next"
					})]
				})
			]
		})
	});
}
function ResetDialog({ onClose }) {
	const reset = useGame((s) => s.reset);
	(0, import_react.useEffect)(() => {
		const onKey = (event) => {
			if (event.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [onClose]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-40 flex items-end justify-center bg-bg/80 sm:items-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "reset-title",
			className: "w-full max-w-md rounded-t-card border border-line bg-surface px-5 py-6 sm:rounded-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "reset-title",
					className: "font-display text-3xl leading-none font-semibold text-balance",
					children: "Start a new ranch?"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-pretty text-muted",
					children: "This herd is released. You keep mute, and start again with one compsognathus, a little food, and a few coins."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 grid grid-cols-2 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "press min-h-11 rounded-full border border-line bg-surface-2 font-extrabold",
						children: "Keep playing"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							reset();
							onClose();
						},
						className: "press min-h-11 rounded-full bg-gold font-extrabold text-gold-ink",
						children: "Start over"
					})]
				})
			]
		})
	});
}
var SplitComponent = RanchApp;
export { SplitComponent as component };
