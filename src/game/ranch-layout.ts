export const PEN_HALF = 9;
export const WORLD_LIMIT = 128;

/** South row first so the starter pen is in front of spawn. */
export const PENS: readonly { x: number; z: number }[] = [
  { x: -24, z: 22 },
  { x: 24, z: 22 },
  { x: -72, z: 22 },
  { x: 72, z: 22 },
  { x: -24, z: -70 },
  { x: 24, z: -70 },
  { x: -72, z: -70 },
  { x: 72, z: -70 },
];

export const LODGE = { x: 0, z: 102, hx: 4.8, hz: 3.8 };
export const POND = { x: 102, z: -24, r: 9 };

export function blocked(x: number, z: number): boolean {
  if (Math.abs(x) > WORLD_LIMIT || Math.abs(z) > WORLD_LIMIT) return true;
  const pad = PEN_HALF + 0.55;
  for (const pen of PENS) {
    if (Math.abs(x - pen.x) < pad && Math.abs(z - pen.z) < pad) return true;
  }
  if (Math.abs(x - LODGE.x) < LODGE.hx && Math.abs(z - LODGE.z) < LODGE.hz) return true;
  const dx = x - POND.x;
  const dz = z - POND.z;
  if (dx * dx + dz * dz < (POND.r - 0.6) * (POND.r - 0.6)) return true;
  return false;
}

export type Scatter = { x: number; z: number; h: number; r: number };

function hashSpots(seed: number, count: number, limit: number): Scatter[] {
  const out: Scatter[] = [];
  let s = seed;
  const rand = () => {
    s = (s * 48271) % 2147483647;
    return (s & 2147483647) / 2147483647;
  };
  for (let i = 0; i < limit && out.length < count; i += 1) {
    const x = rand() * 248 - 124;
    const z = rand() * 248 - 124;
    if (Math.abs(x) < 14) continue;
    if (Math.abs(z + 24) < 12 && Math.abs(x) < 110) continue;
    if (Math.abs(x) < 10 && z > 70) continue;
    if (Math.hypot(x - POND.x, z - POND.z) < POND.r + 4) continue;
    if (Math.abs(x - LODGE.x) < 12 && Math.abs(z - LODGE.z) < 10) continue;
    if (PENS.some((pen) => Math.abs(x - pen.x) < PEN_HALF + 5 && Math.abs(z - pen.z) < PEN_HALF + 5)) continue;
    out.push({ x, z, h: 1.4 + rand() * 3.2, r: 0.55 + rand() * 0.9 });
  }
  return out;
}

export function treeSpots(): Scatter[] {
  return hashSpots(19, 110, 420);
}

export function rockSpots(): Scatter[] {
  return hashSpots(91, 36, 180).map((spot) => ({
    ...spot,
    h: 0.35 + (spot.h % 1) * 0.7,
    r: 0.45 + (spot.r % 0.5),
  }));
}
