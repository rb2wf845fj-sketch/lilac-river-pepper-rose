import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import { DAY_MS, JUMP_CAP, JUMP_COST, WHEEL, formatClock } from "@/game/balance";
import { sfxBuy, sfxDeny, sfxWin, unlockAudio } from "@/game/audio";
import { useGame } from "@/game/store";
import { DinoJump } from "@/components/game/dino-jump";

const SLICE = ["#e6a23c", "#e07a5a", "#3caf7a", "#f6efe4", "#7eb6e6", "#c49be0", "#d7b56a", "#7ec8c4"];

export function ArcadeSheet({ onClose }: { onClose: () => void }) {
  const [jump, setJump] = useState(false);
  if (jump) return <DinoJump onClose={() => setJump(false)} />;
  return (
    <div className="fixed inset-0 z-30 flex items-end justify-center bg-[#07060d]/80 sm:items-center">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="arcade-title"
        className="nav-pad max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-t-[28px] border-4 border-[#3a2a55] bg-[#161022] px-4 pt-4 pb-6 sm:rounded-[28px]"
      >
        <div className="rounded-2xl bg-[#2a1848] px-3 py-3 shadow-[inset_0_-8px_0_#100818]">
          <div className="mb-2 flex justify-between px-1">
            {Array.from({ length: 10 }, (_, index) => (
              <span key={index} className={`size-3 rounded-full ${index % 2 ? "bg-[#e6a23c]" : "bg-[#f3b6c8]"} shadow-[0_0_8px_currentColor]`} />
            ))}
          </div>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-extrabold tracking-[0.28em] text-[#f3b6c8]">OPEN ALL NIGHT</p>
              <h2 id="arcade-title" className="font-display text-4xl leading-none font-semibold text-[#f6efe4]">
                Arcade
              </h2>
            </div>
            <button type="button" aria-label="Close arcade" onClick={onClose} className="press grid size-11 place-items-center rounded-full bg-[#100818] text-[#f6efe4]">
              <X className="size-5" />
            </button>
          </div>
        </div>
        <Wheel />
        <div className="mt-4 overflow-hidden rounded-2xl border-4 border-[#241818] bg-[#1a120c]">
          <div className="flex items-center justify-between bg-[#3a2420] px-3 py-2">
            <p className="font-display text-2xl leading-none font-semibold text-[#f6efe4]">Fern Run</p>
            <span className="rounded-full bg-[#e6a23c] px-2 py-1 text-[10px] font-extrabold text-[#1c1712]">{JUMP_COST} CASH</span>
          </div>
          <div className="relative h-24 bg-gradient-to-b from-[#243044] to-[#1d3a28]">
            <span className="absolute bottom-3 left-6 h-10 w-8 rounded-t-full bg-[#f6efe4]" />
            <span className="absolute right-10 bottom-3 h-8 w-3 bg-[#2f6a38]" />
            <span className="absolute right-16 bottom-3 h-12 w-3 bg-[#245832]" />
            <span className="absolute inset-x-0 bottom-0 h-3 bg-[#6b4a2e]" />
          </div>
          <div className="px-3 py-3">
            <p className="text-sm text-pretty text-[#d7c4a2]">
              A cabinet on the floor. {JUMP_COST} cash to start. One cash every three clears, and it stops paying at {JUMP_CAP}.
            </p>
            <button type="button" onClick={() => setJump(true)} className="press mt-3 min-h-11 w-full rounded-full bg-[#e6a23c] font-extrabold text-[#1c1712]">
              Insert cash
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Wheel() {
  const wheelAt = useGame((s) => s.wheelAt);
  const spinWheel = useGame((s) => s.spinWheel);
  const save = useGame((s) => s.save);
  const [now, setNow] = useState(() => Date.now());
  const [spin, setSpin] = useState(0);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const left = Math.max(0, wheelAt + DAY_MS - now);
  const ready = wheelAt <= 0 || left <= 0;
  const slices = useMemo(() => wheelSlices(), []);

  return (
    <div className="mt-4 rounded-2xl border-4 border-[#3a2a55] bg-[#100818] p-3">
      <div className="flex items-center justify-between">
        <p className="font-display text-2xl leading-none font-semibold text-[#f6efe4]">Prize wheel</p>
        <span className="text-xs font-extrabold text-[#f3b6c8]">1 spin a day</span>
      </div>
      <div className="relative mx-auto mt-3 size-[280px]">
        <span className="absolute top-0 left-1/2 z-10 -translate-x-1/2 border-x-[10px] border-t-[16px] border-x-transparent border-t-[#e6a23c]" />
        <svg viewBox="0 0 280 280" className="size-full drop-shadow-[0_10px_0_#07060d]">
          <g style={{ transform: `rotate(${spin}deg)`, transformOrigin: "140px 140px", transition: busy ? "transform 3.8s cubic-bezier(0.12, 0.7, 0.08, 1)" : "none" }}>
            {slices.map((slice) => (
              <g key={slice.id}>
                <path d={slice.d} fill={slice.fill} stroke="#161022" strokeWidth="2" />
                <text
                  x={slice.x}
                  y={slice.y}
                  fill={slice.ink}
                  fontSize="11"
                  fontWeight="800"
                  textAnchor="middle"
                  transform={`rotate(${slice.rot}, ${slice.x}, ${slice.y})`}
                >
                  <tspan x={slice.x} dy="-2">
                    {slice.top}
                  </tspan>
                  <tspan x={slice.x} dy="12">
                    {slice.bottom}
                  </tspan>
                </text>
              </g>
            ))}
            <circle cx="140" cy="140" r="22" fill="#161022" stroke="#e6a23c" strokeWidth="4" />
          </g>
        </svg>
      </div>
      <button
        type="button"
        disabled={!ready || busy}
        onClick={() => {
          unlockAudio();
          const spun = spinWheel();
          if (!spun) {
            sfxDeny();
            return;
          }
          sfxBuy();
          save();
          const center = spun.index * 45 + 22.5;
          setBusy(true);
          setSpin((value) => value + 360 * 6 + ((360 - center - (value % 360) + 360) % 360));
          window.setTimeout(() => {
            sfxWin();
            setBusy(false);
          }, 3900);
        }}
        className="press mt-3 min-h-12 w-full rounded-full bg-[#e6a23c] font-extrabold text-[#1c1712] disabled:bg-[#2a1848] disabled:text-[#8a7aa0]"
      >
        {busy ? "Spinning" : ready ? "Spin the wheel" : `Next spin ${formatClock(left)}`}
      </button>
    </div>
  );
}

function wheelSlices() {
  const cx = 140;
  const cy = 140;
  const r = 132;
  return WHEEL.map((prize, index) => {
    const a0 = ((index * 45 - 90) * Math.PI) / 180;
    const a1 = (((index + 1) * 45 - 90) * Math.PI) / 180;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const mid = (((index + 0.5) * 45 - 90) * Math.PI) / 180;
    const [top, ...rest] = prize.label.split(" ");
    return {
      id: prize.id,
      d: `M ${cx} ${cy} L ${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1} Z`,
      fill: SLICE[index],
      ink: index === 3 || index === 6 || index === 7 ? "#1c1712" : "#1c1712",
      x: cx + r * 0.64 * Math.cos(mid),
      y: cy + r * 0.64 * Math.sin(mid),
      rot: (index + 0.5) * 45,
      top,
      bottom: rest.join(" ") || "prize",
    };
  });
}
