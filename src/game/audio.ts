let ctx: AudioContext | null = null;
let muted = false;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((fn) => fn());
}

export function subscribeAudio(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function getAudio() {
  return { ctx, muted };
}

export function setMuted(next: boolean) {
  muted = next;
  emit();
}

export function unlockAudio() {
  if (typeof window === "undefined") return;
  const AC =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return;
  if (!ctx) ctx = new AC();
  if (ctx.state === "suspended") void ctx.resume().then(emit);
  else emit();
}

function tone(freq: number, dur: number, type: OscillatorType, gain: number, delay = 0) {
  if (!ctx || muted || ctx.state !== "running") return;
  const t = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp);
  amp.connect(ctx.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

export function sfxFeed() {
  tone(620, 0.07, "triangle", 0.045);
  tone(880, 0.06, "sine", 0.03, 0.045);
}

export function sfxLevel() {
  tone(523, 0.1, "triangle", 0.05);
  tone(659, 0.1, "triangle", 0.05, 0.08);
  tone(784, 0.12, "triangle", 0.05, 0.16);
  tone(1046, 0.18, "sine", 0.04, 0.24);
}

export function sfxBuy() {
  tone(440, 0.07, "sine", 0.04);
  tone(660, 0.09, "sine", 0.03, 0.05);
}

export function sfxHatch() {
  tone(392, 0.11, "triangle", 0.05);
  tone(523, 0.12, "triangle", 0.05, 0.09);
  tone(659, 0.14, "sine", 0.045, 0.18);
  tone(784, 0.2, "sine", 0.035, 0.28);
}

export function sfxDeny() {
  tone(196, 0.12, "sine", 0.03);
}

export function sfxHit() {
  tone(140, 0.08, "sawtooth", 0.03);
  tone(90, 0.1, "sine", 0.04, 0.02);
}

export function sfxWin() {
  tone(392, 0.1, "triangle", 0.045);
  tone(494, 0.12, "triangle", 0.04, 0.08);
  tone(587, 0.16, "sine", 0.04, 0.16);
}

export function sfxLose() {
  tone(220, 0.14, "sine", 0.04);
  tone(160, 0.2, "triangle", 0.035, 0.1);
}

export function sfxTutorial(step = 0) {
  const base = 340 + step * 36;
  tone(base, 0.07, "sine", 0.04);
  tone(base * 1.25, 0.1, "triangle", 0.028, 0.06);
}
