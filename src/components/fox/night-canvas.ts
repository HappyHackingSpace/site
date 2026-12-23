// Amed at night, drawn in square dots like the oak's voxels. The static
// city is drawn once per resize; only stars, river and the gate move.

export const STEP = 5
export const GROUND_FROM_BOTTOM = 34
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + 0.5) / 16)
export const on = (gx: number, gy: number, density: number) => density > BAYER[(gy % 4) * 4 + (gx % 4)]
export const noise = (gx: number, gy: number) => {
  const s = Math.sin(gx * 127.1 + gy * 311.7) * 43758.5453
  return s - Math.floor(s)
}

export type Layout = { w: number; h: number; ground: number; gateX: number; wallEnd: number; bridge: [number, number] }

export function layout(w: number, h: number): Layout {
  const narrow = w < 700
  return {
    w,
    h,
    ground: h - GROUND_FROM_BOTTOM,
    gateX: Math.round(w * (narrow ? 0.38 : 0.3)),
    wallEnd: w * (narrow ? 0.72 : 0.6),
    bridge: narrow ? [w * 0.78, w * 1.4] : [w * 0.64, w * 0.98]
  }
}

function inGate(L: Layout, x: number, y: number, r = 14) {
  if (Math.abs(x - L.gateX) > r || y > L.ground) return false
  const top = L.ground - 32 - r
  return y > top + r || Math.hypot(x - L.gateX, y - (top + r)) < r
}

const WALL = 72
const MERLON = 8
const TOWER_MERLON = 10
const DECK = 62
const towersOf = (L: Layout) =>
  [L.w * 0.07, L.gateX, L.gateX + (L.wallEnd - L.gateX) * 0.62].map(x => (x === L.gateX ? { x, half: 30, height: 112 } : { x, half: 22, height: 100 }))

export type Ridge = { x0: number; x1: number; y: number }

/** The flat tops a fox can ski along, left to right: battlements, tower tops and the bridge deck. */
export function ridges(L: Layout): Ridge[] {
  const out: Ridge[] = []
  let from = 0
  for (const t of towersOf(L)) {
    out.push({ x0: from, x1: t.x - t.half, y: L.ground - WALL - MERLON })
    out.push({ x0: t.x - t.half, x1: t.x + t.half, y: L.ground - t.height - TOWER_MERLON })
    from = t.x + t.half
  }
  out.push({ x0: from, x1: L.wallEnd, y: L.ground - WALL - MERLON })
  out.push({ x0: L.bridge[0], x1: Math.min(L.w, L.bridge[1]), y: L.ground - DECK })
  // A sliver of wall is no place to land.
  return out.filter(r => r.x1 - r.x0 >= 40)
}

/** Basalt walls with merlons and towers, the gate tower, and the Ten-Eyed Bridge. */
function city(L: Layout, x: number, y: number): number {
  const { ground } = L
  if (x < L.wallEnd && y >= ground && y < ground + 6) return 0.6
  if (y >= ground) return 0
  for (const { x: tx, half, height } of towersOf(L)) {
    if (Math.abs(x - tx) < half) {
      const top = ground - height
      if (tx === L.gateX && inGate(L, x, y)) return 0
      if (tx === L.gateX && inGate(L, x, y, 14 + STEP)) return 1
      // Arrow slits.
      if (Math.abs(x - tx) < 2 && y > top + 22 && y < top + 40) return 0
      if (y > top) return y < top + STEP ? 1 : 0.85
      if (y > top - TOWER_MERLON && Math.floor((x - tx + half) / 10) % 2 === 0) return 1
      return 0
    }
  }
  if (x < L.wallEnd) {
    const top = ground - WALL
    if (y > top) return y < top + STEP ? 1 : 0.6
    if (y > top - MERLON && Math.floor(x / 12) % 2 === 0) return 1
  }
  const [b0, b1] = L.bridge
  if (x > b0 && x < b1 && y > ground - DECK) {
    if (y < ground - 52) return 1
    const span = (b1 - b0) / 10
    const cx = b0 + (Math.floor((x - b0) / span) + 0.5) * span
    // The arches are pointed, like the real bridge: two offset circles.
    const r = span * 0.56
    const arch = Math.hypot(x - cx + r * 0.22, y - ground) < r && Math.hypot(x - cx - r * 0.22, y - ground) < r
    return arch ? 0 : 0.7
  }
  return 0
}

export function drawStatic(ctx: CanvasRenderingContext2D, L: Layout, phase: number, moon = true, winter = false) {
  ctx.clearRect(0, 0, L.w, L.h)
  const mx = L.w * (L.w < 700 ? 0.82 : 0.86)
  const my = 48
  const mr = 22
  for (let gy = 0; gy * STEP < L.h; gy++) {
    for (let gx = 0; gx * STEP < L.w; gx++) {
      const x = gx * STEP + STEP / 2
      const y = gy * STEP + STEP / 2
      const d = Math.hypot(x - mx, y - my)
      if (moon && d < mr) {
        const nx = (x - mx) / mr
        const ny = (y - my) / mr
        const edge = Math.sqrt(Math.max(0, 1 - ny * ny))
        const xt = edge * Math.cos(2 * Math.PI * phase)
        const lit = phase < 0.5 ? nx > xt : nx < -xt
        ctx.fillStyle = lit ? 'rgba(239,233,220,0.9)' : 'rgba(239,233,220,0.1)'
        ctx.fillRect(x - 1.5, y - 1.5, 3, 3)
        continue
      }
      const c = city(L, x, y)
      // Winter: snow lies on every stone with open sky above it.
      if (winter && c && y < L.ground && !city(L, x, y - STEP)) {
        ctx.fillStyle = 'rgba(239,233,220,0.9)'
        ctx.fillRect(x - 1.5, y - 1.5, 3, 3)
        continue
      }
      if (c && on(gx, gy, c)) {
        ctx.fillStyle = `rgba(169,165,157,${0.4 + noise(gx, gy) * 0.3})`
        ctx.fillRect(x - 1.5, y - 1.5, 3, 3)
      }
    }
  }
}

export function drawLive(ctx: CanvasRenderingContext2D, L: Layout, t: number, open: boolean, winter = false) {
  for (let gy = 0; gy * STEP < L.ground - 120; gy++) {
    for (let gx = 0; gx * STEP < L.w; gx++) {
      const n = noise(gx, gy)
      if (n > 0.012) continue
      const a = 0.25 + 0.6 * Math.abs(Math.sin(t * (0.4 + n * 40) + gx))
      ctx.fillStyle = `rgba(239,233,220,${a})`
      ctx.fillRect(gx * STEP + 2, gy * STEP + 2, 2, 2)
    }
  }
  const riverFrom = L.wallEnd - 40
  for (let gy = Math.ceil(L.ground / STEP); gy * STEP < L.h; gy++) {
    for (let gx = Math.floor(riverFrom / STEP); gx * STEP < L.w; gx++) {
      const x = gx * STEP + STEP / 2
      const y = gy * STEP + STEP / 2
      const fade = Math.min(1, (x - riverFrom) / 80)
      // In winter the Tigris is frozen: the same ripples, held still.
      const d = fade * (0.3 + 0.3 * Math.sin(x * 0.06 - (winter ? 0 : t) * 1.4 + y * 0.45))
      if (!on(gx, gy, d)) continue
      ctx.fillStyle = 'rgba(169,165,157,0.35)'
      ctx.fillRect(x - 1, y - 1, 2, 2)
    }
  }
  if (!open) return
  for (let gy = 0; gy * STEP < L.ground; gy++) {
    for (let gx = Math.floor((L.gateX - 20) / STEP); gx * STEP < L.gateX + 20; gx++) {
      const x = gx * STEP + STEP / 2
      const y = gy * STEP + STEP / 2
      if (!inGate(L, x, y)) continue
      ctx.fillStyle = `rgba(255,216,43,${0.55 + 0.25 * Math.sin(t * 3 + gx * 2 + gy)})`
      ctx.fillRect(x - 1.5, y - 1.5, 3, 3)
    }
  }
}
