import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { SPECIES, SPECIES_ORDER, formatRemain } from "@/game/balance";
import { sfxDeny, sfxHatch, unlockAudio } from "@/game/audio";
import { useGame } from "@/game/store";

export function BarnSheet({ onClose }: { onClose: () => void }) {
  const dinos = useGame((s) => s.dinos);
  const stored = useGame((s) => s.stored);
  const breed = useGame((s) => s.breed);
  const cash = useGame((s) => s.cash);
  const startBreed = useGame((s) => s.startBreed);
  const skipBreed = useGame((s) => s.skipBreed);
  const save = useGame((s) => s.save);
  const herd = [...dinos, ...stored];
  const recipes = SPECIES_ORDER.filter((id) => SPECIES[id].mutant);

  return (
    <div className="fixed inset-0 z-30 flex items-end justify-center bg-[#120e0a]/80 sm:items-center">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="barn-title"
        className="nav-pad flex max-h-[92dvh] w-full max-w-md flex-col overflow-hidden rounded-t-[28px] border-4 border-[#6b4428] bg-[#24180f] sm:rounded-[28px]"
      >
        <div className="flex items-start justify-between gap-3 px-4 pt-4">
          <div>
            <p className="text-[10px] font-extrabold tracking-[0.28em] text-[#e6a23c]">HAY AND HEAT</p>
            <h2 id="barn-title" className="font-display text-4xl leading-none font-semibold text-[#f6efe4]">
              Breeding barn
            </h2>
          </div>
          <button type="button" aria-label="Close the barn" onClick={onClose} className="press grid size-11 place-items-center rounded-full bg-[#1a120c] text-[#f6efe4]">
            <X className="size-5" />
          </button>
        </div>
        <p className="px-4 pt-2 text-sm text-pretty text-[#d7c4a2]">
          Pair two different kinds. They pace the barn, then come home with a mutant. Cash can finish the wait.
        </p>
        <div className="min-h-0 flex-1 overflow-y-auto px-4 pt-3 pb-6">
          {breed ? <BreedingNow cash={cash} onSkip={() => { unlockAudio(); if (!skipBreed()) { sfxDeny(); return; } sfxHatch(); save(); }} /> : null}
          <ul className="mt-3 flex flex-col gap-3">
            {recipes.map((id) => {
              const species = SPECIES[id];
              const parents = species.parents;
              if (!parents) return null;
              const left = herd.find((dino) => dino.speciesId === parents[0]);
              const right = herd.find((dino) => dino.speciesId === parents[1] && dino.id !== left?.id);
              const ready = Boolean(left && right) && !breed;
              return (
                <li key={id} className="rounded-2xl border border-[#6b4a2e] bg-[#3a2a1c] p-3">
                  <div className="flex items-center gap-2">
                    <img src={SPECIES[parents[0]].art} alt="" className="h-14 w-14 object-contain" />
                    <span className="text-sm font-extrabold text-[#e6a23c]">+</span>
                    <img src={SPECIES[parents[1]].art} alt="" className="h-14 w-14 object-contain" />
                    <span className="text-sm font-extrabold text-[#e6a23c]">→</span>
                    <img src={species.art} alt="" className="h-14 w-14 object-contain" />
                  </div>
                  <p className="mt-2 font-display text-2xl leading-none font-semibold text-[#f6efe4]">{species.common}</p>
                  <p className="mt-1 text-sm text-pretty text-[#d7c4a2]">
                    {SPECIES[parents[0]].common} with {SPECIES[parents[1]].common}. {Math.round((species.breedSeconds ?? 0) / 60)} min, or {species.breedSkip} cash to finish.
                  </p>
                  <button
                    type="button"
                    disabled={!ready}
                    onClick={() => {
                      if (!left || !right) return;
                      unlockAudio();
                      if (!startBreed(left.id, right.id)) {
                        sfxDeny();
                        return;
                      }
                      sfxHatch();
                      save();
                    }}
                    className="press mt-3 min-h-11 w-full rounded-full bg-[#3caf7a] font-extrabold text-[#102418] disabled:bg-[#24180f] disabled:text-[#8a7560]"
                  >
                    {breed ? "Barn is busy" : ready ? `Breed ${left?.name} and ${right?.name}` : "Need both parents on the ranch"}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}

function BreedingNow({ cash, onSkip }: { cash: number; onSkip: () => void }) {
  const breed = useGame((s) => s.breed);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  if (!breed) return null;
  const species = SPECIES[breed.mutantId];
  const short = Math.max(0, breed.skip - cash);
  return (
    <div className="rounded-2xl border border-[#e6a23c] bg-[#1a120c] p-3">
      <p className="font-display text-2xl leading-none font-semibold text-[#f6efe4]">
        Breeding · <span className="text-[#e6a23c] tabular-nums">{formatRemain(breed.readyAt - now)}</span>
      </p>
      <div className="relative mt-3 h-28 overflow-hidden rounded-xl bg-[#3a2a1c]">
        <Parent art={SPECIES[breed.parentA.speciesId].art} className="fuse-sway-a left-6" />
        <Parent art={SPECIES[breed.parentB.speciesId].art} className="fuse-sway-b right-6" />
      </div>
      <p className="mt-2 text-sm text-[#d7c4a2]">
        {breed.parentA.name} and {breed.parentB.name} are making a {species.common}. They are not minting coins.
      </p>
      <button
        type="button"
        disabled={short > 0}
        onClick={onSkip}
        className="press mt-3 min-h-11 w-full rounded-full bg-[#e6a23c] font-extrabold text-[#1c1712] disabled:bg-[#3a2a1c] disabled:text-[#8a7560]"
      >
        {short > 0 ? `Need ${short} more cash` : `Finish now · ${breed.skip} cash`}
      </button>
    </div>
  );
}

function Parent({ art, className }: { art: string; className: string }) {
  return (
    <span className={`absolute bottom-2 ${className}`}>
      <img src={art} alt="" className="dino-bob h-24 w-24 object-contain" />
    </span>
  );
}
