import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { JUMP_CAP, JUMP_COST } from "@/game/balance";
import { sfxBuy, sfxDeny, sfxHit, sfxWin, unlockAudio } from "@/game/audio";
import { useGame } from "@/game/store";

export function DinoJump({ onClose }: { onClose: () => void }) {
  const cash = useGame((s) => s.cash);
  const startJump = useGame((s) => s.startJump);
  const bankJumpCash = useGame((s) => s.bankJumpCash);
  const endJump = useGame((s) => s.endJump);
  const save = useGame((s) => s.save);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<"ready" | "run" | "dead">("ready");
  const [cleared, setCleared] = useState(0);
  const [earned, setEarned] = useState(0);

  useEffect(() => {
    if (phase !== "run") return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const sprite = new Image();
    sprite.src = "/dinos/pip.png";

    const width = 640;
    const height = 280;
    const ground = 214;
    let y = ground - 64;
    let vy = 0;
    let speed = 240;
    let passed = 0;
    let earnedNow = 0;
    let alive = true;
    let wantJump = false;
    const obs: { x: number; w: number; h: number; passed: boolean }[] = [];
    let gap = 320;
    let last = performance.now();
    let frame = 0;

    const jump = () => {
      wantJump = true;
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === " " || event.key === "ArrowUp") {
        event.preventDefault();
        jump();
      }
    };
    window.addEventListener("keydown", onKey);

    const step = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      if (wantJump && y >= ground - 64.5) {
        vy = -620;
        wantJump = false;
      } else wantJump = false;
      vy += 1750 * dt;
      y += vy * dt;
      if (y > ground - 64) {
        y = ground - 64;
        vy = 0;
      }
      speed = Math.min(520, 240 + passed * 12);
      if (obs.length === 0 || obs[obs.length - 1].x < width - gap) {
        obs.push({ x: width + 8, w: 16 + Math.random() * 18, h: 32 + Math.random() * 36, passed: false });
        gap = Math.max(200, 340 - passed * 3 + Math.random() * 80);
      }
      for (const item of obs) item.x -= speed * dt;
      while (obs.length && obs[0].x + obs[0].w < -20) obs.shift();
      const dx = 78;
      const dy = y + 8;
      const dw = 36;
      const dh = 48;
      for (const item of obs) {
        const ox = item.x + 4;
        const oy = ground - item.h;
        const ow = item.w - 6;
        const oh = item.h;
        const hit = dx < ox + ow && dx + dw > ox && dy < oy + oh && dy + dh > oy;
        if (hit) {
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
      ctx.fillRect(0, ground, width, height - ground);
      ctx.fillStyle = "#d7b56a";
      ctx.fillRect(0, ground, width, 4);
      for (const item of obs) {
        ctx.fillStyle = "#234a2c";
        ctx.fillRect(item.x, ground - item.h, item.w, item.h);
        ctx.fillStyle = "#3a6e3e";
        ctx.fillRect(item.x - 6, ground - item.h + 6, item.w * 0.45, 6);
        ctx.fillRect(item.x + item.w * 0.4, ground - item.h + 16, item.w * 0.4, 6);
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
      ctx.fillText(`${earnedNow}/${JUMP_CAP} cash`, 24, 58);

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
  }, [phase, bankJumpCash, endJump, save]);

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

  return (
    <div className="fixed inset-0 z-30 flex flex-col bg-[#121610] text-[#f6efe4]">
      <div className="safe-top flex items-center justify-between px-4 pt-3">
        <div>
          <p className="text-xs font-extrabold tracking-widest text-gold">DINO JUMP</p>
          <h2 className="font-display text-3xl leading-none font-semibold">Clear the ferns</h2>
        </div>
        <button type="button" aria-label="Close jump game" onClick={() => { endJump(); save(); onClose(); }} className="press grid size-11 place-items-center">
          <X className="size-5" />
        </button>
      </div>
      <p className="px-4 pt-2 text-sm text-pretty text-[#d7cbb8]">
        Tap or press space. {JUMP_COST} cash to run. One cash every three clears, capped at {JUMP_CAP}.
      </p>
      <div className="mx-4 mt-3 overflow-hidden rounded-card border border-[#3d3428] bg-[#1d3a28]">
        <canvas ref={canvasRef} width={640} height={280} className="h-auto w-full touch-none" />
      </div>
      <div className="px-4 pt-3 text-sm font-extrabold tabular-nums">
        Cleared {cleared} · picked up {earned} cash · purse {cash}
      </div>
      <div className="mt-auto nav-pad grid grid-cols-2 gap-2 px-4 pb-4">
        {phase === "run" ? (
          <button type="button" onClick={() => canvasRef.current?.click()} className="press col-span-2 min-h-14 rounded-full bg-gold text-lg font-extrabold text-gold-ink">
            Jump
          </button>
        ) : (
          <button
            type="button"
            disabled={cash < JUMP_COST}
            onClick={begin}
            className="press col-span-2 min-h-14 rounded-full bg-fern text-lg font-extrabold text-fern-ink disabled:bg-surface disabled:text-muted"
          >
            {phase === "dead" ? `Run again · ${JUMP_COST} cash` : cash < JUMP_COST ? `Need ${JUMP_COST} cash` : `Start · ${JUMP_COST} cash`}
          </button>
        )}
      </div>
    </div>
  );
}
