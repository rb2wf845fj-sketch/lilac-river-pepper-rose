import { useState } from "react";
import { SPECIES, SPECIES_ORDER, TRAIT_OF, TRAITS, cpsFor, formatRate, fuseGate, releaseCash } from "@/game/balance";
import { sfxDeny, unlockAudio } from "@/game/audio";
import { useGame, type Dino } from "@/game/store";
import { FuseOffer } from "@/components/game/fuse-offer";
import { RarityName } from "@/components/game/rarity";

export function DinoRoster({ onOpen }: { onOpen: (id: string) => void }) {
  const dinos = useGame((s) => s.dinos);
  const stored = useGame((s) => s.stored);
  const pens = useGame((s) => s.pens);
  const unlocked = useGame((s) => s.unlocked);
  const restoreDino = useGame((s) => s.restoreDino);
  const releaseDino = useGame((s) => s.releaseDino);
  const save = useGame((s) => s.save);
  const fuses = useGame((s) => s.fuses);
  const pennedFull = dinos.length + fuses.length >= pens;

  return (
    <div className="h-full overflow-y-auto px-4 pb-6">
      <h2 className="font-display text-3xl leading-none font-semibold text-balance">Dinosaurs</h2>
      <p className="mt-2 text-sm text-pretty text-muted">
        Tap one in a pen and the park moves there. Stored animals keep their level and earn nothing until you put them back.
      </p>
      <ul className="mt-4 flex flex-col gap-3">
        {dinos.map((dino) => {
          const species = SPECIES[dino.speciesId];
          return (
            <li key={dino.id} className="rounded-card border border-line bg-surface p-3">
              <button type="button" onClick={() => onOpen(dino.id)} className="press flex w-full items-center gap-3 text-left">
                <img src={species.art} alt="" className="h-20 w-20 shrink-0 object-contain" />
                <span className="min-w-0">
                  <span className="block truncate font-display text-2xl leading-none font-semibold">
                    {dino.name}
                    <span className="ml-2 text-base text-gold">Lv {dino.level}</span>
                  </span>
                  <span className="mt-1 block text-sm text-muted">
                    <RarityName id={dino.speciesId} /> · {species.common} · {TRAITS[TRAIT_OF[dino.speciesId]].name} · {formatRate(cpsFor(species, dino.level))}/s
                    {fuseGate(dino.fuseRank, dino.level) ? " · ready to fuse" : dino.fuseRank > 0 ? ` · fuse ${dino.fuseRank}` : ""}
                  </span>
                  <span className="mt-1 block text-sm font-extrabold text-gold">Open enclosure</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <h3 className="mt-8 font-display text-2xl leading-none font-semibold">Storage</h3>
      <p className="mt-2 text-sm text-pretty text-muted">
        {stored.length === 0
          ? "Empty. Store a dinosaur from its pen when you need the space. It stops minting coins."
          : `${stored.length} held. They are not on the ranch, so they mint nothing.`}
      </p>
      <ul className="mt-3 flex flex-col gap-3">
        {stored.map((dino) => (
          <StoredRow
            key={dino.id}
            dino={dino}
            pennedFull={pennedFull}
            onRestore={() => {
              unlockAudio();
              if (!restoreDino(dino.id)) {
                sfxDeny();
                return;
              }
              save();
              onOpen(dino.id);
            }}
            onDelete={() => {
              unlockAudio();
              if (!releaseDino(dino.id)) {
                sfxDeny();
                return;
              }
              save();
            }}
          />
        ))}
      </ul>

      <h3 className="mt-8 font-display text-2xl leading-none font-semibold">All species</h3>
      <ul className="mt-3 grid grid-cols-2 gap-3">
        {SPECIES_ORDER.map((id) => {
          const species = SPECIES[id];
          const penned = dinos.find((dino) => dino.speciesId === id);
          const held = stored.find((dino) => dino.speciesId === id);
          const locked = species.limited && !unlocked.includes(id);
          return (
            <li key={id}>
              <button
                type="button"
                disabled={!penned}
                onClick={() => penned && onOpen(penned.id)}
                className="press flex h-full w-full flex-col rounded-card border border-line bg-surface p-3 text-left disabled:opacity-80"
              >
                <img src={species.art} alt="" className="mx-auto h-24 w-full object-contain" />
                <span className="mt-2 font-display text-xl leading-none font-semibold">{species.common}</span>
                <span className="mt-1 text-xs">
                  <RarityName id={id} />
                </span>
                <span className="mt-1 text-sm text-pretty text-muted">
                  {penned
                    ? `${penned.name} is in a pen`
                    : held
                      ? `${held.name} is in storage`
                      : locked
                        ? id === "rex"
                          ? "Beat Apex in the arena."
                          : id === "dawn"
                            ? "Day 7 gift, or a mythic pack pull."
                            : id === "titan"
                              ? "A fortune in cash. Not an arena prize."
                              : "Unlock it in the arena."
                        : `${species.hatchCost} cash to hatch`}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function StoredRow({
  dino,
  pennedFull,
  onRestore,
  onDelete,
}: {
  dino: Dino;
  pennedFull: boolean;
  onRestore: () => void;
  onDelete: () => void;
}) {
  const species = SPECIES[dino.speciesId];
  const refund = releaseCash(species, dino.level, dino.fuseRank);
  const [confirm, setConfirm] = useState(false);
  return (
    <li className="rounded-card border border-line bg-surface p-3">
      <div className="flex items-center gap-3">
        <img src={species.art} alt="" className="h-16 w-16 shrink-0 object-contain opacity-80" />
        <div className="min-w-0">
          <p className="truncate font-display text-2xl leading-none font-semibold">
            {dino.name}
            <span className="ml-2 text-base text-gold">Lv {dino.level}</span>
          </p>
          <p className="mt-1 text-sm text-muted">
            <RarityName id={dino.speciesId} /> · {species.common} · {TRAITS[TRAIT_OF[dino.speciesId]].name} · not earning
          </p>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <FuseOffer dino={dino} />
        <button
          type="button"
          disabled={pennedFull}
          className="press min-h-11 rounded-full bg-fern text-sm font-extrabold text-fern-ink disabled:bg-surface-2 disabled:text-muted"
          onClick={onRestore}
        >
          {pennedFull ? "Pens full" : "Put in a pen"}
        </button>
        <button
          type="button"
          className={`press min-h-11 rounded-full text-sm font-extrabold ${confirm ? "bg-threat text-white" : "border border-line"}`}
          onClick={() => {
            if (!confirm) {
              setConfirm(true);
              return;
            }
            onDelete();
          }}
        >
          {confirm ? `Sell · +${refund} cash` : "Sell"}
        </button>
      </div>
    </li>
  );
}
