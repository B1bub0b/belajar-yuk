let sharedAudioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') {
    return null;
  }
  const AudioCtx =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) {
    return null;
  }
  if (!sharedAudioContext) {
    sharedAudioContext = new AudioCtx();
  }
  if (sharedAudioContext.state === 'suspended') {
    sharedAudioContext.resume().catch(() => {});
  }
  return sharedAudioContext;
}

function playTone(
  frequency: number,
  durationMs: number,
  type: OscillatorType,
  gainPeak = 0.08,
  endFrequency?: number
): void {
  const ctx = getAudioContext();
  if (!ctx) {
    return;
  }
  const now = ctx.currentTime;
  const durationSec = durationMs / 1000;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);
  if (endFrequency !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(endFrequency, now + durationSec);
  }
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

export function playChargeSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 110, 'triangle', 0.07);
  setTimeout(() => playTone(659.25, 140, 'triangle', 0.07), 85);
}

export function playCorrectSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(587.33, 95, 'triangle', 0.08);
  setTimeout(() => playTone(880, 150, 'triangle', 0.08), 80);
}

export function playCriticalSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(659.25, 85, 'triangle', 0.09);
  setTimeout(() => playTone(880, 100, 'triangle', 0.09), 65);
  setTimeout(() => playTone(1174.66, 170, 'triangle', 0.095), 135);
}

export function playLaserSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(960, 190, 'sawtooth', 0.06, 260);
  setTimeout(() => playTone(1240, 120, 'sine', 0.05, 520), 40);
}

export function playWrongSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(250, 160, 'sawtooth', 0.065, 175);
  setTimeout(() => playTone(170, 210, 'triangle', 0.06, 120), 120);
}

export function playShieldHitSound(enabled: boolean): void {
  playWrongSound(enabled);
}

export function playVictorySound(enabled: boolean): void {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, idx) => {
    setTimeout(() => playTone(freq, 160, 'triangle', 0.08), idx * 105);
  });
}
