import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { DAILY, SPECIES, dailyView, formatClock } from "@/game/balance";
import { sfxDeny, sfxLevel, unlockAudio } from "@/game/audio";
import { useGame } from "@/game/store";

export function DailyModal() {
  const hydrated = useGame((s) => s.hydrated);
  const seenIntro = useGame((s) => s.seenIntro);
  const open = useGame((s) => s.dailyOpen);
  const lastClaim = useGame((s) => s.lastClaim);
  const dailyIndex = useGame((s) => s.dailyIndex);
  const closeDaily = useGame((s) => s.closeDaily);
  const claimDaily = useGame((s) => s.claimDaily);
  const save = useGame((s) => s.save);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!open) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [open]);

  if (!hydrated || !seenIntro || !open) return null;
  const view = dailyView(lastClaim, dailyIndex, now);
  const reward = DAILY[view.index];

  return (
    <div className="fixed inset-0 z-30 flex items-end justify-center bg-bg/75 sm:items-center">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="daily-title"
        className="nav-pad w-full max-w-md rounded-t-card border border-line bg-surface px-5 pt-5 pb-6 sm:rounded-card"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold tracking-widest text-gold">DAILY GIFT</p>
            <h2 id="daily-title" className="font-display text-3xl leading-none font-semibold">
              Day {reward.day}
            </h2>
          </div>
          <button type="button" aria-label="Close daily gift" onClick={closeDaily} className="press grid size-11 place-items-center text-muted">
            <X className="size-5" />
          </button>
        </div>
        <p className="mt-3 font-display text-5xl leading-none font-semibold tabular-nums text-gold">{formatClock(view.waitMs)}</p>
        <p className="mt-1 text-sm text-muted">
          {view.canClaim ? "Ready. Claiming starts a 24 hour wait." : "Next gift unlocks when this hits zero."}
          {view.broken ? " The streak reset." : ""}
        </p>
        <ol className="mt-4 grid grid-cols-7 gap-1">
          {DAILY.map((entry, index) => {
            const current = index === view.index;
            const done = !view.canClaim ? index < view.index : index < view.index;
            return (
              <li
                key={entry.day}
                className={`flex min-h-16 flex-col items-center justify-center rounded-xl border px-0.5 text-center ${
                  current ? "border-gold bg-gold/15" : "border-line bg-bg"
                } ${done ? "opacity-50" : ""}`}
              >
                <span className="text-[10px] font-extrabold text-muted">D{entry.day}</span>
                {entry.kind === "dino" ? (
                  <img src={SPECIES.dawn.art} alt="" className="mt-1 h-6 w-6 object-contain" />
                ) : (
                  <span className="mt-1 text-[10px] leading-tight font-extrabold">{entry.kind === "cash" ? `${entry.amount}` : entry.amount}</span>
                )}
                <span className="text-[9px] font-extrabold text-muted">{entry.kind === "dino" ? "Mythic" : entry.kind}</span>
              </li>
            );
          })}
        </ol>
        <p className="mt-3 text-sm text-pretty">
          Today: <span className="font-extrabold">{reward.label}</span>
          {reward.kind === "dino" ? " — a limited feathered tyrant." : "."} Miss two days and the week starts over.
        </p>
        <button
          type="button"
          disabled={!view.canClaim}
          onClick={() => {
            unlockAudio();
            if (!claimDaily()) {
              sfxDeny();
              return;
            }
            sfxLevel();
            save();
          }}
          className="press mt-4 min-h-12 w-full rounded-full bg-gold font-extrabold text-gold-ink disabled:bg-surface-2 disabled:text-muted"
        >
          {view.canClaim ? `Claim ${reward.label}` : `Wait ${formatClock(view.waitMs)}`}
        </button>
      </div>
    </div>
  );
}
