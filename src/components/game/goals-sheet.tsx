import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { GOALS, formatClock, localDay, msUntilMidnight } from "@/game/balance";
import { useGame } from "@/game/store";

export function GoalsSheet({ onClose }: { onClose: () => void }) {
  const goalDay = useGame((s) => s.goalDay);
  const goalProg = useGame((s) => s.goalProg);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const fresh = goalDay === localDay(now);
  const doneCount = GOALS.filter((goal) => (fresh ? goalProg[goal.id] ?? 0 : 0) >= goal.need).length;

  return (
    <div className="fixed inset-0 z-30 flex items-end justify-center bg-bg/80 sm:items-center">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="goals-title"
        className="nav-pad flex max-h-[88dvh] w-full max-w-md flex-col rounded-t-card border border-line bg-surface sm:rounded-card"
      >
        <div className="flex items-start justify-between gap-3 px-5 pt-5">
          <div>
            <p className="text-xs font-extrabold tracking-widest text-gold">TODAY</p>
            <h2 id="goals-title" className="font-display text-3xl leading-none font-semibold">
              Daily goals
            </h2>
            <p className="mt-1 text-sm text-muted">
              {doneCount}/10 paid · refreshes in <span className="font-extrabold tabular-nums text-fg">{formatClock(msUntilMidnight(now))}</span>
            </p>
          </div>
          <button type="button" aria-label="Close goals" onClick={onClose} className="press grid size-11 place-items-center text-muted">
            <X className="size-5" />
          </button>
        </div>
        <ul className="mt-3 min-h-0 flex-1 overflow-y-auto px-5 pb-6">
          {GOALS.map((goal) => {
            const have = Math.min(goal.need, fresh ? goalProg[goal.id] ?? 0 : 0);
            const done = have >= goal.need;
            const reward = goal.kind === "coins" ? `${goal.amount} coins` : goal.kind === "cash" ? `${goal.amount} cash` : `${goal.amount} food`;
            return (
              <li key={goal.id} className="mb-2 rounded-card border border-line bg-bg px-3 py-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-extrabold">{goal.name}</p>
                    <p className="text-sm text-muted">{goal.detail}</p>
                  </div>
                  <p className={`shrink-0 text-sm font-extrabold ${done ? "text-fern" : "text-gold"}`}>{done ? "Paid" : reward}</p>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-2">
                  <div className={`h-full rounded-full ${done ? "bg-fern" : "bg-gold"}`} style={{ width: `${(have / goal.need) * 100}%` }} />
                </div>
                <p className="mt-1 text-xs font-extrabold text-muted tabular-nums">
                  {have}/{goal.need}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
