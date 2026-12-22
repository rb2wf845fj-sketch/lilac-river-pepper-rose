import { useEffect, useState } from "react";
import type { Move, SpeciesId } from "@/game/balance";
import { SPECIES } from "@/game/balance";

export const STRIKE_MS = 1100;

export type Anim = {
  move: Move;
  at: number;
  blocked: boolean;
  flinch: boolean;
  down: boolean;
};

function pose(anim: Anim | null, now: number, side: 1 | -1) {
  if (!anim) return { x: 0, y: 0, rot: 0, sy: 1, flash: 0 };
  const t = Math.min(1, (now - anim.at) / STRIKE_MS);
  const wind = t < 0.22 ? Math.sin((t / 0.22) * Math.PI) : 0;
  let hit = 0;
  if (t >= 0.22 && t < 0.42) hit = (t - 0.22) / 0.2;
  else if (t < 0.64) hit = 1;
  else hit = Math.max(0, 1 - (t - 0.64) / 0.36);
  const reach = anim.move === "lunge" ? (anim.blocked ? 16 : 70) : anim.move === "guard" ? -18 : 34;
  const fall = anim.down ? Math.min(1, Math.max(0, (t - 0.34) / 0.5)) : 0;
  return {
    x: side * (-wind * 22 + hit * reach),
    y: anim.move === "guard" ? 14 : fall * 36 - hit * 8,
    rot: side * (fall * 28 + hit * (anim.move === "lunge" ? -10 : -4) + (anim.flinch ? hit * 6 : 0)),
    sy: anim.move === "guard" ? 0.9 : 1 - fall * 0.15,
    flash: t > 0.38 && t < 0.7 ? 1 - (t - 0.38) / 0.32 : 0,
  };
}

export function PhotoDuel({
  you,
  foe,
  youAnim,
  foeAnim,
}: {
  you: SpeciesId;
  foe: SpeciesId;
  youAnim: Anim | null;
  foeAnim: Anim | null;
}) {
  const [now, setNow] = useState(() => performance.now());
  useEffect(() => {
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
  const shake = flash > 0.2 ? Math.sin(now / 28) * 5 * flash : 0;

  return (
    <div className="relative h-full overflow-hidden bg-[#10210f]">
      <img src="/park/gate.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-55" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/55" />
      <div
        className="absolute inset-x-3 bottom-[8%] top-[18%]"
        style={{ transform: `translateX(${shake}px)` }}
      >
        <div className="absolute inset-x-[8%] bottom-[6%] h-10 rounded-[100%] bg-black/35 blur-md" />
        <img
          src={SPECIES[you].art}
          alt=""
          draggable={false}
          className="absolute bottom-0 left-0 w-[48%] object-contain object-bottom drop-shadow-xl"
          style={{
            height: "92%",
            transform: `translate(${yours.x}px, ${yours.y}px) rotate(${yours.rot}deg) scaleY(${yours.sy})`,
            transformOrigin: "50% 100%",
          }}
        />
        <img
          src={SPECIES[foe].art}
          alt=""
          draggable={false}
          className="absolute right-0 bottom-0 w-[48%] object-contain object-bottom drop-shadow-xl"
          style={{
            height: "92%",
            transform: `translate(${theirs.x}px, ${theirs.y}px) rotate(${theirs.rot}deg) scale(-1, ${theirs.sy})`,
            transformOrigin: "50% 100%",
          }}
        />
        <div
          className="pointer-events-none absolute bottom-[18%] left-1/2 size-16 -translate-x-1/2 rounded-full bg-gold blur-md"
          style={{ opacity: flash * 0.85 }}
        />
      </div>
    </div>
  );
}
