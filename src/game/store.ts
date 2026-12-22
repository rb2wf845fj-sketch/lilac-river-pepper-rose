import { create } from "zustand";
import {
  AFK_COIN_CAP,
  BATTLE_COOLDOWN_SEC,
  BATTLES,
  CASH_BUY_FOOD,
  CASH_SELL_COIN,
  COIN_BUY_CASH,
  DAILY,
  DAY_MS,
  DINO_PACKS,
  FOOD_CAP,
  FOOD_PACKS,
  FOOD_SELL_CASH,
  FUSE_GATES,
  GOALS,
  JUMP_CAP,
  JUMP_COST,
  MAX_LEVEL,
  MAX_PENS,
  MAX_STORED,
  OFFLINE_CAP_SEC,
  OFFLINE_RATE,
  PEN_COST,
  PEN_SPOTS,
  PLAIN_MAX,
  SAVE_VERSION,
  SECTIONS,
  SPECIES,
  START_PENS,
  asRank,
  cashForLevel,
  cpsFor,
  dailyView,
  findBreed,
  foodPerSection,
  formatCoins,
  formatRate,
  formatWait,
  fuseGate,
  isBattleId,
  isFoodPackId,
  isGoalId,
  isPackId,
  isSpeciesId,
  levelCap,
  localDay,
  nextName,
  openSpot,
  rankWord,
  releaseCash,
  rollPack,
  rollWheel,
  totalCps,
  type BattleId,
  type ExchangeKind,
  type FoodPackId,
  type FuseRank,
  type GoalId,
  type GrantWhere,
  type PackId,
  type SpeciesId,
  type WheelPrize,
} from "./balance";

const SAVE_KEY = "fern-fang-save";
const OLD_FOODS = ["berry", "fern", "fish", "roast", "feast"] as const;

export type FuseJob = {
  id: string;
  speciesId: SpeciesId;
  name: string;
  pen: number;
  readyAt: number;
  toLevel: number;
  toRank: FuseRank;
  skip: number;
};

export type BreedJob = {
  id: string;
  mutantId: SpeciesId;
  name: string;
  readyAt: number;
  skip: number;
  parentA: Dino;
  parentB: Dino;
};

export type SealedPack = { packId: PackId; speciesId: SpeciesId };

export type Dino = {
  id: string;
  speciesId: SpeciesId;
  name: string;
  level: number;
  xp: number;
  x: number;
  y: number;
  pen: number;
  fuseRank: FuseRank;
};

export type Floater = {
  id: number;
  dinoId: string;
  text: string;
  tone: "xp" | "cash";
  at: number;
};

export type Toast = {
  id: number;
  title: string;
  detail: string;
};

export type FeedResult =
  | { ok: false; reason: "empty" | "max" | "missing" }
  | { ok: true; leveled: boolean; cashGain: number; coinBonus: number; level: number };

type Persisted = {
  version: number;
  coins: number;
  cash: number;
  food: number;
  pens: number;
  dinos: Dino[];
  stored: Dino[];
  fuses: FuseJob[];
  breed: BreedJob | null;
  sealed: SealedPack | null;
  goalDay: string;
  goalProg: Partial<Record<GoalId, number>>;
  lastTick: number;
  seenIntro: boolean;
  muted: boolean;
  unlocked: SpeciesId[];
  cleared: BattleId[];
  pending: SpeciesId[];
  cooldowns: Partial<Record<BattleId, number>>;
  lastClaim: number;
  dailyIndex: number;
  wheelAt: number;
};

type GameState = {
  coins: number;
  cash: number;
  food: number;
  pens: number;
  dinos: Dino[];
  stored: Dino[];
  fuses: FuseJob[];
  breed: BreedJob | null;
  sealed: SealedPack | null;
  goalDay: string;
  goalProg: Partial<Record<GoalId, number>>;
  lastTick: number;
  seenIntro: boolean;
  muted: boolean;
  hydrated: boolean;
  offlineCoins: number;
  offlineCapped: boolean;
  toast: Toast | null;
  floaters: Floater[];
  justHatchedId: string | null;
  unlocked: SpeciesId[];
  cleared: BattleId[];
  pending: SpeciesId[];
  cooldowns: Partial<Record<BattleId, number>>;
  lastClaim: number;
  dailyIndex: number;
  wheelAt: number;
  dailyOpen: boolean;
  jumping: boolean;
  jumpEarned: number;
  hydrate: () => void;
  tick: (dt: number) => void;
  catchUp: () => void;
  save: () => void;
  dismissIntro: () => void;
  dismissOffline: () => void;
  clearToast: () => void;
  pruneFloaters: () => void;
  clearJustHatched: () => void;
  toggleMute: () => void;
  openDaily: () => void;
  closeDaily: () => void;
  claimDaily: () => boolean;
  exchange: (kind: ExchangeKind, count: number) => boolean;
  openDinoPack: (packId: PackId) => { speciesId: SpeciesId } | null;
  revealPack: () => { speciesId: SpeciesId; where: GrantWhere } | null;
  spinWheel: () => { index: number; prize: WheelPrize } | null;
  startJump: () => boolean;
  bankJumpCash: (amount: number) => number;
  noteJump: () => void;
  endJump: () => void;
  buyPack: (packId: FoodPackId) => boolean;
  buyPen: () => boolean;
  feed: (dinoId: string, sections?: number) => FeedResult;
  hatch: (speciesId: SpeciesId) => boolean;
  rename: (dinoId: string, raw: string) => void;
  moveDino: (dinoId: string, x: number, y: number) => void;
  storeDino: (dinoId: string) => boolean;
  restoreDino: (dinoId: string) => boolean;
  releaseDino: (dinoId: string) => boolean;
  fuseDino: (dinoId: string) => boolean;
  skipFuse: (fuseId: string) => boolean;
  startBreed: (aId: string, bId: string) => boolean;
  skipBreed: () => boolean;
  markBattle: (battleId: BattleId) => void;
  finishBattle: (battleId: BattleId) => { cash: number; unlocked: SpeciesId | null; queued: boolean; stored: boolean } | null;
  releasePending: () => boolean;
  reset: () => void;
};

let seq = 1;
const nextSeq = () => seq++;

function starterDino(): Dino {
  return { id: "starter-pip", speciesId: "pip", name: "Pip", level: 1, xp: 0, x: 46, y: 58, pen: 0, fuseRank: 0 };
}

function freshData() {
  return {
    coins: 40,
    cash: 0,
    food: 8,
    pens: START_PENS,
    dinos: [starterDino()],
    stored: [] as Dino[],
    fuses: [] as FuseJob[],
    breed: null as BreedJob | null,
    sealed: null as SealedPack | null,
    goalDay: localDay(),
    goalProg: {} as Partial<Record<GoalId, number>>,
    seenIntro: false,
    muted: false,
    unlocked: [] as SpeciesId[],
    cleared: [] as BattleId[],
    pending: [] as SpeciesId[],
    cooldowns: {} as Partial<Record<BattleId, number>>,
    lastClaim: 0,
    dailyIndex: 0,
    wheelAt: 0,
  };
}

function finite(n: unknown, fallback = 0): number {
  return typeof n === "number" && Number.isFinite(n) ? n : fallback;
}

function clampPct(n: number): number {
  if (!Number.isFinite(n)) return 50;
  return Math.max(4, Math.min(96, n));
}

function idList<T extends string>(value: unknown, check: (id: string) => id is T): T[] {
  if (!Array.isArray(value)) return [];
  const out: T[] = [];
  for (const item of value) {
    if (typeof item === "string" && check(item) && !out.includes(item)) out.push(item);
  }
  return out;
}

function readFood(data: { food?: unknown; foods?: unknown }): number {
  if (typeof data.food === "number") return Math.max(0, Math.min(FOOD_CAP, Math.floor(data.food)));
  let sum = 0;
  if (data.foods && typeof data.foods === "object") {
    const foods = data.foods as Record<string, unknown>;
    for (const id of OLD_FOODS) sum += Math.max(0, Math.floor(finite(foods[id], 0)));
  }
  return Math.min(FOOD_CAP, sum);
}

function readDino(entry: unknown, index: number, legacy: boolean): Dino | null {
  if (!entry || typeof entry !== "object") return null;
  const row = entry as Partial<Dino> & { fused?: boolean };
  if (typeof row.speciesId !== "string" || !isSpeciesId(row.speciesId)) return null;
  let level = Math.max(1, Math.min(MAX_LEVEL, Math.floor(finite(row.level, 1))));
  const fuseRank =
    typeof row.fuseRank === "number"
      ? asRank(row.fuseRank)
      : level > 40
        ? asRank(4)
        : level > 30
          ? asRank(3)
          : level > 20
            ? asRank(2)
            : row.fused || level > PLAIN_MAX
              ? asRank(1)
              : asRank(0);
  const cap = levelCap(fuseRank);
  level = Math.min(level, cap);
  const name = typeof row.name === "string" ? row.name.replace(/\s+/g, " ").trim().slice(0, 16) : "";
  const sections = legacy ? 0 : Math.floor(finite(row.xp, 0));
  return {
    id: typeof row.id === "string" && row.id ? row.id.slice(0, 64) : `dino-${index}`,
    speciesId: row.speciesId,
    name: name || SPECIES[row.speciesId].names[0],
    level,
    xp: level >= cap ? 0 : Math.max(0, Math.min(SECTIONS - 1, sections)),
    x: clampPct(finite(row.x, PEN_SPOTS[index % PEN_SPOTS.length].x)),
    y: clampPct(finite(row.y, PEN_SPOTS[index % PEN_SPOTS.length].y)),
    pen: Math.floor(finite(row.pen, -1)),
    fuseRank,
  };
}

function assignPens(dinos: Dino[], penCount: number, reserved: Set<number> = new Set()): Dino[] {
  const used = new Set<number>(reserved);
  const marked = dinos.map((dino) => {
    const pen = dino.pen >= 0 && dino.pen < penCount && !used.has(dino.pen) ? dino.pen : -1;
    if (pen >= 0) used.add(pen);
    return { ...dino, pen };
  });
  let next = 0;
  return marked.map((dino) => {
    if (dino.pen >= 0) return dino;
    while (used.has(next) || next < penCount && reserved.has(next)) next += 1;
    if (next >= penCount) return { ...dino, pen: -1 };
    used.add(next);
    const pen = next;
    next += 1;
    return { ...dino, pen };
  });
}

function openPen(dinos: Dino[], pens: number, fuses: FuseJob[] = [], breed: BreedJob | null = null): number | null {
  const used = new Set<number>();
  for (const dino of dinos) if (dino.pen >= 0) used.add(dino.pen);
  for (const job of fuses) used.add(job.pen);
  if (breed && breed.parentA.pen >= 0) used.add(breed.parentA.pen);
  if (breed && breed.parentB.pen >= 0) used.add(breed.parentB.pen);
  for (let pen = 0; pen < pens; pen += 1) if (!used.has(pen)) return pen;
  return null;
}

function herdNames(dinos: Dino[], stored: Dino[], speciesId: SpeciesId): string[] {
  return [...dinos, ...stored].filter((dino) => dino.speciesId === speciesId).map((dino) => dino.name);
}

function makeDino(speciesId: SpeciesId, dinos: Dino[], stored: Dino[], pen: number): Dino {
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
    fuseRank: 0,
  };
}

function readCooldowns(value: unknown): Partial<Record<BattleId, number>> {
  if (!value || typeof value !== "object") return {};
  const out: Partial<Record<BattleId, number>> = {};
  for (const [key, raw] of Object.entries(value as Record<string, unknown>)) {
    if (!isBattleId(key)) continue;
    const at = finite(raw, 0);
    if (at > 0) out[key] = at;
  }
  return out;
}

function readFuses(value: unknown, pens: number): FuseJob[] {
  if (!Array.isArray(value)) return [];
  const used = new Set<number>();
  const out: FuseJob[] = [];
  for (const entry of value) {
    if (!entry || typeof entry !== "object") continue;
    const row = entry as Partial<FuseJob>;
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
      toLevel: Math.max(1, Math.min(MAX_LEVEL, Math.floor(finite(row.toLevel, 11)))),
      toRank: asRank(finite(row.toRank, 1)),
      skip: Math.max(1, Math.floor(finite(row.skip, FUSE_GATES.find((gate) => gate.toRank === asRank(finite(row.toRank, 1)))?.skip ?? 20))),
    });
  }
  return out;
}

function readBreed(value: unknown): BreedJob | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Partial<BreedJob>;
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
    parentB,
  };
}

function readSealed(value: unknown): SealedPack | null {
  if (!value || typeof value !== "object") return null;
  const row = value as Partial<SealedPack>;
  if (typeof row.packId !== "string" || !isPackId(row.packId)) return null;
  if (typeof row.speciesId !== "string" || !isSpeciesId(row.speciesId)) return null;
  return { packId: row.packId, speciesId: row.speciesId };
}

function readGoals(value: unknown): Partial<Record<GoalId, number>> {
  if (!value || typeof value !== "object") return {};
  const out: Partial<Record<GoalId, number>> = {};
  for (const [key, raw] of Object.entries(value as Record<string, unknown>)) {
    if (!isGoalId(key)) continue;
    out[key] = Math.max(0, Math.floor(finite(raw, 0)));
  }
  return out;
}

function progressGoal(
  base: { goalDay: string; goalProg: Partial<Record<GoalId, number>>; cash: number; coins: number; food: number },
  id: GoalId,
  amount = 1,
) {
  const day = localDay();
  const prog = base.goalDay === day ? { ...base.goalProg } : {};
  const goal = GOALS.find((entry) => entry.id === id);
  if (!goal) return { goalDay: day, goalProg: prog, cash: base.cash, coins: base.coins, food: base.food, goalToast: null as Toast | null };
  const prev = prog[id] ?? 0;
  if (prev >= goal.need) return { goalDay: day, goalProg: prog, cash: base.cash, coins: base.coins, food: base.food, goalToast: null as Toast | null };
  const next = Math.min(goal.need, prev + amount);
  prog[id] = next;
  let cash = base.cash;
  let coins = base.coins;
  let food = base.food;
  let goalToast: Toast | null = null;
  if (prev < goal.need && next >= goal.need) {
    if (goal.kind === "cash") cash += goal.amount;
    if (goal.kind === "coins") coins += goal.amount;
    if (goal.kind === "food") food = Math.min(FOOD_CAP, food + goal.amount);
    goalToast = { id: nextSeq(), title: goal.name, detail: `Daily goal done. +${goal.amount} ${goal.kind}.` };
  }
  return { goalDay: day, goalProg: prog, cash, coins, food, goalToast };
}

function sanitize(raw: unknown): Persisted | null {
  if (!raw || typeof raw !== "object") return null;
  const data = raw as Partial<Persisted> & { foods?: unknown };
  if (data.version !== 1 && data.version !== 2 && data.version !== 3 && data.version !== 4 && data.version !== 5 && data.version !== 6) return null;
  const legacy = data.version < 4;

  const dinos: Dino[] = [];
  if (Array.isArray(data.dinos)) {
    for (const entry of data.dinos) {
      const dino = readDino(entry, dinos.length, legacy);
      if (dino) dinos.push(dino);
      if (dinos.length >= MAX_PENS) break;
    }
  }

  const stored: Dino[] = [];
  if (Array.isArray(data.stored)) {
    for (const entry of data.stored) {
      const dino = readDino(entry, stored.length, legacy);
      if (!dino) continue;
      stored.push({ ...dino, pen: -1 });
      if (stored.length >= MAX_STORED) break;
    }
  }

  let pens = Math.floor(finite(data.pens, START_PENS));
  if (!Number.isFinite(pens) || data.pens == null) pens = START_PENS;
  pens = Math.max(START_PENS, Math.min(MAX_PENS, pens));
  const fuses = readFuses(data.fuses, pens);
  const breed = readBreed(data.breed);
  const reserved = new Set(fuses.map((job) => job.pen));
  if (breed && breed.parentA.pen >= 0) reserved.add(breed.parentA.pen);
  if (breed && breed.parentB.pen >= 0) reserved.add(breed.parentB.pen);
  while (dinos.length > pens && stored.length < MAX_STORED) {
    const extra = dinos.pop();
    if (extra) stored.push({ ...extra, pen: -1 });
  }
  if (dinos.length > pens) dinos.length = pens;
  let penned = assignPens(dinos, pens, reserved).filter((dino) => dino.pen >= 0);
  for (const dino of assignPens(dinos, pens, reserved)) {
    if (dino.pen >= 0) continue;
    if (stored.length < MAX_STORED) stored.push({ ...dino, pen: -1 });
  }
  if (penned.length === 0 && stored.length === 0 && fuses.length === 0 && !breed) penned = [starterDino()];

  return {
    version: SAVE_VERSION,
    coins: Math.max(0, Math.min(1e15, finite(data.coins, 0))),
    cash: Math.max(0, Math.min(1e12, Math.floor(finite(data.cash, 0) + finite((data as { bux?: unknown }).bux, 0)))),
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
    wheelAt: Math.max(0, finite(data.wheelAt, 0)),
  };
}

function readSave(): Persisted | null {
  if (typeof localStorage === "undefined") return null;
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    return sanitize(JSON.parse(raw));
  } catch {
    return null;
  }
}

function writeSave(state: GameState) {
  if (typeof localStorage === "undefined") return;
  const payload: Persisted = {
    version: SAVE_VERSION,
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
    wheelAt: state.wheelAt,
  };
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
  } catch {
    // Storage can be blocked; the ranch keeps running in memory.
  }
}

function awayPay(dinos: Dino[], elapsed: number, extraRaw = 0) {
  const raw = totalCps(dinos) * elapsed * OFFLINE_RATE + extraRaw;
  const gain = Math.min(AFK_COIN_CAP, Math.max(0, raw));
  return { gain, capped: raw > AFK_COIN_CAP + 0.01 };
}

export function findFusePartner(dino: Dino, all: Dino[]): Dino | null {
  const gate = fuseGate(dino.fuseRank, dino.level);
  if (!gate) return null;
  return (
    all.find(
      (entry) =>
        entry.id !== dino.id &&
        entry.speciesId === dino.speciesId &&
        entry.fuseRank === dino.fuseRank &&
        entry.level === gate.fromLevel,
    ) ?? null
  );
}

function fuseAway(jobs: FuseJob[], last: number, now: number) {
  let raw = 0;
  for (const job of jobs) {
    if (job.readyAt > now) continue;
    const from = Math.max(job.readyAt, last);
    const sec = Math.min(OFFLINE_CAP_SEC, Math.max(0, (now - from) / 1000));
    raw += cpsFor(SPECIES[job.speciesId], job.toLevel) * sec * OFFLINE_RATE;
  }
  return raw;
}

function materialize(jobs: FuseJob[], dinos: Dino[], stored: Dino[], pens: number, busy: FuseJob[]) {
  let nextDinos = dinos;
  let nextStored = stored;
  let hatched: string | null = null;
  const kept: FuseJob[] = [];
  const done: FuseJob[] = [];
  for (const job of jobs) {
    const occupant = nextDinos.find((dino) => dino.pen === job.pen);
    if (occupant) {
      const others = nextDinos.filter((dino) => dino.id !== occupant.id);
      const free = openPen(others, pens, busy);
      if (free != null) nextDinos = nextDinos.map((dino) => (dino.id === occupant.id ? { ...dino, pen: free } : dino));
      else if (nextStored.length < MAX_STORED) {
        nextDinos = others;
        nextStored = [...nextStored, { ...occupant, pen: -1 }];
      } else {
        kept.push(job);
        continue;
      }
    }
    const spot = openSpot(nextDinos);
    const dino: Dino = {
      id: crypto.randomUUID(),
      speciesId: job.speciesId,
      name: job.name,
      level: job.toLevel,
      xp: 0,
      x: spot.x,
      y: spot.y,
      pen: job.pen,
      fuseRank: job.toRank,
    };
    nextDinos = [...nextDinos, dino];
    hatched = dino.id;
    done.push(job);
  }
  const toast: Toast | null = done.length
    ? {
        id: nextSeq(),
        title: done.length > 1 ? `${done.length} fusions finished` : `${done[done.length - 1].name} fused`,
        detail:
          done.length > 1
            ? "The pens settled. Those animals are minting again."
            : `Level ${done[0].toLevel} ${SPECIES[done[0].speciesId].common}. ${rankWord(done[0].toRank)}.`,
      }
    : null;
  return { dinos: nextDinos, stored: nextStored, hatched, toast, kept, done };
}

function settleFuses(fuses: FuseJob[], dinos: Dino[], stored: Dino[], pens: number, now: number) {
  const ready = fuses.filter((job) => job.readyAt <= now);
  const waiting = fuses.filter((job) => job.readyAt > now);
  if (ready.length === 0) return { fuses, dinos, stored, hatched: null as string | null, toast: null as Toast | null };
  const result = materialize(ready, dinos, stored, pens, waiting);
  return {
    fuses: [...waiting, ...result.kept],
    dinos: result.dinos,
    stored: result.stored,
    hatched: result.hatched,
    toast: result.toast,
  };
}

function putBack(dino: Dino, dinos: Dino[], stored: Dino[], pens: number, fuses: FuseJob[]) {
  const penFree =
    dino.pen >= 0 &&
    dino.pen < pens &&
    !dinos.some((entry) => entry.pen === dino.pen) &&
    !fuses.some((job) => job.pen === dino.pen);
  if (penFree) return { dinos: [...dinos, dino], stored };
  const pen = openPen(dinos, pens, fuses, null);
  if (pen != null) return { dinos: [...dinos, { ...dino, pen }], stored };
  return { dinos, stored: [...stored, { ...dino, pen: -1 }] };
}

function settleBreed(
  breed: BreedJob | null,
  dinos: Dino[],
  stored: Dino[],
  pens: number,
  fuses: FuseJob[],
  pending: SpeciesId[],
  now: number,
) {
  if (!breed || breed.readyAt > now) {
    return { breed, dinos, stored, pending, hatched: null as string | null, toast: null as Toast | null, unlock: null as SpeciesId | null };
  }
  const first = putBack(breed.parentA, dinos, stored, pens, fuses);
  const second = putBack(breed.parentB, first.dinos, first.stored, pens, fuses);
  const placed = grantAnimal(breed.mutantId, second.dinos, second.stored, pending, pens, fuses, null);
  const species = SPECIES[breed.mutantId];
  return {
    breed: null as BreedJob | null,
    dinos: placed.dinos,
    stored: placed.stored,
    pending: placed.pending,
    hatched: placed.justHatchedId,
    unlock: breed.mutantId,
    toast: {
      id: nextSeq(),
      title: species.common,
      detail: placed.where === "pen" ? "The barn finished. The mutant took a pen." : placed.where === "storage" ? "The barn finished. The mutant went to storage." : "The barn finished. The mutant is waiting at the gate.",
    } as Toast,
  };
}

function grantAnimal(
  speciesId: SpeciesId,
  dinos: Dino[],
  stored: Dino[],
  pending: SpeciesId[],
  pens: number,
  fuses: FuseJob[],
  breed: BreedJob | null = null,
) {
  const pen = openPen(dinos, pens, fuses, breed);
  if (pen != null) {
    const dino = makeDino(speciesId, dinos, stored, pen);
    return { dinos: [...dinos, dino], stored, pending, justHatchedId: dino.id, where: "pen" as const };
  }
  if (stored.length < MAX_STORED) {
    const dino = makeDino(speciesId, dinos, stored, -1);
    return { dinos, stored: [...stored, dino], pending, justHatchedId: null, where: "storage" as const };
  }
  return { dinos, stored, pending: [...pending, speciesId], justHatchedId: null, where: "gate" as const };
}

export const useGame = create<GameState>((set, get) => ({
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
      set({ hydrated: true, lastTick: now });
      return;
    }
    const last = Math.min(loaded.lastTick, now);
    const elapsed = Math.min(OFFLINE_CAP_SEC, Math.max(0, (now - last) / 1000));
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
      jumpEarned: 0,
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
      justHatchedId: bred.hatched ?? settled.hatched ?? state.justHatchedId,
    });
  },

  catchUp: () => {
    const state = get();
    if (!state.hydrated) return;
    const now = Date.now();
    const last = state.lastTick || now;
    const elapsed = Math.min(OFFLINE_CAP_SEC, Math.max(0, (now - last) / 1000));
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
        unlocked: bred.unlock && !state.unlocked.includes(bred.unlock) ? [...state.unlocked, bred.unlock] : state.unlocked,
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
      offlineCapped: elapsed >= 30 && away.gain >= 1 ? state.offlineCapped || away.capped : state.offlineCapped,
    });
  },

  save: () => writeSave(get()),

  dismissIntro: () => set({ seenIntro: true, dailyOpen: true }),
  dismissOffline: () => set({ offlineCoins: 0, offlineCapped: false }),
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
      detail =
        placed.where === "pen"
          ? "A mythic yutyrannus took a pen."
          : placed.where === "storage"
            ? "A mythic yutyrannus went to storage."
            : "A mythic yutyrannus is waiting at the gate.";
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
        detail: view.broken ? `The streak reset. ${detail}` : detail,
      },
    });
    return true;
  },

  exchange: (kind, count) => {
    const n = Math.max(1, Math.min(999, Math.floor(count)));
    const state = get();
    if (kind === "coinsToCash") {
      const cost = COIN_BUY_CASH * n;
      if (state.coins < cost) return false;
      set({ coins: state.coins - cost, cash: state.cash + n });
      return true;
    }
    if (kind === "cashToCoins") {
      if (state.cash < n) return false;
      set({ cash: state.cash - n, coins: state.coins + CASH_SELL_COIN * n });
      return true;
    }
    if (kind === "cashToFood") {
      if (state.cash < n) return false;
      set({ cash: state.cash - n, food: Math.min(FOOD_CAP, state.food + CASH_BUY_FOOD * n) });
      return true;
    }
    const cost = FOOD_SELL_CASH * n;
    if (state.food < cost) return false;
    set({ food: state.food - cost, cash: state.cash + n });
    return true;
  },

  openDinoPack: (packId) => {
    if (!isPackId(packId)) return null;
    const pack = DINO_PACKS[packId];
    const state = get();
    if (state.sealed || state.cash < pack.cost) return null;
    const speciesId = rollPack(pack);
    const goals = progressGoal({ ...state, cash: state.cash - pack.cost }, "chance", 1);
    set({
      cash: goals.cash,
      coins: goals.coins,
      food: goals.food,
      goalDay: goals.goalDay,
      goalProg: goals.goalProg,
      sealed: { packId, speciesId },
      toast: goals.goalToast ?? state.toast,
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
    const goals = progressGoal(
      { goalDay: state.goalDay, goalProg: state.goalProg, cash: state.cash, coins: state.coins, food: state.food },
      "hatch",
      1,
    );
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
      toast: goals.goalToast ?? { id: nextSeq(), title: species.common, detail: whereWord },
    });
    return { speciesId, where: placed.where };
  },

  spinWheel: () => {
    const state = get();
    const now = Date.now();
    if (state.wheelAt > 0 && now - state.wheelAt < DAY_MS) return null;
    const spun = rollWheel();
    const prize = spun.prize;
    const goals = progressGoal(
      {
        goalDay: state.goalDay,
        goalProg: state.goalProg,
        coins: state.coins + (prize.kind === "coins" ? prize.amount : 0),
        food: Math.min(FOOD_CAP, state.food + (prize.kind === "food" ? prize.amount : 0)),
        cash: state.cash + (prize.kind === "cash" ? prize.amount : 0),
      },
      "chance",
      1,
    );
    set({
      wheelAt: now,
      coins: goals.coins,
      food: goals.food,
      cash: goals.cash,
      goalDay: goals.goalDay,
      goalProg: goals.goalProg,
      toast: goals.goalToast ?? { id: nextSeq(), title: prize.label, detail: "The wheel stops once a day." },
    });
    return spun;
  },

  startJump: () => {
    const state = get();
    if (state.jumping || state.cash < JUMP_COST) return false;
    set({ cash: state.cash - JUMP_COST, jumping: true, jumpEarned: 0 });
    return true;
  },

  bankJumpCash: (amount) => {
    const state = get();
    if (!state.jumping) return 0;
    const room = JUMP_CAP - state.jumpEarned;
    const gain = Math.max(0, Math.min(room, Math.floor(amount)));
    if (gain <= 0) return 0;
    set({ cash: state.cash + gain, jumpEarned: state.jumpEarned + gain });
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
      toast: goals.goalToast ?? state.toast,
    });
  },

  endJump: () => set({ jumping: false }),

  buyPack: (packId) => {
    if (!isFoodPackId(packId)) return false;
    const pack = FOOD_PACKS[packId];
    const state = get();
    if (state.coins < pack.cost) return false;
    const goals = progressGoal({ ...state, coins: state.coins - pack.cost, food: Math.min(FOOD_CAP, state.food + pack.amount) }, "food", 1);
    set({
      coins: goals.coins,
      cash: goals.cash,
      food: goals.food,
      goalDay: goals.goalDay,
      goalProg: goals.goalProg,
      toast: goals.goalToast ?? state.toast,
    });
    return true;
  },

  buyPen: () => {
    const state = get();
    if (state.pens >= MAX_PENS || state.coins < PEN_COST) return false;
    set({ coins: state.coins - PEN_COST, pens: state.pens + 1 });
    return true;
  },

  feed: (dinoId, sections = 1) => {
    const state = get();
    const dino = state.dinos.find((entry) => entry.id === dinoId);
    if (!dino) return { ok: false, reason: "missing" };
    const cap = levelCap(dino.fuseRank);
    if (dino.level >= cap) return { ok: false, reason: "max" };

    const portion = foodPerSection(dino.level);
    const room = SECTIONS - dino.xp;
    const affordable = Math.floor(state.food / portion);
    const count = Math.max(0, Math.min(Math.floor(sections), room, affordable));
    if (count <= 0) return { ok: false, reason: affordable <= 0 ? "empty" : "max" };

    const species = SPECIES[dino.speciesId];
    let level = dino.level;
    let xp = dino.xp + count;
    let cashGain = 0;
    let coinBonus = 0;
    let leveled = false;
    if (xp >= SECTIONS && level < cap) {
      level += 1;
      xp = 0;
      leveled = true;
      cashGain = cashForLevel(species, level);
      coinBonus = Math.round(cpsFor(species, level) * 5);
    }

    const floater: Floater = {
      id: nextSeq(),
      dinoId,
      text: leveled ? `+${cashGain} cash` : `+${count}`,
      tone: leveled ? "cash" : "xp",
      at: Date.now(),
    };

    const goals = progressGoal(
      {
        goalDay: state.goalDay,
        goalProg: state.goalProg,
        food: state.food - count * portion,
        coins: state.coins + coinBonus,
        cash: state.cash + cashGain,
      },
      "feed",
      count,
    );
    const leveledGoals = leveled ? progressGoal(goals, "level", 1) : goals;
    set({
      food: leveledGoals.food,
      coins: leveledGoals.coins,
      cash: leveledGoals.cash,
      goalDay: leveledGoals.goalDay,
      goalProg: leveledGoals.goalProg,
      dinos: state.dinos.map((entry) => (entry.id === dinoId ? { ...entry, level, xp } : entry)),
      toast: leveled
        ? {
            id: nextSeq(),
            title: `${dino.name} reached level ${level}`,
            detail: `+${cashGain} cash · ${formatRate(cpsFor(species, level))}/s now · +${formatCoins(coinBonus)} coins`,
          }
        : leveledGoals.goalToast ?? state.toast,
      floaters: [...state.floaters.filter((entry) => entry.dinoId !== dinoId), floater].slice(-12),
    });

    return { ok: true, leveled, cashGain, coinBonus, level };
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
    const goals = progressGoal(
      {
        goalDay: state.goalDay,
        goalProg: state.goalProg,
        cash: state.cash - species.hatchCost,
        coins: state.coins - coinCost,
        food: state.food,
      },
      "hatch",
      1,
    );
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
      toast: goals.goalToast ?? state.toast,
    });
    return placed.where !== "gate" || Boolean(species.mutant);
  },

  rename: (dinoId, raw) => {
    const name = raw.replace(/\s+/g, " ").trim().slice(0, 16);
    if (!name) return;
    const renameList = (list: Dino[]) => list.map((dino) => (dino.id === dinoId ? { ...dino, name } : dino));
    set({ dinos: renameList(get().dinos), stored: renameList(get().stored) });
  },

  moveDino: (dinoId, x, y) => {
    set({
      dinos: get().dinos.map((dino) =>
        dino.id === dinoId ? { ...dino, x: clampPct(x), y: clampPct(y) } : dino,
      ),
    });
  },

  storeDino: (dinoId) => {
    const state = get();
    const dino = state.dinos.find((entry) => entry.id === dinoId);
    if (!dino || state.stored.length >= MAX_STORED) return false;
    set({
      dinos: state.dinos.filter((entry) => entry.id !== dinoId),
      stored: [...state.stored, { ...dino, pen: -1 }],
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
      dinos: [...state.dinos, { ...dino, pen }],
      justHatchedId: dino.id,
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
        detail: `+${refund} cash. A sale never pays more than the shop price.`,
      },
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
    const used = new Set<number>([...remaining.map((entry) => entry.pen), ...state.fuses.map((job) => job.pen)]);
    let pen = -1;
    if (dino.pen >= 0 && !used.has(dino.pen)) pen = dino.pen;
    else if (other.pen >= 0 && !used.has(other.pen)) pen = other.pen;
    else {
      for (let index = 0; index < state.pens; index += 1) {
        if (!used.has(index)) {
          pen = index;
          break;
        }
      }
    }
    if (pen < 0) return false;
    const job: FuseJob = {
      id: crypto.randomUUID(),
      speciesId: dino.speciesId,
      name: dino.name,
      pen,
      readyAt: Date.now() + gate.seconds * 1000,
      toLevel: gate.toLevel,
      toRank: gate.toRank,
      skip: gate.skip,
    };
    const goals = progressGoal({ ...state, cash: state.cash - gate.cost }, "fuse", 1);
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
        detail: `Two level ${dino.level}s. ${gate.cost} cash. Ready in ${formatWait(gate.seconds * 1000)}.`,
      },
    });
    return true;
  },

  markBattle: (battleId) => {
    if (!isBattleId(battleId)) return;
    const state = get();
    const ready = Date.now() + BATTLE_COOLDOWN_SEC[battleId] * 1000;
    const goals = progressGoal(state, "fight", 1);
    set({
      cooldowns: { ...state.cooldowns, [battleId]: ready },
      cash: goals.cash,
      coins: goals.coins,
      food: goals.food,
      goalDay: goals.goalDay,
      goalProg: goals.goalProg,
      toast: goals.goalToast ?? state.toast,
    });
  },

  finishBattle: (battleId) => {
    const battle = BATTLES[battleId];
    const state = get();
    const best = state.dinos.reduce((max, dino) => Math.max(max, dino.level), 0);
    if (best < battle.minLevel) return null;
    const first = !state.cleared.includes(battleId);
    const payout = battle.cash + (first ? Math.round(battle.cash * 0.5) : 0);
    let unlockedList = state.unlocked;
    let pending = state.pending;
    let dinos = state.dinos;
    let stored = state.stored;
    let justHatchedId = state.justHatchedId;
    let unlocked: SpeciesId | null = null;
    let queued = false;
    let parked = false;
    if (battle.unlock && !unlockedList.includes(battle.unlock)) {
      unlockedList = [...unlockedList, battle.unlock];
      unlocked = battle.unlock;
      const owned = [...dinos, ...stored].some((dino) => dino.speciesId === battle.unlock);
      if (!owned) {
        const pen = openPen(dinos, state.pens, state.fuses, state.breed);
        if (pen != null) {
          const dino = makeDino(battle.unlock, dinos, stored, pen);
          dinos = [...dinos, dino];
          justHatchedId = dino.id;
        } else if (stored.length < MAX_STORED) {
          const dino = makeDino(battle.unlock, dinos, stored, -1);
          stored = [...stored, dino];
          parked = true;
        } else {
          pending = [...pending, battle.unlock];
          queued = true;
        }
      }
    }
    const goals = progressGoal(
      { goalDay: state.goalDay, goalProg: state.goalProg, cash: state.cash + payout, coins: state.coins, food: state.food },
      "win",
      1,
    );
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
      toast: goals.goalToast ?? state.toast,
    });
    return { cash: payout, unlocked, queued, stored: parked };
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
      justHatchedId: dino.id,
    });
    return true;
  },

  skipFuse: (fuseId) => {
    const state = get();
    const job = state.fuses.find((entry) => entry.id === fuseId);
    if (!job || state.cash < job.skip) return false;
    const next = state.fuses.map((entry) => (entry.id === fuseId ? { ...entry, readyAt: Date.now() - 1 } : entry));
    const settled = settleFuses(next, state.dinos, state.stored, state.pens, Date.now());
    set({
      cash: state.cash - job.skip,
      fuses: settled.fuses,
      dinos: settled.dinos,
      stored: settled.stored,
      toast: settled.toast ?? { id: nextSeq(), title: "Fusion finished", detail: "Cash cut the wait." },
      justHatchedId: settled.hatched ?? state.justHatchedId,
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
      parentB,
    });
    const returningStored = held.length === 0 ? 0 : [parentA, parentB].filter((dino) => dino.pen < 0).length;
    if (babyPen == null && stored.length + returningStored >= MAX_STORED) return false;
    const job: BreedJob = {
      id: crypto.randomUUID(),
      mutantId: species.id,
      name: species.names[0],
      readyAt: Date.now() + (species.breedSeconds ?? 20 * 60) * 1000,
      skip: species.breedSkip ?? 20,
      parentA,
      parentB,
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
        detail: `${parentA.name} and ${parentB.name} are in the barn.`,
      },
    });
    return true;
  },

  skipBreed: () => {
    const state = get();
    const job = state.breed;
    if (!job || state.cash < job.skip) return false;
    const settled = settleBreed({ ...job, readyAt: Date.now() - 1 }, state.dinos, state.stored, state.pens, state.fuses, state.pending, Date.now());
    set({
      cash: state.cash - job.skip,
      breed: settled.breed,
      dinos: settled.dinos,
      stored: settled.stored,
      pending: settled.pending,
      unlocked: settled.unlock && !state.unlocked.includes(settled.unlock) ? [...state.unlocked, settled.unlock] : state.unlocked,
      toast: settled.toast,
      justHatchedId: settled.hatched ?? state.justHatchedId,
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
      jumpEarned: 0,
    });
    writeSave(get());
  },
}));
