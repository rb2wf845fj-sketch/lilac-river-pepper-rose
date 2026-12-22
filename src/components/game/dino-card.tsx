import { useState } from "react";
import {
  SECTIONS,
  MAX_STORED,
  SPECIES,
  TRAIT_OF,
  TRAITS,
  cashForLevel,
  cpsFor,
  foodPerSection,
  formatRate,
  fuseGate,
  levelCap,
  releaseCash,
} from "@/game/balance";
import { sfxDeny, sfxFeed, sfxLevel, unlockAudio } from "@/game/audio";
import { useGame, type Dino } from "@/game/store";
import { FuseOffer } from "@/components/game/fuse-offer";
import { RarityName } from "@/components/game/rarity";

export function DinoCard({
  dino,
  index,
  onOpenPantry,
  dock = false,
}: {
  dino: Dino;
  index: number;
  onOpenPantry: () => void;
  dock?: boolean;
}) {
  const food = useGame((s) => s.food);
  const floater = useGame((s) => s.floaters.find((entry) => entry.dinoId === dino.id) ?? null);
  const feed = useGame((s) => s.feed);
  const rename = useGame((s) => s.rename);
  const save = useGame((s) => s.save);
  const species = SPECIES[dino.speciesId];
  const trait = TRAITS[TRAIT_OF[dino.speciesId]];
  const cap = levelCap(dino.fuseRank);
  const gate = fuseGate(dino.fuseRank, dino.level);
  const grown = dino.level >= cap && !gate;
  const blocked = gate != null;
  const portion = foodPerSection(dino.level);
  const room = Math.max(0, SECTIONS - dino.xp);
  const rate = cpsFor(species, dino.level);
  const nextRate = grown || blocked ? null : cpsFor(species, dino.level + 1);
  const nextCash = grown || blocked ? null : cashForLevel(species, dino.level + 1);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(dino.name);

  function onFeed(sections: number) {
    unlockAudio();
    const result = feed(dino.id, sections);
    if (!result.ok) {
      sfxDeny();
      return;
    }
    if (result.leveled) sfxLevel();
    else sfxFeed();
    save();
  }

  const fillCount = Math.min(room, Math.floor(food / portion));
  const feedButton = grown || blocked ? null : food >= portion ? (
    <div className="flex gap-2">
      <button
        type="button"
        className="press flex min-h-11 items-center gap-2 rounded-full border border-line bg-bg pr-3 pl-1"
        aria-label={`Feed ${dino.name} ${portion} food, ${food} food left`}
        onClick={() => onFeed(1)}
      >
        <img src="/icons/food.png" alt="" className="size-9 object-contain" />
        <span className="text-sm font-extrabold tabular-nums">{portion}</span>
      </button>
      {fillCount > 1 ? (
        <button
          type="button"
          className="press min-h-11 rounded-full bg-gold px-3 text-sm font-extrabold text-gold-ink"
          onClick={() => onFeed(fillCount)}
        >
          Give {fillCount * portion}
        </button>
      ) : null}
    </div>
  ) : (
    <button type="button" onClick={onOpenPantry} className="press min-h-11 shrink-0 rounded-full bg-gold px-4 font-extrabold text-gold-ink">
      Buy food
    </button>
  );

  if (dock) {
    return (
      <article className="rounded-card border border-line bg-surface/95 px-3 py-2 backdrop-blur">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate font-display text-2xl leading-none font-semibold">
              {dino.name}
              <span className="ml-2 text-base text-gold">Lv {dino.level}</span>
            </p>
            <p className="text-sm text-muted">
              {species.common} · {trait.name} · {formatRate(rate)}/s
              {blocked ? ` · fuse to pass ${dino.level}` : grown ? "" : ` · bite ${portion}`}
            </p>
          </div>
          {feedButton}
        </div>
        <PenActions dino={dino} />
      </article>
    );
  }

  return (
    <article className="relative rounded-card border border-line bg-surface px-4 pt-3 pb-4">
      <p className="absolute top-3 right-4 rounded-full bg-bg px-3 py-1 text-sm font-extrabold text-gold tabular-nums">
        Lv {dino.level}
      </p>
      <div className="relative mx-auto grid h-40 place-items-center">
        <span className="absolute bottom-2 h-3 w-28 rounded-full bg-bg" aria-hidden />
        <div key={dino.level} className="sprite-pop relative">
          <img
            src={species.art}
            alt=""
            width={512}
            height={512}
            draggable={false}
            className="dino-bob h-36 w-36 object-contain"
            style={{ animationDelay: `${(index % 5) * 0.28}s` }}
          />
        </div>
        {floater ? (
          <span
            className={`floater pointer-events-none absolute top-2 right-2 text-sm font-extrabold ${
              floater.tone === "cash" ? "text-fern" : "text-gold"
            }`}
          >
            {floater.text}
          </span>
        ) : null}
      </div>

      <div className="mt-1 flex items-end justify-between gap-3">
        {editing ? (
          <input
            autoFocus
            value={draft}
            maxLength={16}
            aria-label={`Rename ${dino.name}`}
            className="w-full rounded-xl border border-line bg-bg px-3 py-2 font-display text-2xl font-semibold text-fg"
            onChange={(event) => setDraft(event.target.value)}
            onBlur={() => {
              rename(dino.id, draft);
              setEditing(false);
              save();
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter") event.currentTarget.blur();
              if (event.key === "Escape") {
                setDraft(dino.name);
                setEditing(false);
              }
            }}
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              setDraft(dino.name);
              setEditing(true);
            }}
            className="press text-left font-display text-3xl leading-none font-semibold"
          >
            {dino.name}
          </button>
        )}
      </div>
      <p className="mt-1 text-sm text-muted">
        <RarityName id={dino.speciesId} /> · {species.common} · {trait.name}
        {dino.fuseRank > 0 ? ` · ${dino.fuseRank >= 5 ? "perfected" : `fuse ${dino.fuseRank}`}` : ""}
      </p>

      <p className="mt-3 text-sm">
        <span className="font-extrabold text-gold tabular-nums">{formatRate(rate)}/s</span>
        <span className="text-muted"> coins now</span>
        {nextRate != null ? (
          <>
            <span className="text-muted"> · next </span>
            <span className="font-extrabold tabular-nums">{formatRate(nextRate)}/s</span>
          </>
        ) : (
          <span className="text-muted"> · fully grown</span>
        )}
      </p>

      <div className="mt-3 flex gap-1" aria-hidden>
        {Array.from({ length: SECTIONS }, (_, index) => (
          <span key={index} className={`h-2 flex-1 rounded-full ${index < dino.xp || grown || blocked ? "bg-gold" : "bg-bg"}`} />
        ))}
      </div>
      <p className="mt-1 text-sm text-muted tabular-nums">
        {grown
          ? "Fully grown · still minting coins"
          : blocked
            ? `Level ${dino.level} is the wall. Fuse two of this kind.`
            : `${dino.xp}/${SECTIONS} bites · ${portion} food each`}
        {nextCash != null ? ` · level-up pays ${nextCash} cash` : ""}
      </p>

      <div className="mt-3">{feedButton}</div>
      <PenActions dino={dino} />
    </article>
  );
}

function PenActions({ dino }: { dino: Dino }) {
  const storeDino = useGame((s) => s.storeDino);
  const releaseDino = useGame((s) => s.releaseDino);
  const save = useGame((s) => s.save);
  const storageFull = useGame((s) => s.stored.length >= MAX_STORED);
  const lastOne = useGame((s) => s.dinos.length + s.stored.length + s.fuses.length <= 1);
  const refund = releaseCash(SPECIES[dino.speciesId], dino.level, dino.fuseRank);
  const [confirm, setConfirm] = useState(false);

  return (
    <div className="mt-2 grid grid-cols-2 gap-2">
      <FuseOffer dino={dino} />
      <button
        type="button"
        disabled={storageFull}
        className="press min-h-11 rounded-full border border-line bg-surface-2 text-sm font-extrabold disabled:text-muted"
        onClick={() => {
          unlockAudio();
          if (!storeDino(dino.id)) {
            sfxDeny();
            return;
          }
          save();
        }}
      >
        {storageFull ? "Storage full" : "Store"}
      </button>
      {confirm ? (
        <button
          type="button"
          className="press min-h-11 rounded-full bg-threat text-sm font-extrabold text-white"
          onClick={() => {
            unlockAudio();
            if (!releaseDino(dino.id)) {
              sfxDeny();
              return;
            }
            save();
          }}
        >
          Sell · +{refund} cash
        </button>
      ) : (
        <button
          type="button"
          disabled={lastOne}
          className="press min-h-11 rounded-full border border-line text-sm font-extrabold disabled:text-muted"
          onClick={() => setConfirm(true)}
        >
          {lastOne ? "Last dinosaur" : "Sell"}
        </button>
      )}
    </div>
  );
}
