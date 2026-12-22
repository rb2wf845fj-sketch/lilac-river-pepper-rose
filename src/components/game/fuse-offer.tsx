import { SPECIES, formatWait, fuseGate } from "@/game/balance";
import { sfxDeny, sfxHatch, unlockAudio } from "@/game/audio";
import { findFusePartner, useGame, type Dino } from "@/game/store";

export function FuseOffer({ dino }: { dino: Dino }) {
  const gate = fuseGate(dino.fuseRank, dino.level);
  const partner = useGame((s) => (gate ? findFusePartner(dino, [...s.dinos, ...s.stored]) : null));
  const cash = useGame((s) => s.cash);
  const fuseDino = useGame((s) => s.fuseDino);
  const save = useGame((s) => s.save);
  if (!gate) return null;
  const species = SPECIES[dino.speciesId];
  const short = Math.max(0, gate.cost - cash);
  const wait = formatWait(gate.seconds * 1000);
  if (!partner) {
    return (
      <p className="col-span-2 text-center text-xs text-pretty text-muted">
        Need another level {gate.fromLevel} {species.common}. Fuse takes {wait} and {gate.cost} cash.
      </p>
    );
  }
  return (
    <button
      type="button"
      className="press col-span-2 min-h-14 rounded-full bg-fern px-3 py-2 text-sm font-extrabold text-fern-ink"
      onClick={() => {
        unlockAudio();
        if (!fuseDino(dino.id)) {
          sfxDeny();
          return;
        }
        sfxHatch();
        save();
      }}
    >
      <span className="block">
        Fuse with {partner.name}
        {short > 0 ? ` · need ${short} cash` : ""}
      </span>
      <span className="block text-xs font-bold opacity-80">
        {gate.cost} cash · {wait} · becomes Lv {gate.toLevel}
      </span>
    </button>
  );
}
