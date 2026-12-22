import { getAudio, subscribeAudio } from "@/game/audio";

type Mode = "ranch" | "battle";

let wanted: Mode = "ranch";
let playing: Mode | null = null;
let master: GainNode | null = null;
let source: AudioBufferSourceNode | null = null;
const buffers = new Map<Mode, AudioBuffer>();

function renderBuffer(ctx: AudioContext, mode: Mode) {
  const sr = 22050;
  const dur = mode === "ranch" ? 16 : 8;
  const length = Math.floor(sr * dur);
  const buffer = ctx.createBuffer(1, length, sr);
  const data = buffer.getChannelData(0);
  const beat = 60 / (mode === "ranch" ? 78 : 100);
  const melody =
    mode === "ranch"
      ? [293.66, 349.23, 440, 523.25, 440, 349.23, 329.63, 293.66, 261.63, 293.66, 349.23, 392, 349.23, 329.63, 293.66, 261.63]
      : [293.66, 261.63, 220, 196, 220, 261.63, 174.61, 196];
  const hook = [523.25, 659.25, 587.33, 523.25];
  const pad = mode === "ranch" ? [73.42, 110, 146.83, 174.61] : [55, 82.41, 110, 130.81];
  let noise = 0;
  let peak = 0.0001;
  for (let i = 0; i < length; i += 1) {
    const t = i / sr;
    const step = Math.floor(t / beat) % melody.length;
    const lt = (t % beat) / beat;
    let sample = 0;
    for (const freq of pad) {
      sample += Math.sin(2 * Math.PI * freq * t) * 0.045;
      sample += Math.sin(2 * Math.PI * freq * 1.004 * t) * 0.02;
    }
    sample *= 0.72 + 0.28 * Math.sin(2 * Math.PI * 0.07 * t);
    const env = Math.sin(Math.min(1, lt * 1.4) * Math.PI) * Math.exp(-lt * (mode === "ranch" ? 1.35 : 2.1));
    sample += Math.sin(2 * Math.PI * melody[step] * t) * env * 0.08;
    if (mode === "ranch" && step % 2 === 0) {
      const hookNote = hook[(step / 2) % hook.length];
      sample += Math.sin(2 * Math.PI * hookNote * t) * env * 0.035;
    }
    if (lt < 0.06) {
      sample += Math.sin(2 * Math.PI * (mode === "ranch" ? 82 : 49) * t) * (1 - lt / 0.06) * (mode === "ranch" ? 0.05 : 0.1);
    }
    const white = ((i * 17) % 1000) / 500 - 1;
    noise += 0.035 * (white - noise);
    sample += noise * (mode === "ranch" ? 0.012 : 0.028);
    data[i] = sample;
    peak = Math.max(peak, Math.abs(sample));
  }
  const gain = 0.82 / peak;
  const fadeN = Math.floor(sr * 0.06);
  for (let i = 0; i < length; i += 1) {
    let fade = 1;
    if (i < fadeN) fade = i / fadeN;
    else if (i > length - fadeN) fade = (length - i) / fadeN;
    data[i] *= gain * fade;
  }
  return buffer;
}

function stop() {
  if (!source) return;
  try {
    source.stop();
  } catch {
    // Already stopped.
  }
  source.disconnect();
  source = null;
  playing = null;
}

function syncMusic() {
  const { ctx, muted } = getAudio();
  if (!ctx || ctx.state !== "running" || muted) {
    stop();
    return;
  }
  if (!master) {
    master = ctx.createGain();
    master.gain.value = 0.0001;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 2400;
    master.connect(filter);
    filter.connect(ctx.destination);
  }
  if (playing === wanted && source) return;
  stop();
  let buffer = buffers.get(wanted);
  if (!buffer) {
    buffer = renderBuffer(ctx, wanted);
    buffers.set(wanted, buffer);
  }
  const node = ctx.createBufferSource();
  node.buffer = buffer;
  node.loop = true;
  node.connect(master);
  node.start();
  source = node;
  playing = wanted;
  const now = ctx.currentTime;
  master.gain.cancelScheduledValues(now);
  master.gain.setValueAtTime(0.0001, now);
  master.gain.exponentialRampToValueAtTime(wanted === "ranch" ? 0.11 : 0.09, now + 0.7);
}

export function setMusicMode(mode: Mode) {
  wanted = mode;
  syncMusic();
}

if (typeof window !== "undefined") subscribeAudio(syncMusic);
