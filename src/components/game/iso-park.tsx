import { useEffect, useRef, useState } from "react";
import { MAX_PENS, PEN_COST, SPECIES, formatRemain, type SpeciesId } from "@/game/balance";
import type { BreedJob, FuseJob } from "@/game/store";

type PenDino = { id: string; speciesId: SpeciesId; name: string; level: number; pen: number };

const PENS: readonly { c: number; r: number }[] = [
  { c: 1, r: 1 },
  { c: 3, r: 1 },
  { c: 5, r: 1 },
  { c: 0, r: 2 },
  { c: 2, r: 2 },
  { c: 4, r: 2 },
  { c: 6, r: 2 },
  { c: 1, r: 3 },
  { c: 3, r: 3 },
  { c: 5, r: 3 },
  { c: 0, r: 4 },
  { c: 2, r: 4 },
  { c: 4, r: 4 },
  { c: 6, r: 4 },
  { c: 1, r: 5 },
  { c: 3, r: 5 },
];

const SHOP = { c: 7, r: 6 };
const ARCADE = { c: 5, r: 6 };
const BARN = { c: 8, r: 5 };

const HEIGHT: Partial<Record<SpeciesId, number>> = {
  pip: 78,
  het: 70,
  frill: 84,
  proto: 80,
  plate: 88,
  kent: 96,
  glide: 86,
  dimorph: 68,
  swift: 92,
  deino: 98,
  club: 74,
  euo: 100,
  carno: 104,
  majung: 108,
  allo: 108,
  cerat: 106,
  spino: 118,
  sucho: 116,
  rex: 132,
  carcha: 136,
  titan: 156,
  mapu: 124,
  dawn: 148,
  quetz: 150,
  crestling: 82,
  skim: 78,
  bramble: 92,
  rake: 96,
  brand: 112,
  keel: 122,
  monarch: 140,
  paleon: 158,
};

function dinoHeight(id: SpeciesId) {
  return HEIGHT[id] ?? 96;
}

function place(c: number, r: number) {
  return { left: (c - r) * 118 + 820, top: (c + r) * 74 + 70 };
}

export function IsoPark({
  dinos,
  fuses,
  penCount,
  selectedId,
  focus,
  canBuyPen,
  onSelect,
  onBuyPen,
  onOpenShop,
  onOpenArcade,
  onOpenBarn,
  onSelectFuse,
  breed,
}: {
  dinos: PenDino[];
  fuses: FuseJob[];
  penCount: number;
  selectedId: string | null;
  focus: { id: string; n: number } | null;
  canBuyPen: boolean;
  onSelect: (id: string | null) => void;
  onBuyPen: () => void;
  onOpenShop: () => void;
  onOpenArcade: () => void;
  onOpenBarn: () => void;
  onSelectFuse: (id: string | null) => void;
  breed: BreedJob | null;
}) {
  const view = useRef<HTMLDivElement>(null);
  const camRef = useRef({ x: -280, y: -80 });
  const zoomRef = useRef(1);
  const [cam, setCamState] = useState(camRef.current);
  const [zoom, setZoomState] = useState(1);
  const drag = useRef<{ x: number; y: number; ox: number; oy: number; moved: boolean } | null>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ dist: number; zoom: number; wx: number; wy: number } | null>(null);
  const suppress = useRef(false);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (fuses.length === 0 && !breed) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [fuses.length, breed]);

  function setCam(next: { x: number; y: number }) {
    camRef.current = next;
    setCamState(next);
  }

  function setZoom(next: number) {
    const z = Math.max(0.38, Math.min(1.7, next));
    zoomRef.current = z;
    setZoomState(z);
  }

  function centerOn(c: number, r: number, animate: boolean) {
    const box = view.current?.getBoundingClientRect();
    if (!box) return;
    const p = place(c, r);
    const z = zoomRef.current;
    const target = { x: box.width / 2 - p.left * z, y: box.height / 2 - (p.top + 24) * z };
    if (!animate) {
      setCam(target);
      return;
    }
    const from = camRef.current;
    const start = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const u = Math.min(1, (now - start) / 520);
      const eased = 1 - (1 - u) ** 3;
      setCam({ x: from.x + (target.x - from.x) * eased, y: from.y + (target.y - from.y) * eased });
      if (u < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }

  function zoomAbout(nextZoom: number) {
    const box = view.current?.getBoundingClientRect();
    if (!box) return;
    const z = Math.max(0.38, Math.min(1.7, nextZoom));
    const cx = box.width / 2;
    const cy = box.height / 2;
    const wx = (cx - camRef.current.x) / zoomRef.current;
    const wy = (cy - camRef.current.y) / zoomRef.current;
    setZoom(z);
    setCam({ x: cx - wx * z, y: cy - wy * z });
  }

  function frameAll() {
    const box = view.current?.getBoundingClientRect();
    if (!box) return;
    const count = penCount < MAX_PENS ? penCount + 1 : penCount;
    let minL = Infinity;
    let minT = Infinity;
    let maxL = -Infinity;
    let maxT = -Infinity;
    for (const spot of [...PENS.slice(0, count), SHOP, ARCADE, BARN]) {
      const p = place(spot.c, spot.r);
      minL = Math.min(minL, p.left - 110);
      maxL = Math.max(maxL, p.left + 90);
      minT = Math.min(minT, p.top - 130);
      maxT = Math.max(maxT, p.top + 70);
    }
    const w = Math.max(1, maxL - minL);
    const h = Math.max(1, maxT - minT);
    const z = Math.max(0.38, Math.min(1.15, Math.min(box.width / w, box.height / h) * 0.92));
    setZoom(z);
    setCam({ x: box.width / 2 - ((minL + maxL) / 2) * z, y: box.height / 2 - ((minT + maxT) / 2) * z });
  }

  useEffect(() => {
    centerOn(PENS[0].c, PENS[0].r, false);
    // Mount framing only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!focus) return;
    const dino = dinos.find((entry) => entry.id === focus.id);
    const spot = dino ? PENS[dino.pen] : undefined;
    if (!spot) return;
    return centerOn(spot.c, spot.r, true);
    // Pan only when a roster tap or hatch asks for a pen.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focus]);

  const slots = penCount < MAX_PENS ? penCount + 1 : penCount;

  return (
    <div
      ref={view}
      className="absolute inset-0 touch-none overflow-hidden bg-[#1d3a28]"
      onPointerDown={(event) => {
        pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
        if (pointers.current.size >= 2) {
          drag.current = null;
          const pts = [...pointers.current.values()];
          const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
          const cx = (pts[0].x + pts[1].x) / 2;
          const cy = (pts[0].y + pts[1].y) / 2;
          const z = zoomRef.current;
          pinch.current = { dist, zoom: z, wx: (cx - camRef.current.x) / z, wy: (cy - camRef.current.y) / z };
          return;
        }
        if ((event.target as HTMLElement).closest("button")) return;
        drag.current = { x: event.clientX, y: event.clientY, ox: camRef.current.x, oy: camRef.current.y, moved: false };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (pointers.current.has(event.pointerId)) {
          pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
        }
        if (pointers.current.size >= 2 && pinch.current) {
          const pts = [...pointers.current.values()];
          const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
          const next = Math.max(0.38, Math.min(1.7, pinch.current.zoom * (dist / pinch.current.dist)));
          const cx = (pts[0].x + pts[1].x) / 2;
          const cy = (pts[0].y + pts[1].y) / 2;
          setZoom(next);
          setCam({ x: cx - pinch.current.wx * next, y: cy - pinch.current.wy * next });
          return;
        }
        const current = drag.current;
        if (!current) return;
        const dx = event.clientX - current.x;
        const dy = event.clientY - current.y;
        if (Math.hypot(dx, dy) > 6) current.moved = true;
        setCam({ x: current.ox + dx, y: current.oy + dy });
      }}
      onPointerUp={(event) => {
        pointers.current.delete(event.pointerId);
        if (pointers.current.size < 2) pinch.current = null;
        if (drag.current?.moved) {
          suppress.current = true;
          window.setTimeout(() => {
            suppress.current = false;
          }, 50);
        }
        drag.current = null;
      }}
      onPointerCancel={(event) => {
        pointers.current.delete(event.pointerId);
        pinch.current = null;
        drag.current = null;
      }}
    >
      <div className="absolute top-3 right-3 z-20 flex gap-2">
        <button type="button" aria-label="Zoom out" className="press grid size-11 place-items-center rounded-full border border-[#3d3428] bg-[#1c1814]/90 text-lg font-extrabold text-[#f3ead7]" onClick={() => zoomAbout(zoomRef.current / 1.2)}>
          −
        </button>
        <button type="button" aria-label="See the whole park" className="press min-h-11 rounded-full border border-[#3d3428] bg-[#1c1814]/90 px-3 text-sm font-extrabold text-[#f3ead7]" onClick={frameAll}>
          All
        </button>
        <button type="button" aria-label="Zoom in" className="press grid size-11 place-items-center rounded-full border border-[#3d3428] bg-[#1c1814]/90 text-lg font-extrabold text-[#f3ead7]" onClick={() => zoomAbout(zoomRef.current * 1.2)}>
          +
        </button>
      </div>
      <div
        className="absolute top-0 left-0 h-[1280px] w-[1900px]"
        style={{
          transform: `translate(${cam.x}px, ${cam.y}px) scale(${zoom})`,
          transformOrigin: "0 0",
          backgroundColor: "#1a2416",
          backgroundImage: "url(/park/ground.jpg)",
          backgroundSize: "cover",
        }}
      >
        {PENS.slice(0, slots).map((spot, index) => {
          const sale = index >= penCount;
          const dino = sale ? undefined : dinos.find((entry) => entry.pen === index);
          const job = sale ? undefined : fuses.find((entry) => entry.pen === index);
          const p = place(spot.c, spot.r);
          const selected = dino?.id === selectedId;
          const wait = job ? formatRemain(Math.max(0, job.readyAt - now)) : "";
          return (
            <div
              key={`${spot.c}-${spot.r}`}
              className="absolute"
              style={{ left: p.left - 86, top: p.top - 108, width: 172, height: 176, zIndex: selected ? 30 : spot.c + spot.r }}
            >
              <button
                type="button"
                aria-label={
                  sale
                    ? canBuyPen
                      ? `Buy an enclosure for ${PEN_COST} coins`
                      : `Enclosure costs ${PEN_COST} coins`
                    : job
                      ? `${job.name} is fusing, ${wait} left`
                      : dino
                        ? `${dino.name}, level ${dino.level}, ${SPECIES[dino.speciesId].common}`
                        : "Empty enclosure"
                }
                onClick={() => {
                  if (suppress.current) return;
                  if (sale) {
                    onBuyPen();
                    return;
                  }
                  if (job) {
                    onSelect(null);
                    onSelectFuse(job.id);
                    return;
                  }
                  onSelectFuse(null);
                  onSelect(dino?.id ?? null);
                }}
                className="absolute inset-x-1 bottom-0 h-[112px]"
              >
                <Yard selected={selected || Boolean(job)} sale={sale} fusing={Boolean(job)} />
                {sale ? (
                  <span className="absolute inset-x-0 bottom-6 flex flex-col items-center text-[#f6efe4]">
                    <img src="/icons/coin.png" alt="" className="size-5 object-contain" />
                    <span className="text-xs font-extrabold">{PEN_COST} coins</span>
                  </span>
                ) : dino || job ? null : (
                  <span className="absolute inset-x-0 bottom-7 text-center text-[11px] font-extrabold tracking-wide text-[#f6efe4]">
                    OPEN
                  </span>
                )}
              </button>
              {job ? (
                <span className="pointer-events-none absolute inset-x-0 bottom-6 flex items-end justify-center">
                  <span className="fuse-sway-a">
                    <img
                      src={SPECIES[job.speciesId].art}
                      alt=""
                      draggable={false}
                      className="dino-bob w-auto object-contain drop-shadow-[0_10px_6px_rgba(0,0,0,0.45)]"
                      style={{ height: Math.round(dinoHeight(job.speciesId) * 0.62) }}
                    />
                  </span>
                  <span className="fuse-sway-b">
                    <img
                      src={SPECIES[job.speciesId].art}
                      alt=""
                      draggable={false}
                      className="dino-bob w-auto object-contain drop-shadow-[0_10px_6px_rgba(0,0,0,0.45)]"
                      style={{ height: Math.round(dinoHeight(job.speciesId) * 0.62), animationDelay: "0.4s" }}
                    />
                  </span>
                </span>
              ) : dino ? (
                <span className="pointer-events-none absolute inset-x-0 bottom-8 flex justify-center">
                  <img
                    src={SPECIES[dino.speciesId].art}
                    alt=""
                    draggable={false}
                    className="dino-bob w-auto max-w-[150px] object-contain drop-shadow-[0_10px_6px_rgba(0,0,0,0.45)]"
                    style={{ height: dinoHeight(dino.speciesId), animationDelay: `${index * 0.17}s` }}
                  />
                </span>
              ) : null}
              {job ? (
                <span className="pointer-events-none absolute top-0 right-1 left-1 truncate border border-[#c6a15a]/40 bg-[#14110e]/88 px-2 py-1 text-center text-xs font-extrabold text-[#f3eadc]">
                  Fusing · {wait}
                </span>
              ) : dino ? (
                <span className="pointer-events-none absolute top-0 right-1 left-1 truncate border border-[#c6a15a]/40 bg-[#14110e]/88 px-2 py-1 text-center text-xs font-extrabold text-[#f3eadc]">
                  {dino.name} · Lv {dino.level}
                </span>
              ) : null}
            </div>
          );
        })}
        <ShopBuilding onClick={onOpenShop} />
        <ArcadeBuilding onClick={onOpenArcade} />
        <BarnBuilding breed={breed} now={now} onClick={onOpenBarn} />
      </div>
    </div>
  );
}

function Yard({ selected, sale, fusing = false }: { selected: boolean; sale: boolean; fusing?: boolean }) {
  return (
    <span className="absolute inset-0">
      <img
        src="/park/pen.png"
        alt=""
        draggable={false}
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-contain"
        style={{ filter: sale ? "grayscale(0.35) brightness(0.72)" : fusing ? "sepia(0.25) saturate(1.1)" : undefined }}
      />
      {selected ? <span className="pointer-events-none absolute inset-1 border-2 border-[#c6a15a]" /> : null}
    </span>
  );
}

function ShopBuilding({ onClick }: { onClick: () => void }) {
  return <PhotoBuilding spot={SHOP} src="/park/shop.png" title="Trading post" label="SHOP" onClick={onClick} />;
}

function ArcadeBuilding({ onClick }: { onClick: () => void }) {
  return <PhotoBuilding spot={ARCADE} src="/park/arcade.png" title="Arcade" label="PLAY" onClick={onClick} />;
}

function PhotoBuilding({
  spot,
  src,
  title,
  label,
  onClick,
}: {
  spot: { c: number; r: number };
  src: string;
  title: string;
  label: string;
  onClick: () => void;
}) {
  const p = place(spot.c, spot.r);
  return (
    <div className="absolute" style={{ left: p.left - 78, top: p.top - 148, width: 156, height: 184, zIndex: spot.c + spot.r + 2 }}>
      <button type="button" aria-label={title} onClick={onClick} className="absolute inset-0">
        <img src={src} alt="" draggable={false} decoding="async" className="h-full w-full object-contain drop-shadow-[0_10px_8px_rgba(0,0,0,0.45)]" />
        <span className="absolute inset-x-3 top-1 border border-[#c6a15a]/40 bg-[#14110e]/88 px-1 py-0.5 text-center text-[11px] font-extrabold tracking-wide text-[#f3eadc]">
          {label}
        </span>
      </button>
    </div>
  );
}

function BarnBuilding({ breed, now, onClick }: { breed: BreedJob | null; now: number; onClick: () => void }) {
  const p = place(BARN.c, BARN.r);
  const wait = breed ? formatRemain(Math.max(0, breed.readyAt - now)) : "";
  return (
    <div className="absolute" style={{ left: p.left - 86, top: p.top - 168, width: 172, height: 208, zIndex: BARN.c + BARN.r + 4 }}>
      <button
        type="button"
        aria-label={breed ? `Breeding barn, ${breed.name}, ${wait} left` : "Breeding barn"}
        onClick={onClick}
        className="absolute inset-0"
      >
        <img src="/park/barn.png" alt="" draggable={false} decoding="async" className="h-full w-full object-contain drop-shadow-[0_10px_8px_rgba(0,0,0,0.45)]" />
        <span className="absolute inset-x-4 top-1 border border-[#c6a15a]/40 bg-[#14110e]/88 px-1 py-0.5 text-center text-[11px] font-extrabold tracking-wide text-[#f3eadc]">
          BARN
        </span>
        <span className="absolute inset-x-2 bottom-0 border border-[#c6a15a]/30 bg-[#14110e]/80 text-center text-[11px] font-extrabold text-[#f3eadc]">
          {breed ? `Breeding · ${wait}` : "Breed"}
        </span>
      </button>
      {breed ? (
        <span className="pointer-events-none absolute inset-x-0 bottom-8 flex items-end justify-center">
          <span className="fuse-sway-a">
            <img
              src={SPECIES[breed.parentA.speciesId].art}
              alt=""
              draggable={false}
              className="dino-bob w-auto object-contain drop-shadow-[0_8px_4px_rgba(0,0,0,0.55)]"
              style={{ height: Math.round(dinoHeight(breed.parentA.speciesId) * 0.42) }}
            />
          </span>
          <span className="fuse-sway-b">
            <img
              src={SPECIES[breed.parentB.speciesId].art}
              alt=""
              draggable={false}
              className="dino-bob w-auto object-contain drop-shadow-[0_8px_4px_rgba(0,0,0,0.55)]"
              style={{ height: Math.round(dinoHeight(breed.parentB.speciesId) * 0.42), animationDelay: "0.35s" }}
            />
          </span>
        </span>
      ) : null}
    </div>
  );
}
