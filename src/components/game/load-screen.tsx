import { useEffect, useState } from "react";
import { SPECIES, SPECIES_ORDER } from "@/game/balance";
import { unlockAudio } from "@/game/audio";

const MIN_MS = 2600;

export function LoadScreen({ children }: { children: React.ReactNode }) {
  const [pct, setPct] = useState(6);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const urls = ["/park/arrival.jpg", ...SPECIES_ORDER.map((id) => SPECIES[id].art)];
    let loaded = 0;
    let dead = false;
    const started = performance.now();
    const timer = window.setInterval(() => {
      const timePct = Math.min(96, ((performance.now() - started) / MIN_MS) * 100);
      const loadPct = (loaded / urls.length) * 100;
      if (!dead) setPct(Math.min(99, Math.round(Math.max(loadPct * 0.85, timePct))));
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

  if (!done) {
    return (
      <div
        className="fixed inset-0 z-40 overflow-hidden bg-[#0c0907]"
        onPointerDown={() => unlockAudio()}
        role="status"
        aria-live="polite"
        aria-label={`Loading Extinct Dino World, ${pct} percent`}
      >
        <img src="/park/arrival.jpg" alt="" className="absolute inset-0 h-full w-full bg-[#0c0907] object-contain" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/10 to-black/80" />
        <div className="nav-pad relative flex h-full flex-col items-center justify-end px-6 pb-8">
          <p className="text-xs font-extrabold tracking-[0.35em] text-gold">EXTINCT</p>
          <h1 className="mt-1 text-center font-display text-5xl leading-none font-semibold text-balance text-white">Dino World</h1>
          <div className="mt-6 h-3 w-full max-w-xs overflow-hidden rounded-full bg-white/20">
            <div className="h-full rounded-full bg-gold" style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-2 text-sm font-extrabold text-white tabular-nums">{pct}%</p>
          <p className="mt-8 text-sm font-extrabold tracking-wide text-white/90">Created by Anmar</p>
        </div>
      </div>
    );
  }

  return children;
}
