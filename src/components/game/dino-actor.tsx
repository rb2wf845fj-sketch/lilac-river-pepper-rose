import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { SpeciesId } from "@/game/balance";
import { createDino, disposeDino, moveToPose, poseDino, STRIKE_MS, type Pose } from "@/game/dino-mesh";
import type { Move } from "@/game/balance";

export type Anim = {
  move: Move;
  at: number;
  blocked: boolean;
  flinch: boolean;
  down: boolean;
};

function lerpAngle(from: number, to: number, t: number) {
  const delta = Math.atan2(Math.sin(to - from), Math.cos(to - from));
  return from + delta * t;
}

export function DinoActor({
  speciesId,
  pose = { kind: "idle" },
  anim = null,
  player,
  penX = 0,
  penZ = 0,
  facing = 0,
}: {
  speciesId: SpeciesId;
  pose?: Pose;
  anim?: Anim | null;
  player?: React.RefObject<{ x: number; z: number }>;
  penX?: number;
  penZ?: number;
  facing?: number;
}) {
  const model = useMemo(() => createDino(speciesId), [speciesId]);
  const poseRef = useRef(pose);
  const animRef = useRef(anim);
  const roam = useRef(penX * 0.13 + penZ * 0.07);
  const yaw = useRef(0);
  poseRef.current = pose;
  animRef.current = anim;

  useEffect(() => () => disposeDino(model), [model]);

  useFrame((state, delta) => {
    const dt = Math.min(0.05, delta);
    let next = poseRef.current;
    const live = animRef.current;
    if (live) {
      const t = Math.min(1, (performance.now() - live.at) / STRIKE_MS);
      next = moveToPose(live.move, t, live.blocked, live.flinch, live.down);
    }
    let gait = 0;
    let look = 0;
    if (!live && player?.current && next.kind === "idle") {
      const dx = player.current.x - penX;
      const dz = player.current.z - penZ;
      const dist = Math.hypot(dx, dz);
      const watch = dist < 16;
      let want = yaw.current;
      if (dist < 28) {
        const world = Math.atan2(dx, dz);
        want = Math.atan2(Math.sin(world - facing), Math.cos(world - facing));
        look = watch ? 0 : Math.atan2(Math.sin(want - yaw.current), Math.cos(want - yaw.current)) * 0.35;
      }
      if (!watch) {
        roam.current += dt * 0.48;
        const x = Math.sin(roam.current) * 2.5;
        const z = Math.cos(roam.current * 0.77) * 1.7;
        const vx = Math.cos(roam.current) * 2.5;
        const vz = -Math.sin(roam.current * 0.77) * 1.7 * 0.77;
        model.position.x = x;
        model.position.z = z;
        if (Math.hypot(vx, vz) > 0.05) want = Math.atan2(vx, vz);
        gait = 1;
      }
      yaw.current = lerpAngle(yaw.current, want, 1 - Math.exp(-3.2 * dt));
      model.rotation.y = yaw.current;
    } else if (!live) {
      model.position.x = 0;
      model.position.z = 0;
      model.rotation.y = 0;
    } else {
      model.position.x = 0;
      model.rotation.y = 0;
    }
    poseDino(model, state.clock.elapsedTime, next, look, gait);
  });

  return <primitive object={model} />;
}