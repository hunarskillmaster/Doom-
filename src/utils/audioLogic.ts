export interface DoomsdayTickProfile {
  phase: 'tick' | 'tock';
  transientHz: number;
  bodyHz: number;
  subHz: number;
  resonanceQ: number;
}

export function getDoomsdayTickProfile(step: number): DoomsdayTickProfile {
  const isTick = Math.abs(Math.floor(step)) % 2 === 0;
  return isTick
    ? {
        phase: 'tick',
        transientHz: 2450,
        bodyHz: 184,
        subHz: 62,
        resonanceQ: 8.5,
      }
    : {
        phase: 'tock',
        transientHz: 1920,
        bodyHz: 142,
        subHz: 52,
        resonanceQ: 7.2,
      };
}
