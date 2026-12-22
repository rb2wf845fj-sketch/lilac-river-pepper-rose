import { useEffect, useRef, useState } from "react";
import { Bone, Egg, Gift, Map, ShoppingBasket, Swords, Volume2, VolumeX, X } from "lucide-react";
import { AFK_COIN_CAP, FOOD_PACKS, GOALS, MAX_PENS, PEN_COST, SPECIES, SPECIES_ORDER, dailyView, formatClock, formatCoins, formatRate, formatRemain, localDay, msUntilMidnight, totalCps } from "@/game/balance";
import { setMuted, sfxBuy, sfxDeny, sfxTutorial, unlockAudio } from "@/game/audio";
import { useGame, type FuseJob } from "@/game/store";
import { DinoCard } from "@/components/game/dino-card";
import { DinoRoster } from "@/components/game/dino-roster";
import { Hatchery } from "@/components/game/hatchery";
import { IsoPark } from "@/components/game/iso-park";
import { LoadScreen } from "@/components/game/load-screen";
import { Pantry } from "@/components/game/pantry";
import { BattleView } from "@/components/game/battle-view";
import { DailyModal } from "@/components/game/daily-modal";
import { ShopSheet } from "@/components/game/shop-sheet";
import { ArcadeSheet } from "@/components/game/arcade-sheet";
import { BarnSheet } from "@/components/game/barn-sheet";
import { GoalsSheet } from "@/components/game/goals-sheet";
import { setMusicMode } from "@/game/music";

type Tab = "park" | "dinos" | "fight" | "pantry" | "hatch";

export function RanchApp() {
  const hydrate = useGame((s) => s.hydrate);
  const hydrated = useGame((s) => s.hydrated);
  const tick = useGame((s) => s.tick);
  const catchUp = useGame((s) => s.catchUp);
  const save = useGame((s) => s.save);
  const [tab, setTab] = useState<Tab>("park");
  const [inFight, setInFight] = useState(false);
  const [focus, setFocus] = useState<{ id: string; n: number } | null>(null);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (!hydrated) return;
    setMusicMode(inFight ? "battle" : "ranch");
  }, [hydrated, inFight]);

  useEffect(() => {
    if (!hydrated) return;
    let frame = 0;
    let last = performance.now();
    let acc = 0;
    const loop = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      acc += dt;
      if (acc >= 0.25) {
        tick(acc);
        acc = 0;
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [hydrated, tick]);

  useEffect(() => {
    if (!hydrated) return;
    const onVis = () => {
      if (document.visibilityState === "hidden") save();
      else {
        unlockAudio();
        catchUp();
      }
    };
    const onPointer = () => unlockAudio();
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pagehide", save);
    window.addEventListener("pointerdown", onPointer);
    const id = window.setInterval(save, 4000);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pagehide", save);
      window.removeEventListener("pointerdown", onPointer);
      window.clearInterval(id);
      save();
    };
  }, [hydrated, save, catchUp]);

  return (
    <LoadScreen>
    <main className="flex h-dvh w-full flex-col overflow-hidden">
      <Header />
      <OfflineBanner />
      <ToastBanner />
      <Tutorial />
      <DailyModal />
      <div className="relative min-h-0 flex-1">
        {tab === "park" ? (
          <Park
            onOpenPantry={() => setTab("pantry")}
            focus={focus}
            onFocus={(id) => setFocus({ id, n: Date.now() })}
          />
        ) : null}
        {tab === "dinos" ? (
          <DinoRoster
            onOpen={(id) => {
              setFocus({ id, n: Date.now() });
              setTab("park");
            }}
          />
        ) : null}
        {tab === "fight" ? <BattleView onOpenPark={() => setTab("park")} onFighting={setInFight} /> : null}
        {tab === "pantry" ? (
          <div className="h-full overflow-y-auto px-4 pb-6">
            <div className="mx-auto max-w-md">
              <Pantry />
            </div>
          </div>
        ) : null}
        {tab === "hatch" ? (
          <div className="h-full overflow-y-auto px-4 pb-6">
            <div className="mx-auto max-w-md">
              <Hatchery
                onHatched={() => {
                  const id = useGame.getState().justHatchedId;
                  if (id) setFocus({ id, n: Date.now() });
                  setTab("park");
                }}
              />
            </div>
          </div>
        ) : null}
      </div>
      <TabBar tab={tab} setTab={setTab} />
    </main>
    </LoadScreen>
  );
}

function Header() {
  const muted = useGame((s) => s.muted);
  const toggleMute = useGame((s) => s.toggleMute);
  const save = useGame((s) => s.save);
  const [askReset, setAskReset] = useState(false);
  const [goalsOpen, setGoalsOpen] = useState(false);

  useEffect(() => {
    setMuted(muted);
  }, [muted]);

  return (
    <header className="safe-top shrink-0 bg-bg px-4 pt-3 pb-2">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-extrabold tracking-widest text-threat">EXTINCT</p>
          <h1 className="font-display text-[22px] leading-none font-semibold whitespace-nowrap">Dino World</h1>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Daily gift"
            onClick={() => useGame.getState().openDaily()}
            className="press relative grid size-11 place-items-center rounded-full border border-line bg-surface text-fg"
          >
            <Gift className="size-5" />
            <GiftDot />
          </button>
          <button
            type="button"
            aria-pressed={muted}
            aria-label={muted ? "Unmute" : "Mute"}
            onClick={() => {
              toggleMute();
              save();
            }}
            className="press grid size-11 place-items-center rounded-full border border-line bg-surface text-fg"
          >
            {muted ? <VolumeX className="size-5" /> : <Volume2 className="size-5" />}
          </button>
          <button
            type="button"
            aria-label="Start a new ranch"
            onClick={() => setAskReset(true)}
            className="press grid size-11 place-items-center rounded-full border border-line bg-surface text-sm font-extrabold text-muted"
          >
            New
          </button>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-1.5">
        <CoinPill />
        <CashPill />
        <FoodPill />
      </div>
      <RateLine />
      <GoalsStrip onOpen={() => setGoalsOpen(true)} />
      {askReset ? <ResetDialog onClose={() => setAskReset(false)} /> : null}
      {goalsOpen ? <GoalsSheet onClose={() => setGoalsOpen(false)} /> : null}
    </header>
  );
}

function CoinPill() {
  const coins = useGame((s) => Math.floor(s.coins));
  return (
    <div className="flex min-h-11 items-center justify-center gap-1 rounded-full border border-line bg-surface px-2">
      <img src="/icons/coin.png" alt="" className="size-5 shrink-0 object-contain" />
      <span className="truncate font-extrabold text-gold tabular-nums">{formatCoins(coins)}</span>
      <span className="sr-only">coins</span>
    </div>
  );
}

function FoodPill() {
  const food = useGame((s) => s.food);
  return (
    <div className="flex min-h-11 items-center justify-center gap-1 rounded-full border border-line bg-surface px-2">
      <img src="/icons/food.png" alt="" className="size-5 shrink-0 object-contain" />
      <span className="truncate font-extrabold text-[#f0c9a2] tabular-nums">{formatCoins(food)}</span>
      <span className="sr-only">food</span>
    </div>
  );
}

function CashPill() {
  const cash = useGame((s) => s.cash);
  return (
    <div className="flex min-h-11 items-center justify-center gap-1 rounded-full border border-line bg-surface px-2">
      <img src="/icons/cash.png" alt="" className="size-5 shrink-0 object-contain" />
      <span className="truncate font-extrabold text-[#d7efe4] tabular-nums">{formatCoins(cash)}</span>
      <span className="sr-only">cash</span>
    </div>
  );
}

function GiftDot() {
  const lastClaim = useGame((s) => s.lastClaim);
  const dailyIndex = useGame((s) => s.dailyIndex);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  if (!dailyView(lastClaim, dailyIndex, now).canClaim) return null;
  return <span className="absolute top-2 right-2 size-2 rounded-full bg-gold" aria-hidden />;
}

function RateLine() {
  const rate = useGame((s) => totalCps(s.dinos));
  return (
    <p className="mt-1 text-center text-xs font-extrabold text-muted tabular-nums">
      {formatRate(rate)}/s from pens
    </p>
  );
}

function GoalsStrip({ onOpen }: { onOpen: () => void }) {
  const goalDay = useGame((s) => s.goalDay);
  const goalProg = useGame((s) => s.goalProg);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const fresh = goalDay === localDay(now);
  const done = GOALS.filter((goal) => (fresh ? (goalProg[goal.id] ?? 0) : 0) >= goal.need).length;
  return (
    <button
      type="button"
      onClick={onOpen}
      className="press mt-2 flex min-h-11 w-full items-center justify-between gap-2 rounded-full border border-line bg-surface px-3 text-xs font-extrabold"
    >
      <span>Daily goals · {done}/10</span>
      <span className="tabular-nums text-muted">{formatClock(msUntilMidnight(now))}</span>
    </button>
  );
}

function OfflineBanner() {
  const amount = useGame((s) => s.offlineCoins);
  const capped = useGame((s) => s.offlineCapped);
  const dismiss = useGame((s) => s.dismissOffline);
  if (amount < 1) return null;
  return (
    <div className="mx-4 mb-3 flex items-start gap-2 rounded-card border border-line bg-surface-2 px-4 py-3">
      <p className="flex-1 text-sm text-pretty">
        While you were away the herd minted{" "}
        <span className="font-extrabold text-gold tabular-nums">{formatCoins(amount)}</span> coins — a quarter of the usual rate
        {capped ? `, capped at ${formatCoins(AFK_COIN_CAP)}` : ""}.
      </p>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss away earnings"
        className="press grid size-11 shrink-0 place-items-center text-muted"
      >
        <X className="size-5" />
      </button>
    </div>
  );
}

function ToastBanner() {
  const toast = useGame((s) => s.toast);
  const clearToast = useGame((s) => s.clearToast);
  const floaters = useGame((s) => s.floaters);
  const pruneFloaters = useGame((s) => s.pruneFloaters);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(clearToast, 3600);
    return () => window.clearTimeout(id);
  }, [toast, clearToast]);

  useEffect(() => {
    if (floaters.length === 0) return;
    const id = window.setTimeout(pruneFloaters, 1000);
    return () => window.clearTimeout(id);
  }, [floaters, pruneFloaters]);

  if (!toast) return null;
  return (
    <div role="status" className="mx-4 mb-3 rounded-card bg-fern px-4 py-3 text-fern-ink">
      <p className="font-display text-xl leading-tight font-semibold text-balance">{toast.title}</p>
      <p className="mt-1 text-sm">{toast.detail}</p>
    </div>
  );
}

function Park({
  onOpenPantry,
  focus,
  onFocus,
}: {
  onOpenPantry: () => void;
  focus: { id: string; n: number } | null;
  onFocus: (id: string) => void;
}) {
  const dinos = useGame((s) => s.dinos);
  const pens = useGame((s) => s.pens);
  const coins = useGame((s) => s.coins);
  const pending = useGame((s) => s.pending);
  const releasePending = useGame((s) => s.releasePending);
  const buyPen = useGame((s) => s.buyPen);
  const save = useGame((s) => s.save);
  const justHatchedId = useGame((s) => s.justHatchedId);
  const clearJustHatched = useGame((s) => s.clearJustHatched);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [fuseId, setFuseId] = useState<string | null>(null);
  const [place, setPlace] = useState<null | "shop" | "arcade" | "barn">(null);
  const fuses = useGame((s) => s.fuses);
  const breed = useGame((s) => s.breed);
  const selected = dinos.find((dino) => dino.id === selectedId) ?? null;
  const fuse = fuses.find((job) => job.id === fuseId) ?? null;
  const onFocusRef = useRef(onFocus);
  onFocusRef.current = onFocus;

  useEffect(() => {
    if (focus) setSelectedId(focus.id);
  }, [focus]);

  useEffect(() => {
    if (selectedId && !dinos.some((dino) => dino.id === selectedId)) setSelectedId(dinos[0]?.id ?? null);
  }, [dinos, selectedId]);

  useEffect(() => {
    if (!justHatchedId) return;
    setSelectedId(justHatchedId);
    onFocusRef.current(justHatchedId);
    clearJustHatched();
  }, [justHatchedId, clearJustHatched]);

  return (
    <div className="absolute inset-0">
      <IsoPark
        dinos={dinos}
        fuses={fuses}
        penCount={pens}
        selectedId={selectedId}
        focus={focus}
        canBuyPen={pens < MAX_PENS && coins >= PEN_COST}
        onSelect={(id) => {
          setFuseId(null);
          setSelectedId(id);
        }}
        onSelectFuse={(id) => {
          setSelectedId(null);
          setFuseId(id);
        }}
        onBuyPen={() => {
          unlockAudio();
          if (!buyPen()) {
            sfxDeny();
            return;
          }
          sfxBuy();
          save();
        }}
        onOpenShop={() => setPlace("shop")}
        onOpenArcade={() => setPlace("arcade")}
        onOpenBarn={() => setPlace("barn")}
        breed={breed}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-3 z-10 px-3">
        {pending[0] ? (
          <div className="pointer-events-auto mb-2 rounded-card border border-line bg-surface-2 px-4 py-3">
            <p className="text-sm text-pretty">
              {SPECIES[pending[0]].common} is waiting at the gate.
              {dinos.length + fuses.length >= pens ? " Free a pen or buy one for 50 coins." : ""}
            </p>
            <button
              type="button"
              disabled={dinos.length + fuses.length >= pens}
              className="press mt-3 min-h-11 rounded-full bg-gold px-4 font-extrabold text-gold-ink disabled:bg-surface disabled:text-muted"
              onClick={() => {
                if (releasePending()) save();
              }}
            >
              Release it
            </button>
          </div>
        ) : null}
        {fuse ? <FuseDock job={fuse} /> : selected ? (
          <div className="pointer-events-auto">
            <DinoCard dino={selected} index={0} dock onOpenPantry={onOpenPantry} />
          </div>
        ) : (
          <p className="rounded-card bg-bg/80 px-3 py-2 text-sm text-pretty text-fg">
            Drag the park. The trading post, the arcade, and the breeding barn are on the lower grounds.
          </p>
        )}
      </div>
      {place === "shop" ? <ShopSheet onClose={() => setPlace(null)} /> : null}
      {place === "arcade" ? <ArcadeSheet onClose={() => setPlace(null)} /> : null}
      {place === "barn" ? <BarnSheet onClose={() => setPlace(null)} /> : null}
    </div>
  );
}

function FuseDock({ job }: { job: FuseJob }) {
  const cash = useGame((s) => s.cash);
  const skipFuse = useGame((s) => s.skipFuse);
  const save = useGame((s) => s.save);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="pointer-events-auto rounded-card border border-line bg-surface/95 px-3 py-3 backdrop-blur">
      <p className="font-display text-2xl leading-none font-semibold">
        {job.name} is fusing
        <span className="ml-2 text-base text-gold tabular-nums">{formatRemain(job.readyAt - now)}</span>
      </p>
      <p className="mt-1 text-sm text-muted">
        Two {SPECIES[job.speciesId].common} pace the pen. They mint nothing until it finishes.
      </p>
      <button
        type="button"
        disabled={cash < job.skip}
        onClick={() => {
          unlockAudio();
          if (!skipFuse(job.id)) {
            sfxDeny();
            return;
          }
          sfxBuy();
          save();
        }}
        className="press mt-3 min-h-11 w-full rounded-full bg-gold font-extrabold text-gold-ink disabled:bg-surface disabled:text-muted"
      >
        Finish now · {job.skip} cash
      </button>
    </div>
  );
}

function TabBar({ tab, setTab }: { tab: Tab; setTab: (tab: Tab) => void }) {
  const needFood = useGame((s) => s.food === 0 && s.coins >= FOOD_PACKS.handful.cost);
  const canHatch = useGame((s) => {
    if (s.dinos.length + s.fuses.length >= s.pens) return false;
    return SPECIES_ORDER.some((id) => {
      const species = SPECIES[id];
      if ((species.mutant || species.limited) && !s.unlocked.includes(id)) return false;
      return s.cash >= species.hatchCost && s.coins >= (species.coinCost ?? 0);
    });
  });

  const items: { id: Tab; label: string; icon: typeof Map; dot: boolean }[] = [
    { id: "park", label: "Park", icon: Map, dot: false },
    { id: "dinos", label: "Dinosaurs", icon: Bone, dot: false },
    { id: "fight", label: "Fight", icon: Swords, dot: false },
    { id: "pantry", label: "Feed", icon: ShoppingBasket, dot: needFood && tab !== "pantry" },
    { id: "hatch", label: "Hatch", icon: Egg, dot: canHatch && tab !== "hatch" },
  ];

  return (
    <nav className="nav-pad shrink-0 border-t border-line bg-surface" aria-label="Ranch">
      <div className="mx-auto flex max-w-lg">
        {items.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-current={active ? "page" : undefined}
              onClick={() => setTab(item.id)}
              className={`press relative flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-[10px] font-extrabold ${
                active ? "text-gold" : "text-muted"
              }`}
            >
              <Icon className="size-5" aria-hidden />
              {item.label}
              {item.dot ? (
                <span className="absolute top-2 right-6 size-2 rounded-full bg-gold" aria-hidden />
              ) : null}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

function Tutorial() {
  const hydrated = useGame((s) => s.hydrated);
  const seenIntro = useGame((s) => s.seenIntro);
  const dismissIntro = useGame((s) => s.dismissIntro);
  const save = useGame((s) => s.save);
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!hydrated || seenIntro) return;
    unlockAudio();
    sfxTutorial(step);
  }, [hydrated, seenIntro, step]);
  if (!hydrated || seenIntro) return null;

  const steps = [
    {
      kicker: "YOUR PARK",
      title: "Extinct Dino World",
      body: "Drag the grounds. Pinch or use All to see every pen. Tap a pen to feed it, store it, or sell it.",
    },
    {
      kicker: "COINS AND FOOD",
      title: "Four bites a level",
      body: "Level 1 takes 1 food, four times. Level 2 takes 2 food, four times. Give one bite, or spend the whole stretch at once. Cash sits with the coins. The trading post swaps coins, cash, and food.",
    },
    {
      kicker: "KINDS",
      title: "Fang, Herd, Hide",
      body: "Fang beats Herd, Herd beats Hide, Hide beats Fang. Cash hatches the regular herd. Giganotosaurus is a huge hunter on that list, not a mutant.",
    },
    {
      kicker: "ROOM",
      title: "Sell, store, fuse",
      body: "Stored animals earn nothing. Sell for half their value in cash, and never more than the shop price, even after you feed them. Fuse two of the same kind at a wall: level 10 takes 10 minutes, then 20, 30, 40, and a perfected 50. Cash can finish a fuse early, and that skip is expensive. Both animals pace the pen until it finishes.",
    },
    {
      kicker: "WAIT",
      title: "Fights and time away",
      body: `Arena waits grow from 3 seconds toward about 40 minutes. The barn breeds mutants you can buy later. Daily goals sit under your coins and refresh at midnight. Away pay is a quarter rate, capped at ${formatCoins(AFK_COIN_CAP)} coins.`,
    },
  ];
  const current = steps[step];
  const last = step === steps.length - 1;

  return (
    <div className="fixed inset-0 z-30 flex items-end justify-center bg-bg/70">
      <div className="nav-pad w-full max-w-md rounded-t-card border-t border-line bg-surface px-5 pt-6 pb-6">
        <p className="text-xs font-extrabold tracking-widest text-gold">{current.kicker}</p>
        <h2 className="mt-1 font-display text-4xl leading-none font-semibold text-balance">{current.title}</h2>
        <p className="mt-3 text-sm text-pretty text-muted">{current.body}</p>
        <p className="mt-3 text-xs font-extrabold tracking-widest text-muted">
          {step + 1} / {steps.length}
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            className="press min-h-12 rounded-full border border-line font-extrabold"
            onClick={() => {
              unlockAudio();
              dismissIntro();
              save();
            }}
          >
            Skip
          </button>
          <button
            type="button"
            className="press min-h-12 rounded-full bg-gold font-extrabold text-gold-ink"
            onClick={() => {
              unlockAudio();
              if (!last) {
                setStep(step + 1);
                return;
              }
              dismissIntro();
              save();
            }}
          >
            {last ? "Enter the park" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}

function ResetDialog({ onClose }: { onClose: () => void }) {
  const reset = useGame((s) => s.reset);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-bg/80 sm:items-center">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="reset-title"
        className="w-full max-w-md rounded-t-card border border-line bg-surface px-5 py-6 sm:rounded-card"
      >
        <h2 id="reset-title" className="font-display text-3xl leading-none font-semibold text-balance">
          Start a new ranch?
        </h2>
        <p className="mt-3 text-sm text-pretty text-muted">
          This herd is released. You keep mute, and start again with one compsognathus, a little food, and a few coins.
        </p>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onClose}
            className="press min-h-11 rounded-full border border-line bg-surface-2 font-extrabold"
          >
            Keep playing
          </button>
          <button
            type="button"
            onClick={() => {
              reset();
              onClose();
            }}
            className="press min-h-11 rounded-full bg-gold font-extrabold text-gold-ink"
          >
            Start over
          </button>
        </div>
      </div>
    </div>
  );
}
