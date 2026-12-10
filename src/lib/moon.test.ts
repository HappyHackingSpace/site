import { describe, expect, it } from 'vitest'
import { moonLit, moonName, moonPhase } from './moon'

describe('moon', () => {
  it('knows a real full moon', () => {
    // Full moon of 20 Oct 2021, 14:57 UTC.
    const p = moonPhase(Date.UTC(2021, 9, 20, 14, 57))
    expect(moonName(p)).toBe('full moon')
    expect(moonLit(p)).toBeGreaterThan(0.97)
  })

  it('knows a real new moon', () => {
    // New moon of 4 Dec 2021, 07:43 UTC.
    const p = moonPhase(Date.UTC(2021, 11, 4, 7, 43))
    expect(moonName(p)).toBe('new moon')
    expect(moonLit(p)).toBeLessThan(0.03)
  })
})
