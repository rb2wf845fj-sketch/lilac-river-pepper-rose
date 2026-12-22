// Chase-cam walker. yaw 0 faces world −Z. +yaw turns the nose toward −X (left on screen).
// A / left stick = +steer = +yaw. D = −steer. W = +throttle along forward.

export const MOVE_SPEED = 10.5;
export const TURN_RATE = 1.85;

export type Walker = {
  x: number;
  z: number;
  yaw: number;
  speed: number;
  dist: number;
};

export type Stick = { x: number; y: number };

export const SPAWN: Walker = { x: -24, z: 4, yaw: Math.PI, speed: 0, dist: 0 };

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export function stepWalker(state: Walker, keys: Set<string>, stick: Stick, dt: number, blocked: (x: number, z: number) => boolean): Walker {
  let throttle = 0;
  let steer = 0;
  if (keys.has("KeyW") || keys.has("ArrowUp")) throttle += 1;
  if (keys.has("KeyS") || keys.has("ArrowDown")) throttle -= 1;
  if (keys.has("KeyA") || keys.has("ArrowLeft")) steer += 1;
  if (keys.has("KeyD") || keys.has("ArrowRight")) steer -= 1;
  if (Math.hypot(stick.x, stick.y) > 0.08) {
    throttle += stick.y;
    steer -= stick.x;
  }
  throttle = clamp(throttle, -1, 1);
  steer = clamp(steer, -1, 1);

  const yaw = state.yaw + steer * TURN_RATE * dt;
  const fx = -Math.sin(yaw);
  const fz = -Math.cos(yaw);
  let x = state.x + fx * MOVE_SPEED * throttle * dt;
  let z = state.z + fz * MOVE_SPEED * throttle * dt;
  if (blocked(x, state.z)) x = state.x;
  if (blocked(state.x, z)) z = state.z;
  const speed = MOVE_SPEED * throttle;
  return { x, z, yaw, speed, dist: state.dist + Math.abs(speed) * dt };
}

declare global {
  interface Window {
    __controlsTest?: {
      getYaw: () => number;
      getSpeed: () => number;
      setKeys?: (codes: string[]) => void;
    };
  }
}
