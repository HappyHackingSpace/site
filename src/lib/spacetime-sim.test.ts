import { describe, expect, it } from 'vitest'
import { PATTERNS, SIZE, simulate, stamp, step } from './spacetime-sim'

const live = (g: Uint8Array) => g.reduce((a, c) => a + c, 0)

describe('spacetime', () => {
  it('runs Life: a blinker returns after two generations', () => {
    const g = new Uint8Array(SIZE * SIZE)
    stamp(g, { kind: 'meetup', title: 'HHS Weekly', slug: 'x' })
    expect(step(step(g))).toEqual(g)
    expect(step(g)).not.toEqual(g)
  })

  it('keeps a glider alive as it travels', () => {
    let g: Uint8Array = new Uint8Array(SIZE * SIZE)
    stamp(g, { kind: 'merge', repo: 'vt', who: 'a' })
    for (let i = 0; i < 40; i++) g = step(g)
    expect(live(g)).toBe(PATTERNS.merge.cells.length)
  })

  it('records one layer per week with its seeds marked', () => {
    const { layers } = simulate([
      { start: 0, label: 'a', seeds: [{ kind: 'hackathon', title: 'Hackathon', slug: 'h' }] },
      { start: 1, label: 'b', seeds: [] }
    ])
    expect(layers).toHaveLength(2)
    expect(layers[0].seeded.filter(Boolean)).toHaveLength(5)
    expect(layers[1].seeded.filter(Boolean)).toHaveLength(0)
  })
})
