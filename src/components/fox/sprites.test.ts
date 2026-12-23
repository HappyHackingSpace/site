import { describe, expect, it } from 'vitest'
import { cells, COLS, idleFace, paths, POSES, ROWS, SIDE, skating, SPACE_FOX, STRIDE_NAMES, swim, SWIM_FRAMES, TOP, twinkles } from './sprites'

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

  it('wears a beanie on request, leaving its eyes and the bare fox alone', () => {
    for (const pose of ['sit', 'sleep'] as const) {
      const bare = cells(pose)
      const hat = cells(pose, { hat: true })
      expect(bare.some(([, , c]) => c === 'R')).toBe(false)
      expect(hat.some(([, , c]) => c === 'R')).toBe(true)
      expect(hat.filter(([, , c]) => c === 'E')).toEqual(bare.filter(([, , c]) => c === 'E'))
    }
  })

  it('skates on the same grid, in its beanie, faceless from behind', () => {
    for (const stride of STRIDE_NAMES) {
      const front = skating(stride)
      for (const [x, y] of front) expect(x >= 0 && x < COLS && y >= 0 && y < ROWS).toBe(true)
      expect(front.some(([, , c]) => c === 'R')).toBe(true)
      expect(front.some(([, , c]) => c === 'E')).toBe(true)
      expect(skating(stride, true).some(([, , c]) => c === 'E' || c === 'K')).toBe(false)
    }
  })

  it('twinkles grow from a dot to a cross and back, and never all at once', () => {
    const sizes = Array.from({ length: 8 }, (_, f) => twinkles(f).length)
    expect(sizes).toEqual([1, 1, 1, 4, 4, 4, 5, 5])
    for (let f = 0; f < 60; f++) expect(twinkles(f).length).toBeLessThan(15)
  })

  it('wears its helmet over the same fox', () => {
    SPACE_FOX.forEach((row, y) =>
      [...row].forEach((c, x) => {
        if (!'.HG'.includes(c)) expect(c).toBe(POSES.sit[y - TOP][x - SIDE])
      })
    )
  })

  it('swims in frames the size of the helmeted fox', () => {
    for (let k = 0; k < SWIM_FRAMES; k++) {
      const f = swim(k)
      expect(f.length).toBe(SPACE_FOX.length)
      expect(f.every(row => row.length === SPACE_FOX[0].length)).toBe(true)
    }
    expect(swim(0)).not.toEqual(swim(SWIM_FRAMES / 2))
  })
})
