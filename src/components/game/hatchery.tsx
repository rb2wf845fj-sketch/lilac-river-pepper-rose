import { useState } from "react";
import { MAX_PENS, PEN_COST, SPECIES, SPECIES_ORDER, formatCoins, formatRate, type SpeciesId } from "@/game/balance";
import { sfxBuy, sfxDeny, sfxHatch, unlockAudio } from "@/game/audio";
import { useGame } from "@/game/store";
import { RarityName } from "@/components/game/rarity";

export function Hatchery({ onHatched }: { onHatched: () => void }) {
  const cash = useGame((s) => s.cash);
  const coins = useGame((s) => s.coins);
  const dinos = useGame((s) => s.dinos);
  const fuses = useGame((s) => s.fuses);
  const stored = useGame((s) => s.stored);
  const pens = useGame((s) => s.pens);
  const full = dinos.length + fuses.length >= pens;
  const save = useGame((s) => s.save);
  const unlocked = useGame((s) => s.unlocked);
  const hatch = useGame((s) => s.hatch);
  const buyPen = useGame((s) => s.buyPen);
  const maxed = pens >= MAX_PENS;
  const [tab, setTab] = useState<"regular" | "mutant">("regular");
  const list = SPECIES_ORDER.filter((id) => (tab === "mutant" ? SPECIES[id].mutant : !SPECIES[id].mutant));

  function onHatch(id: SpeciesId) {
    unlockAudio();
    if (!hatch(id)) {
      sfxDeny();
      return;
    }
    sfxHatch();
    save();
    onHatched();
  }

  return (
    <section>
      <h2 className="font-display text-3xl leading-none font-semibold text-balance">Hatchery</h2>
      <p className="mt-2 text-sm text-pretty text-muted">
        Cash hatches the regular herd. Mutants are bred in the barn first, then bought again with a pile of coins and some cash. Pens {dinos.length + fuses.length}/{pens}.
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <button type="button" onClick={() => setTab("regular")} className={`press min-h-11 rounded-full font-extrabold ${tab === "regular" ? "bg-gold text-gold-ink" : "border border-line"}`}>
          Regular
        </button>
        <button type="button" onClick={() => setTab("mutant")} className={`press min-h-11 rounded-full font-extrabold ${tab === "mutant" ? "bg-gold text-gold-ink" : "border border-line"}`}>
          Mutants
        </button>
      </div>
      <div className="mt-4 rounded-card border border-line bg-surface p-4">
        <p className="font-extrabold">Buy a pen</p>
        <p className="mt-1 text-sm text-pretty text-muted">
          {maxed ? "The grounds are as large as they get." : `Another enclosure is ${PEN_COST} coins. You have ${pens} of ${MAX_PENS}.`}
        </p>
        <button
          type="button"
          disabled={maxed || coins < PEN_COST}
          onClick={() => {
            unlockAudio();
            if (!buyPen()) {
              sfxDeny();
              return;
            }
            sfxBuy();
            save();
          }}
          className="press mt-3 min-h-11 w-full rounded-full bg-gold font-extrabold text-gold-ink disabled:bg-surface-2 disabled:text-muted"
        >
          {maxed ? "No more pens" : `Buy pen · ${formatCoins(PEN_COST)} coins`}
        </button>
      </div>
      <ul className="mt-4 flex flex-col gap-3">
        {list.map((id) => {
          const species = SPECIES[id];
          const owned = [...dinos, ...stored].filter((dino) => dino.speciesId === id).length;
          const locked = species.mutant ? !unlocked.includes(id) : species.limited && !unlocked.includes(id);
          const coinCost = species.coinCost ?? 0;
          const afford = !locked && !full && cash >= species.hatchCost && coins >= coinCost;
          const label = locked
            ? species.mutant && species.parents
              ? `Breed ${SPECIES[species.parents[0]].common} with ${SPECIES[species.parents[1]].common}`
              : id === "dawn" || id === "quetz"
                ? "Mythic · day 7, a pack, or cash"
                : id === "titan" || id === "mapu"
                  ? "A fortune in cash. Not an arena prize."
                  : "Win it in the arena"
            : full
              ? "Pens are full"
              : afford
                ? species.mutant
                  ? `Buy · ${formatCoins(coinCost)} coins + ${formatCoins(species.hatchCost)} cash`
                  : `Hatch · ${formatCoins(species.hatchCost)} cash`
                : species.mutant
                  ? `Need ${formatCoins(coinCost)} coins and ${formatCoins(species.hatchCost)} cash`
                  : `Need ${formatCoins(Math.max(0, species.hatchCost - cash))} cash`;
          return (
            <li key={id} className="rounded-card border border-line bg-surface p-4">
              <div className="flex items-center gap-3">
                <img src={species.art} alt="" width={512} height={512} draggable={false} className="h-20 w-20 shrink-0 object-contain" />
                <div className="min-w-0 flex-1">
                  <p className="font-display text-2xl leading-none font-semibold">{species.common}</p>
                  <p className="mt-1 text-xs">
                    <RarityName id={id} />
                  </p>
                  <p className="mt-1 text-sm text-pretty text-muted">{species.blurb}</p>
                </div>
              </div>
              <p className="mt-3 text-sm">
                <span className="font-extrabold text-gold tabular-nums">{formatRate(species.baseCps)}/s</span>
                <span className="text-muted"> at level 1 · levels pay {species.cashBase}+ cash</span>
              </p>
              <p className="mt-1 text-sm text-muted">Owned · {owned}</p>
              <button
                type="button"
                disabled={!afford}
                onClick={() => onHatch(id)}
                className="press mt-3 min-h-11 w-full rounded-full bg-fern font-extrabold text-fern-ink disabled:bg-surface-2 disabled:text-muted"
              >
                {label}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
