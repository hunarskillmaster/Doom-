export interface ThemeNote {
  leadHz: number;
  bassHz: number;
  durationSec: number;
  accent: boolean;
}

export const DOOM_APPARITION_DURATION_MS = 5000;
export const MIN_MASK_INTERVAL_MS = 14000;
export const MAX_MASK_INTERVAL_MS = 28000;

// Brooding D harmonic minor motif (16 steps)
export const DOOM_THEME_SEQUENCE: ThemeNote[] = [
  {leadHz: 146.83, bassHz: 73.42, durationSec: 0.65, accent: true},
  {leadHz: 146.83, bassHz: 73.42, durationSec: 0.32, accent: false},
  {leadHz: 155.56, bassHz: 73.42, durationSec: 0.65, accent: true},
  {leadHz: 146.83, bassHz: 73.42, durationSec: 0.32, accent: false},
  {leadHz: 174.61, bassHz: 58.27, durationSec: 0.65, accent: true},
  {leadHz: 164.81, bassHz: 58.27, durationSec: 0.32, accent: false},
  {leadHz: 138.59, bassHz: 55.0, durationSec: 0.85, accent: true},
  {leadHz: 146.83, bassHz: 73.42, durationSec: 0.95, accent: true},
  {leadHz: 220.0, bassHz: 73.42, durationSec: 0.65, accent: true},
  {leadHz: 233.08, bassHz: 58.27, durationSec: 0.35, accent: false},
  {leadHz: 220.0, bassHz: 58.27, durationSec: 0.65, accent: true},
  {leadHz: 174.61, bassHz: 65.41, durationSec: 0.45, accent: false},
  {leadHz: 164.81, bassHz: 55.0, durationSec: 0.55, accent: true},
  {leadHz: 155.56, bassHz: 55.0, durationSec: 0.45, accent: false},
  {leadHz: 138.59, bassHz: 55.0, durationSec: 0.65, accent: true},
  {leadHz: 146.83, bassHz: 73.42, durationSec: 1.1, accent: true},
];

export function getDoomThemeNote(step: number): ThemeNote {
  const len = DOOM_THEME_SEQUENCE.length;
  const idx = ((Math.floor(step) % len) + len) % len;
  return DOOM_THEME_SEQUENCE[idx];
}

export function computeNextMaskDelayMs(randomUnit: number): number {
  const clamped = Math.min(1, Math.max(0, randomUnit));
  return Math.round(
    MIN_MASK_INTERVAL_MS + clamped * (MAX_MASK_INTERVAL_MS - MIN_MASK_INTERVAL_MS),
  );
}

export interface ApparitionEnvelope {
  faceOpacity: number;
  lightningFlash: number;
  active: boolean;
}

export function computeDoomApparitionEnvelope(
  elapsedMs: number,
  durationMs = DOOM_APPARITION_DURATION_MS,
): ApparitionEnvelope {
  if (elapsedMs < 0 || elapsedMs >= durationMs) {
    return {faceOpacity: 0, lightningFlash: 0, active: false};
  }

  const p = elapsedMs / durationMs;

  // Smooth fade in (0..0.15), eerie hold (0.15..0.75), dissolve out (0.75..1.0)
  let faceOpacity = 1;
  if (p < 0.15) {
    faceOpacity = p / 0.15;
  } else if (p > 0.75) {
    faceOpacity = Math.max(0, (1 - p) / 0.25);
  }

  // Two emerald lightning flashes during the 5-second mask reveal
  const burst1 = Math.exp(-Math.pow((p - 0.08) / 0.045, 2));
  const burst2 = 0.82 * Math.exp(-Math.pow((p - 0.48) / 0.04, 2));
  const lightningFlash = Math.min(1, burst1 + burst2);

  return {
    faceOpacity: Number(faceOpacity.toFixed(3)),
    lightningFlash: Number(lightningFlash.toFixed(3)),
    active: true,
  };
}
