import { describe, expect, it } from 'vitest'
import { layout, ridges } from './night-canvas'

describe('ridges', () => {
  it.each([375, 768, 1280, 1920])('gives the fox a path across a %ipx scene', w => {
    const L = layout(w, 260)
    const path = ridges(L)
    expect(path.length).toBeGreaterThan(2)
    for (const [i, r] of path.entries()) {
      // Wide enough to land on, inside the scene, above the ground, left to right.
      expect(r.x1 - r.x0).toBeGreaterThanOrEqual(40)
      expect(r.x0).toBeGreaterThanOrEqual(0)
      expect(r.x1).toBeLessThanOrEqual(w)
      expect(r.y).toBeLessThan(L.ground)
      if (i) expect(r.x0).toBeGreaterThanOrEqual(path[i - 1].x1)
    }
  })
})
