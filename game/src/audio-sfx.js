// Original WebAudio sound effects: oscillator chimes for finds, hints, mistakes and
// the win fanfare. No audio files, everything is synthesised in the browser.
let audioCtx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ensureContext() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function tone(freq, start, dur, type, gain) {
  const ctx = ensureContext();
  if (!ctx || muted) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type || 'sine';
  osc.frequency.setValueAtTime(freq, ctx.currentTime + start);
  amp.gain.setValueAtTime(gain || 0.16, ctx.currentTime + start);
  amp.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + dur);
  osc.connect(amp).connect(ctx.destination);
  osc.start(ctx.currentTime + start);
  osc.stop(ctx.currentTime + start + dur + 0.02);
}

export function playFindChime(combo) {
  const base = 660 + Math.min(combo, 8) * 55;
  tone(base, 0, 0.16, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.22, 'sine', 0.16);
  tone(base * 2, 0.14, 0.26, 'triangle', 0.12);
}
export function playWrongBuzz() {
  tone(160, 0, 0.22, 'sawtooth', 0.08);
  tone(118, 0.05, 0.24, 'sawtooth', 0.07);
}
export function playHintChime() {
  tone(880, 0, 0.14, 'triangle', 0.14);
  tone(1174, 0.1, 0.2, 'triangle', 0.13);
  tone(1568, 0.2, 0.3, 'sine', 0.1);
}
export function playClickTick() { tone(520, 0, 0.06, 'triangle', 0.08); }
export function playWinFanfare() {
  [523, 659, 784, 1046, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.34, 'triangle', 0.16));
}
export function playTimeWarning() { tone(990, 0, 0.1, 'square', 0.05); }
