import { Drumstick } from "lucide-react";
import { FOOD_PACKS, FOOD_PACK_LIST, SECTIONS, formatCoins, type FoodPackId } from "@/game/balance";
import { sfxBuy, sfxDeny, unlockAudio } from "@/game/audio";
import { useGame } from "@/game/store";

function BuyButton({ packId }: { packId: FoodPackId }) {
  const pack = FOOD_PACKS[packId];
  const afford = useGame((s) => s.coins >= pack.cost);
  const buyPack = useGame((s) => s.buyPack);
  const save = useGame((s) => s.save);

  return (
    <button
      type="button"
      disabled={!afford}
      onClick={() => {
        unlockAudio();
        if (!buyPack(packId)) {
          sfxDeny();
          return;
        }
        sfxBuy();
        save();
      }}
      className="press min-h-11 w-full rounded-full bg-gold font-extrabold text-gold-ink disabled:bg-surface-2 disabled:text-muted"
    >
      Buy · {formatCoins(pack.cost)} coins
    </button>
  );
}

export function Pantry() {
  const food = useGame((s) => s.food);

  return (
    <section>
      <h2 className="font-display text-3xl leading-none font-semibold text-balance">Feed</h2>
      <p className="mt-2 text-sm text-pretty text-muted">
        One food. A level takes {SECTIONS} bites, and each bite costs as much food as the level. Level 1 is 1 food, four times. Level 2 is 2 food, four times. You can give one bite or the whole stretch.
      </p>
      <div className="mt-4 flex items-center gap-3 rounded-card border border-line bg-surface px-4 py-3">
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-bg text-[#e07a3d]">
          <Drumstick className="size-6" aria-hidden />
        </span>
        <div>
          <p className="text-xs font-extrabold tracking-widest text-muted">IN STOCK</p>
          <p className="font-display text-3xl leading-none font-semibold tabular-nums">{formatCoins(food)}</p>
        </div>
      </div>
      <ul className="mt-4 flex flex-col gap-3">
        {FOOD_PACK_LIST.map((id) => {
          const pack = FOOD_PACKS[id];
          const each = pack.cost / pack.amount;
          return (
            <li key={id} className="rounded-card border border-line bg-surface p-4">
              <div className="flex items-center gap-3">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-bg text-[#e07a3d]">
                  <Drumstick className="size-6" aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-extrabold">{pack.name}</p>
                  <p className="text-sm text-muted">{pack.blurb}</p>
                </div>
                <p className="text-right">
                  <span className="block font-display text-2xl leading-none font-semibold text-gold tabular-nums">+{pack.amount}</span>
                  <span className="text-xs font-extrabold text-muted">food</span>
                </p>
              </div>
              <p className="mt-3 text-sm text-muted">
                {each < 10 ? each.toFixed(1) : Math.round(each)} coins per bite
              </p>
              <div className="mt-3">
                <BuyButton packId={id} />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
