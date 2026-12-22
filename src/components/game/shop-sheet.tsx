import { useState } from "react";
import { X } from "lucide-react";
import {
  CASH_SELL_COIN,
  COIN_BUY_CASH,
  DINO_PACKS,
  FOOD_SELL_CASH,
  PACK_LIST,
  RARITY_OF,
  SPECIES,
  formatCoins,
  type ExchangeKind,
  type GrantWhere,
  type PackId,
  type SpeciesId,
} from "@/game/balance";
import { sfxBuy, sfxDeny, sfxHatch, unlockAudio } from "@/game/audio";
import { useGame } from "@/game/store";
import { RarityName } from "@/components/game/rarity";

const PACK_TONE: Record<PackId, { paper: string; band: string; ink: string }> = {
  brush: { paper: "#c4a574", band: "#f6efe4", ink: "#3f2c1c" },
  wild: { paper: "#3c6b4a", band: "#e7f2df", ink: "#102418" },
  apex: { paper: "#8a3030", band: "#f3d2a8", ink: "#2a1010" },
};

export function ShopSheet({ onClose }: { onClose: () => void }) {
  const coins = useGame((s) => Math.floor(s.coins));
  const cash = useGame((s) => s.cash);
  const food = useGame((s) => s.food);
  const sealed = useGame((s) => s.sealed);
  const exchange = useGame((s) => s.exchange);
  const openDinoPack = useGame((s) => s.openDinoPack);
  const revealPack = useGame((s) => s.revealPack);
  const save = useGame((s) => s.save);
  const [shown, setShown] = useState<{ speciesId: SpeciesId; where: GrantWhere } | null>(null);

  function trade(kind: ExchangeKind, count: number) {
    unlockAudio();
    if (!exchange(kind, count)) {
      sfxDeny();
      return;
    }
    sfxBuy();
    save();
  }

  function buyPack(id: PackId) {
    unlockAudio();
    if (!openDinoPack(id)) {
      sfxDeny();
      return;
    }
    sfxBuy();
    save();
  }

  function rip() {
    unlockAudio();
    const result = revealPack();
    if (!result) {
      sfxDeny();
      return;
    }
    sfxHatch();
    save();
    setShown(result);
  }

  return (
    <div className="fixed inset-0 z-30 flex items-end justify-center bg-[#120e0a]/80 sm:items-center">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="shop-title"
        className="nav-pad relative flex max-h-[92dvh] w-full max-w-md flex-col overflow-hidden rounded-t-[28px] border border-[#6b4a2e] bg-[#2a1c12] sm:rounded-[28px]"
      >
        <div className="relative shrink-0 overflow-hidden px-5 pt-4 pb-3">
          <div className="absolute inset-x-0 top-0 flex h-3">
            {Array.from({ length: 12 }, (_, index) => (
              <span key={index} className={`h-full flex-1 ${index % 2 ? "bg-[#e6a23c]" : "bg-[#3caf7a]"}`} />
            ))}
          </div>
          <div className="absolute inset-x-0 top-3 h-2 bg-[#1a120c]" />
          <div className="mt-4 flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-extrabold tracking-[0.28em] text-[#e6a23c]">EST. RANCH GOODS</p>
              <h2 id="shop-title" className="font-display text-4xl leading-none font-semibold text-[#f6efe4]">
                Trading Post
              </h2>
            </div>
            <button type="button" aria-label="Close shop" onClick={onClose} className="press grid size-11 place-items-center rounded-full bg-[#1a120c] text-[#f6efe4]">
              <X className="size-5" />
            </button>
          </div>
          <p className="mt-2 text-sm text-pretty text-[#d7c4a2]">A timber counter. The post keeps a cut, so trading in a circle loses money.</p>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto bg-[#3a2a1c] px-4 pt-4 pb-6">
          <div className="grid grid-cols-3 gap-2">
            <Purse label="coins" value={formatCoins(coins)} icon="/icons/coin.png" />
            <Purse label="cash" value={formatCoins(cash)} icon="/icons/cash.png" />
            <Purse label="food" value={formatCoins(food)} icon="/icons/food.png" />
          </div>

          <div className="mt-4 rounded-2xl border-4 border-[#5a3a24] bg-[#24180f] p-3 shadow-[inset_0_8px_0_#1a120c]">
            <p className="text-xs font-extrabold tracking-widest text-[#e6a23c]">COUNTER</p>
            <ul className="mt-2 flex flex-col gap-2">
              <TradeRow
                title={`${COIN_BUY_CASH} coins → 1 cash`}
                a="1"
                b="10"
                disabledA={coins < COIN_BUY_CASH}
                disabledB={coins < COIN_BUY_CASH * 10}
                onA={() => trade("coinsToCash", 1)}
                onB={() => trade("coinsToCash", 10)}
              />
              <TradeRow
                title={`1 cash → ${CASH_SELL_COIN} coins`}
                a="1"
                b="10"
                disabledA={cash < 1}
                disabledB={cash < 10}
                onA={() => trade("cashToCoins", 1)}
                onB={() => trade("cashToCoins", 10)}
              />
              <TradeRow
                title="2 cash → 100 food"
                a="2 cash"
                b="10 cash"
                disabledA={cash < 2}
                disabledB={cash < 10}
                onA={() => trade("cashToFood", 2)}
                onB={() => trade("cashToFood", 10)}
              />
              <TradeRow
                title={`${FOOD_SELL_CASH} food → 1 cash`}
                a="1"
                b="10"
                disabledA={food < FOOD_SELL_CASH}
                disabledB={food < FOOD_SELL_CASH * 10}
                onA={() => trade("foodToCash", 1)}
                onB={() => trade("foodToCash", 10)}
              />
            </ul>
          </div>

          <div className="mt-4 rounded-2xl border-4 border-[#5a3a24] bg-[#4a3424] p-3">
            <p className="text-xs font-extrabold tracking-widest text-[#f6efe4]">SHELF · PACKS</p>
            <p className="mt-1 text-sm text-pretty text-[#e7d3b4]">Odds are on the crate. Buying puts a sealed pack in your hands. Tap it to open.</p>
            <ul className="mt-3 flex flex-col gap-3">
              {PACK_LIST.map((id) => {
                const pack = DINO_PACKS[id];
                const tone = PACK_TONE[id];
                return (
                  <li key={id} className="rounded-2xl bg-[#24180f] p-3">
                    <div className="flex gap-3">
                      <Crate tone={tone} name={pack.name} />
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-2xl leading-none font-semibold text-[#f6efe4]">{pack.name}</p>
                        <p className="mt-1 text-sm text-pretty text-[#d7c4a2]">{pack.blurb}</p>
                        <p className="mt-2 flex items-center gap-1 text-sm font-extrabold text-[#9fe0c0]">
                          <img src="/icons/cash.png" alt="" className="size-4 object-contain" />
                          {formatCoins(pack.cost)} cash
                        </p>
                      </div>
                    </div>
                    <ul className="mt-3 flex flex-col gap-1">
                      {pack.odds.map((odd) => (
                        <li key={odd.id} className="flex items-center gap-2 text-xs text-[#f6efe4]">
                          <span className="w-[7.2rem] truncate">
                            {SPECIES[odd.id].common}
                            <span className="text-[#d7c4a2]"> · </span>
                            <RarityName id={odd.id} />
                          </span>
                          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#1a120c]">
                            <span className="block h-full rounded-full bg-[#e6a23c]" style={{ width: `${Math.max(odd.p, 1.5)}%` }} />
                          </span>
                          <span className="w-10 text-right font-extrabold tabular-nums">{odd.p}%</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      disabled={Boolean(sealed) || cash < pack.cost}
                      onClick={() => buyPack(id)}
                      className="press mt-3 min-h-11 w-full rounded-full bg-[#e6a23c] font-extrabold text-[#1c1712] disabled:bg-[#3a2a1c] disabled:text-[#8a7560]"
                    >
                      {sealed ? "Open the pack you are holding" : cash < pack.cost ? `Need ${formatCoins(pack.cost - cash)} cash` : "Buy sealed pack"}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        {sealed && !shown ? <SealedPack packId={sealed.packId} onOpen={rip} /> : null}
        {shown ? (
          <div className="absolute inset-0 z-10 flex items-end justify-center bg-[#120e0a]/80 sm:items-center">
            <PullCard pull={shown} onClose={() => setShown(null)} />
          </div>
        ) : null}
      </div>
    </div>
  );
}

function Purse({ label, value, icon }: { label: string; value: string; icon: string }) {
  return (
    <div className="rounded-2xl border border-[#6b4a2e] bg-[#24180f] px-2 py-2 text-center text-[#f6efe4]">
      <img src={icon} alt="" className="mx-auto size-6 object-contain" />
      <p className="mt-1 truncate text-sm font-extrabold tabular-nums">{value}</p>
      <p className="sr-only">{label}</p>
    </div>
  );
}

function TradeRow({
  title,
  a,
  b,
  disabledA,
  disabledB,
  onA,
  onB,
}: {
  title: string;
  a: string;
  b: string;
  disabledA: boolean;
  disabledB: boolean;
  onA: () => void;
  onB: () => void;
}) {
  return (
    <li className="flex items-center gap-2 rounded-xl bg-[#3a2a1c] px-2 py-2">
      <p className="min-w-0 flex-1 text-sm font-extrabold text-[#f6efe4]">{title}</p>
      <button type="button" disabled={disabledA} onClick={onA} className="press min-h-11 min-w-11 rounded-full border border-[#c4a574] px-3 text-sm font-extrabold text-[#f6efe4] disabled:text-[#8a7560]">
        {a}
      </button>
      <button type="button" disabled={disabledB} onClick={onB} className="press min-h-11 rounded-full bg-[#e6a23c] px-3 text-sm font-extrabold text-[#1c1712] disabled:bg-[#3a2a1c] disabled:text-[#8a7560]">
        {b}
      </button>
    </li>
  );
}

function Crate({ tone, name }: { tone: { paper: string; band: string; ink: string }; name: string }) {
  return (
    <div className="relative h-24 w-16 shrink-0 rounded-lg shadow-[0_6px_0_#1a120c]" style={{ background: tone.paper }}>
      <span className="absolute inset-x-0 top-1/2 h-3 -translate-y-1/2" style={{ background: tone.band }} />
      <span className="absolute top-0 bottom-0 left-1/2 w-3 -translate-x-1/2" style={{ background: tone.band }} />
      <span className="absolute inset-x-1 bottom-1 text-center text-[8px] font-extrabold tracking-wide" style={{ color: tone.ink }}>
        {name.split(" ")[0]}
      </span>
    </div>
  );
}

function SealedPack({ packId, onOpen }: { packId: PackId; onOpen: () => void }) {
  const tone = PACK_TONE[packId];
  const pack = DINO_PACKS[packId];
  return (
    <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#120e0a]/88 px-6">
      <button type="button" onClick={onOpen} className="press flex flex-col items-center" aria-label={`Open the ${pack.name}`}>
        <span className="relative block h-72 w-48 rounded-3xl shadow-[0_18px_0_#1a120c]" style={{ background: tone.paper }}>
          <span className="absolute inset-x-0 top-1/2 h-8 -translate-y-1/2" style={{ background: tone.band }} />
          <span className="absolute top-0 bottom-0 left-1/2 w-8 -translate-x-1/2" style={{ background: tone.band }} />
          <span className="absolute inset-x-4 top-8 text-center font-display text-3xl leading-none font-semibold" style={{ color: tone.ink }}>
            {pack.name}
          </span>
          <span className="absolute inset-x-6 bottom-8 rounded-full px-2 py-2 text-center text-sm font-extrabold" style={{ background: tone.ink, color: tone.band }}>
            Tap to open
          </span>
        </span>
        <span className="mt-4 text-sm font-extrabold text-[#f6efe4]">The odds were on the shelf. This one is still sealed.</span>
      </button>
    </div>
  );
}

function PullCard({
  pull,
  onClose,
}: {
  pull: { speciesId: SpeciesId; where: GrantWhere };
  onClose: () => void;
}) {
  const species = SPECIES[pull.speciesId];
  const where = pull.where === "pen" ? "It took a pen." : pull.where === "storage" ? "It went to storage." : "It is waiting at the gate.";
  return (
    <div className="w-full max-w-sm rounded-t-[28px] border border-[#6b4a2e] bg-[#2a1c12] px-5 py-6 text-[#f6efe4] sm:rounded-[28px]">
      <p className="text-xs font-extrabold tracking-widest text-[#e6a23c]">{RARITY_OF[pull.speciesId].toUpperCase()}</p>
      <img src={species.art} alt="" className="mx-auto mt-3 h-44 w-full object-contain" />
      <h3 className="mt-2 text-center font-display text-3xl leading-none font-semibold">{species.common}</h3>
      <p className="mt-2 text-center text-sm text-[#d7c4a2]">{where}</p>
      <button type="button" onClick={onClose} className="press mt-4 min-h-11 w-full rounded-full bg-[#e6a23c] font-extrabold text-[#1c1712]">
        Keep it
      </button>
    </div>
  );
}
