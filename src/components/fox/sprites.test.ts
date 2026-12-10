import { describe, expect, it } from 'vitest'
import { cells, COLS, idleFace, paths, POSES, ROWS } from './sprites'

describe('fox sprites', () => {
  it('keeps every pose on the same grid', () => {
    for (const rows of Object.values(POSES)) {
      expect(rows).toHaveLength(ROWS)
      for (const row of rows) expect(row).toHaveLength(COLS)
    }
  })

  it('draws paths from the same cells', () => {
    const n = cells('sit').length
    const drawn = Object.values(paths('sit')).reduce((sum, d) => sum + (d.match(/M/g)?.length ?? 0), 0)
    expect(drawn).toBe(n)
  })

  it('blinks briefly and is the same fox at the same moment', () => {
    expect(idleFace(1000, 2)).toEqual(idleFace(1000, 2))
    const blinks = Array.from({ length: 430 }, (_, i) => idleFace(i * 10).blink).filter(Boolean).length
    expect(blinks).toBeGreaterThan(0)
    expect(blinks).toBeLessThan(43)
  })
})
