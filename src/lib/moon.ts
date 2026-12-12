const SYNODIC_DAYS = 29.530588853
// A known new moon: 6 Jan 2000, 18:14 UTC.
const NEW_MOON = Date.UTC(2000, 0, 6, 18, 14)

/** 0 is new moon, 0.5 is full, back to 1. Good to within a day, which is all a drawing needs. */
export function moonPhase(t: number) {
  const days = (t - NEW_MOON) / 86_400_000
  return (((days / SYNODIC_DAYS) % 1) + 1) % 1
}

/** Share of the disc that is lit, 0 to 1. */
export const moonLit = (phase: number) => (1 - Math.cos(2 * Math.PI * phase)) / 2

export function moonName(phase: number) {
  const names = ['new moon', 'waxing crescent', 'first quarter', 'waxing gibbous', 'full moon', 'waning gibbous', 'last quarter', 'waning crescent']
  return names[Math.round(phase * 8) % 8]
}
