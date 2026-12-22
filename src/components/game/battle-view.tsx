import { useEffect, useMemo, useRef, useState } from "react";
import {
  BATTLE_LIST,
  BATTLES,
  SPECIES,
  TRAIT_OF,
  combatStats,
  enemyMove,
  formatWait,
  resolveRound,
  traitNote,
  type BattleId,
  type Move,
} from "@/game/balance";
import { sfxDeny, sfxHit, sfxLose, sfxWin, unlockAudio } from "@/game/audio";
import { useGame } from "@/game/store";
import { STRIKE_MS, PhotoDuel, type Anim } from "@/components/game/photo-duel";

type Fight = {
  battleId: BattleId;
  dinoId: string;
  youHp: number;
  foeHp: number;
  youMax: number;
  foeMax: number;
  log: string;
};

type Swing = {
  you: Anim;
  foe: Anim;
};

export function BattleView({ onOpenPark, onFighting }: { onOpenPark: () => void; onFighting: (active: boolean) => void }) {
  const dinos = useGame((s) => s.dinos);
  const cleared = useGame((s) => s.cleared);
  const finishBattle = useGame((s) => s.finishBattle);
  const markBattle = useGame((s) => s.markBattle);
  const cooldowns = useGame((s) => s.cooldowns);
  const save = useGame((s) => s.save);
  const best = dinos.reduce((max, dino) => Math.max(max, dino.level), 0);
  const [fighterId, setFighterId] = useState(dinos[0]?.id ?? "");
  const fighter = dinos.find((dino) => dino.id === fighterId) ?? dinos[0];
  const [fight, setFight] = useState<Fight | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [swing, setSwing] = useState<Swing | null>(null);
  const [busy, setBusy] = useState(false);
  const token = useRef(0);

  const foeName = fight ? BATTLES[fight.battleId].name : "";

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    onFighting(fight != null);
    return () => onFighting(false);
  }, [fight, onFighting]);

  useEffect(() => () => {
    token.current += 1;
  }, []);

  function begin(id: BattleId) {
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
      log: `${fighter.name} faces ${battle.name}.`,
    });
  }

  function act(move: Move) {
    if (!fight || !fighter || busy) return;
    const battle = BATTLES[fight.battleId];
    const yours = combatStats(SPECIES[fighter.speciesId], fighter.level);
    const theirs = combatStats(SPECIES[battle.speciesId], battle.level);
    const them = enemyMove(battle.style);
    const round = resolveRound(
      move,
      them,
      yours,
      theirs,
      TRAIT_OF[fighter.speciesId],
      TRAIT_OF[SPECIES[battle.speciesId].id],
    );
    const youHp = Math.max(0, fight.youHp - round.themDmg);
    const foeHp = Math.max(0, fight.foeHp - round.youDmg);
    const edge = traitNote(TRAIT_OF[fighter.speciesId], TRAIT_OF[battle.speciesId]);
    const line = `${edge}. ${label(move, fighter.name, round.youDmg)} ${label(them, battle.name, round.themDmg)}`;
    const at = performance.now();
    const roundId = token.current + 1;
    token.current = roundId;
    unlockAudio();
    setBusy(true);
    setFight({ ...fight, log: line });
    setSwing({
      you: {
        move,
        at,
        blocked: them === "guard" && move === "lunge",
        flinch: them === "lunge" ? move !== "guard" : true,
        down: youHp <= 0,
      },
      foe: {
        move: them,
        at,
        blocked: move === "guard" && them === "lunge",
        flinch: move === "lunge" ? them !== "guard" : move === "strike",
        down: foeHp <= 0,
      },
    });
    window.setTimeout(() => {
      if (token.current !== roundId) return;
      sfxHit();
      setFight((current) => (current ? { ...current, youHp, foeHp, log: line } : current));
    }, Math.round(STRIKE_MS * 0.42));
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
        const prize = grant.unlocked
          ? grant.queued
            ? `${SPECIES[grant.unlocked].common} is waiting. Free a pen, then release it.`
            : grant.stored
              ? `${SPECIES[grant.unlocked].common} went to storage. Pens were full.`
              : `${SPECIES[grant.unlocked].common} is in a pen.`
          : "The grounds hold.";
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
      setFight((current) => (current ? { ...current, youHp, foeHp, log: line } : current));
    }, STRIKE_MS);
  }

  const roster = useMemo(() => dinos, [dinos]);

  if (!fighter) return <p className="text-sm text-muted">You have nothing to send in.</p>;

  if (fight) {
    return (
      <section className="flex h-full min-h-0 flex-col">
        <div className="relative min-h-48 flex-1">
          <PhotoDuel you={fighter.speciesId} foe={BATTLES[fight.battleId].speciesId} youAnim={swing?.you ?? null} foeAnim={swing?.foe ?? null} />
          <div className="pointer-events-none absolute inset-x-3 top-3 grid gap-2">
            <Health name={fighter.name} hp={fight.youHp} max={fight.youMax} mine />
            <Health name={foeName} hp={fight.foeHp} max={fight.foeMax} mine={false} />
          </div>
        </div>
        <div className="shrink-0 px-4 pt-3 pb-3">
          <p className="min-h-12 text-sm text-pretty text-muted">{fight.log}</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <MoveButton label="Strike" disabled={busy} onClick={() => act("strike")} />
            <MoveButton label="Guard" disabled={busy} onClick={() => act("guard")} />
            <MoveButton label="Lunge" disabled={busy} onClick={() => act("lunge")} />
          </div>
          <button
            type="button"
            className="press mt-3 min-h-11 w-full rounded-full border border-line text-sm font-extrabold text-muted"
            onClick={() => {
              markBattle(fight.battleId);
              save();
              token.current += 1;
              setBusy(false);
              setSwing(null);
              setFight(null);
            }}
          >
            Pull back
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="h-full overflow-y-auto px-4 pb-6">
      <h2 className="font-display text-3xl leading-none font-semibold text-balance">Arena</h2>
      <p className="mt-2 text-sm text-pretty text-muted">
        Lunge beats a strike. Guard catches a lunge. A strike still lands through a guard. The arena is a real fight.
        Wins pay cash. The first fight waits 3 seconds. The rare fights wait less than they used to, up to about 40 minutes.
        Fang beats Herd, Herd beats Hide, and Hide beats Fang.
      </p>
      <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
        {roster.map((dino) => (
          <button
            key={dino.id}
            type="button"
            onClick={() => setFighterId(dino.id)}
            className={`press flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-2 pr-3 ${
              dino.id === fighter.id ? "border-gold bg-surface-2" : "border-line bg-surface"
            }`}
          >
            <img src={SPECIES[dino.speciesId].art} alt="" className="h-9 w-9 object-contain" />
            <span className="text-sm font-extrabold">
              {dino.name} · Lv {dino.level} · {combatStats(SPECIES[dino.speciesId], dino.level).hp} hp
            </span>
          </button>
        ))}
      </div>
      {result ? (
        <div className="mt-3 rounded-card border border-line bg-surface-2 px-4 py-3 text-sm">
          <p>{result}</p>
          {result.includes("pen") || result.includes("paddock") ? (
            <button type="button" className="press mt-3 min-h-11 font-extrabold text-gold" onClick={onOpenPark}>
              Walk the grounds
            </button>
          ) : null}
        </div>
      ) : null}
      <ul className="mt-4 flex flex-col gap-3">
        {BATTLE_LIST.map((id) => {
          const battle = BATTLES[id];
          const foe = combatStats(SPECIES[battle.speciesId], battle.level);
          const locked = best < battle.minLevel;
          const done = cleared.includes(id);
          const wait = Math.max(0, (cooldowns[id] ?? 0) - now);
          const cooling = wait > 0;
          const edge = fighter ? traitNote(TRAIT_OF[fighter.speciesId], TRAIT_OF[battle.speciesId]) : "";
          return (
            <li key={id} className="rounded-card border border-line bg-surface p-4">
              <div className="flex items-center gap-3">
                <img src={SPECIES[battle.speciesId].art} alt="" className="h-16 w-16 object-contain" />
                <div className="min-w-0 flex-1">
                  <p className="font-display text-2xl leading-none font-semibold">{battle.name}</p>
                  <p className="mt-1 text-sm text-pretty text-muted">{battle.blurb}</p>
                </div>
              </div>
              <p className="mt-3 text-sm">
                <span className="font-extrabold text-gold">+{battle.cash} cash</span>
                <span className="text-muted">
                  {" "}
                  · foe {foe.hp} hp · {foe.atk} atk
                  {battle.unlock ? ` · unlocks ${SPECIES[battle.unlock].common}` : ""}
                  {done ? " · cleared" : ""}
                  {edge ? ` · ${edge}` : ""}
                </span>
              </p>
              <button
                type="button"
                disabled={locked || cooling}
                onClick={() => begin(id)}
                className="press mt-3 min-h-11 w-full rounded-full bg-threat font-extrabold text-threat-ink disabled:bg-surface-2 disabled:text-muted"
              >
                {locked ? `Need a level ${battle.minLevel} animal` : cooling ? `Wait ${formatWait(wait)}` : `Send ${fighter.name}`}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Health({ name, hp, max, mine }: { name: string; hp: number; max: number; mine: boolean }) {
  const pct = max <= 0 ? 0 : Math.max(0, Math.min(100, (hp / max) * 100));
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between gap-3 text-sm">
        <span className="font-extrabold">{name}</span>
        <span className="tabular-nums text-muted">
          {hp}/{max}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-bg">
        <div className={`h-full ${mine ? "bg-gold" : "bg-threat"}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function MoveButton({ label, onClick, disabled }: { label: string; onClick: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="press min-h-12 rounded-full bg-gold font-extrabold text-gold-ink disabled:bg-surface-2 disabled:text-muted"
    >
      {label}
    </button>
  );
}

function label(move: Move, name: string, amount: number): string {
  if (move === "guard") return `${name} guards and answers for ${amount}.`;
  if (move === "lunge") return `${name} lunges for ${amount}.`;
  return `${name} strikes for ${amount}.`;
}
