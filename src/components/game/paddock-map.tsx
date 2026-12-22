import { useEffect, useRef, useState } from "react";
import { SPECIES } from "@/game/balance";
import { useGame } from "@/game/store";

type Drag =
  | { kind: "pan"; x: number; y: number; ox: number; oy: number }
  | { kind: "dino"; id: string; pointer: number; moved: boolean };

export function PaddockMap({
  selectedId,
  onSelect,
}: {
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  const dinos = useGame((s) => s.dinos);
  const moveDino = useGame((s) => s.moveDino);
  const save = useGame((s) => s.save);
  const viewRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  const [pan, setPan] = useState({ x: -80, y: -60 });
  const [mapOk, setMapOk] = useState(true);

  useEffect(() => {
    const view = viewRef.current;
    const world = worldRef.current;
    if (!view || !world) return;
    const x = view.clientWidth / 2 - world.offsetWidth * 0.46;
    const y = view.clientHeight / 2 - world.offsetHeight * 0.58;
    setPan(clamp(view, world, x, y));
  }, []);

  function clamp(view: HTMLElement, world: HTMLElement, x: number, y: number) {
    return {
      x: Math.min(0, Math.max(view.clientWidth - world.offsetWidth, x)),
      y: Math.min(0, Math.max(view.clientHeight - world.offsetHeight, y)),
    };
  }

  function onPanDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget && (event.target as HTMLElement).closest("[data-dino]")) return;
    const view = viewRef.current;
    const world = worldRef.current;
    if (!view || !world) return;
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Pan still tracks from the move events that do arrive.
    }
    drag.current = { kind: "pan", x: event.clientX, y: event.clientY, ox: pan.x, oy: pan.y };
  }

  function onDinoDown(event: React.PointerEvent<HTMLButtonElement>, id: string) {
    event.stopPropagation();
    onSelect(id);
    drag.current = { kind: "dino", id, pointer: event.pointerId, moved: false };
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // A lost pointer should still allow the drag that already started.
    }
  }

  function onMove(event: React.PointerEvent) {
    const current = drag.current;
    const view = viewRef.current;
    const world = worldRef.current;
    if (!current || !view || !world) return;
    if (current.kind === "pan") {
      setPan(clamp(view, world, current.ox + event.clientX - current.x, current.oy + event.clientY - current.y));
      return;
    }
    const rect = world.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) return;
    const dx = event.movementX;
    const dy = event.movementY;
    if (Math.abs(dx) + Math.abs(dy) > 0) current.moved = true;
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    moveDino(current.id, x, y);
  }

  function onUp() {
    const current = drag.current;
    drag.current = null;
    if (current?.kind === "dino" && current.moved) save();
  }

  return (
    <div
      ref={viewRef}
      className="relative h-[52dvh] min-h-64 touch-none overflow-hidden rounded-card border border-line"
      onPointerDown={onPanDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      <div
        ref={worldRef}
        className="park-ground absolute h-[175%] w-[200%]"
        style={{ transform: `translate(${pan.x}px, ${pan.y}px)` }}
      >
        {mapOk ? (
          <img
            src="/park/paddock.jpg"
            alt=""
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
            onError={() => setMapOk(false)}
          />
        ) : null}
        <div className="pointer-events-none absolute inset-0 bg-bg/25" />
        {dinos.map((dino) => {
          const species = SPECIES[dino.speciesId];
          const selected = dino.id === selectedId;
          return (
            <button
              key={dino.id}
              type="button"
              data-dino={dino.id}
              aria-label={`Move ${dino.name}`}
              className={`absolute z-10 flex w-16 -translate-x-1/2 -translate-y-1/2 flex-col items-center ${
                selected ? "z-20" : ""
              }`}
              style={{ left: `${dino.x}%`, top: `${dino.y}%` }}
              onPointerDown={(event) => onDinoDown(event, dino.id)}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
            >
              <img
                src={species.art}
                alt=""
                draggable={false}
                className={`h-16 w-16 object-contain drop-shadow-lg ${selected ? "scale-110" : ""}`}
              />
              <span
                className={`mt-0.5 max-w-20 truncate rounded-full px-2 py-0.5 text-xs font-extrabold ${
                  selected ? "bg-gold text-gold-ink" : "bg-bg/80 text-fg"
                }`}
              >
                {dino.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
