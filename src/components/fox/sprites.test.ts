import { describe, expect, it } from 'vitest'
import { cells, COLS, idleFace, paths, POSES, ROWS, SIDE, skating, SKATER_COLS, SKATER_ROWS, SPACE_FOX, swim, SWIM_FRAMES, TOP, twinkles, snorkelling, SWIMMER_COLS, SWIMMER_ROWS } from './sprites'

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

  it('skates inside its grid, in its beanie, on blades, faceless from behind', () => {
    for (const kick of [0, 1, 2, 3, 4] as const)
      for (const lean of [0, 1, 2] as const)
        for (const crouch of [false, true]) {
          const fox = skating({ kick, lean, crouch, pompom: true, tail: true, reach: true })
          for (const [x, y] of fox) expect(x >= 0 && x < SKATER_COLS && y >= 0 && y < SKATER_ROWS).toBe(true)
          for (const c of ['R', 'E', 'H']) expect(fox.some(cell => cell[2] === c)).toBe(true)
          // The lean and the crouch move cells; they never add or lose any.
          expect(fox.length).toBe(skating({ kick, crouch, reach: true }).length)
        }
    expect(skating({ back: true }).some(([, , c]) => c === 'E' || c === 'K')).toBe(false)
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

describe('snorkelling', () => {
  it('draws the diving fox in its mask and snorkel on every frame, inside the sprite', () => {
    for (const heading of [-1, 1] as const)
      for (const trail of [0, 1, 2] as const)
        for (let frame = 0; frame < SWIM_FRAMES; frame++) {
          const fox = snorkelling(frame, { heading, trail })
          expect(fox.some(([, , c]) => c === 'B')).toBe(true)
          expect(fox.some(([, , c]) => c === 'H')).toBe(true)
          expect(fox.every(([x, y]) => x >= 0 && x < SWIMMER_COLS && y >= 0 && y < SWIMMER_ROWS)).toBe(true)
        }
  })
  it('keeps the head, mask and snorkel where they are whichever way it swims', () => {
    const head = (heading: -1 | 1) => snorkelling(0, { heading }).filter(([, , c]) => 'BHEWK'.includes(c) && c !== 'W').map(c => c.join()).sort()
    expect(head(1)).toEqual(head(-1))
    expect(head(1).some(c => c.endsWith('E'))).toBe(true)
  })
  it('swings the body and tail to the other side to swim the other way', () => {
    const body = (heading: -1 | 1) => snorkelling(0, { heading }).filter(([, y, c]) => y > 11 && c === 'Y').map(([x]) => x)
    expect(Math.max(...body(-1))).toBeGreaterThan(Math.max(...body(1)))
    expect(Math.min(...body(1))).toBeLessThan(Math.min(...body(-1)))
  })
  it('trails its legs behind the head when it swims and hangs them straight to turn', () => {
    const feet = (trail: 0 | 2) => Math.max(...snorkelling(0, { trail }).filter(([, y]) => y > 12).map(([x]) => x))
    expect(feet(2)).toBeGreaterThan(feet(0))
  })
  it('closes its eyes to blink', () => {
    const eyes = (blink: boolean) => snorkelling(0, { blink }).filter(([, , c]) => c === 'E').length
    expect(eyes(true)).toBeLessThan(eyes(false))
  })
})
