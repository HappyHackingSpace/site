// Diyarbakır at night, drawn in square dots like the oak's voxels. The static
// city is drawn once per resize; only stars, river and the gate move.

export const STEP = 5
export const GROUND_FROM_BOTTOM = 34
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + 0.5) / 16)
const on = (gx: number, gy: number, density: number) => density > BAYER[(gy % 4) * 4 + (gx % 4)]
const noise = (gx: number, gy: number) => {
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

/** Basalt walls with merlons and towers, the gate tower, and the Ten-Eyed Bridge. */
function city(L: Layout, x: number, y: number): number {
  const { ground } = L
  if (x < L.wallEnd && y >= ground && y < ground + 6) return 0.6
  if (y >= ground) return 0
  const towers = [L.w * 0.07, L.gateX, L.gateX + (L.wallEnd - L.gateX) * 0.62]
  for (const tx of towers) {
    const half = tx === L.gateX ? 30 : 22
    if (Math.abs(x - tx) < half) {
      const top = ground - (tx === L.gateX ? 112 : 100)
      if (tx === L.gateX && inGate(L, x, y)) return 0
      if (tx === L.gateX && inGate(L, x, y, 14 + STEP)) return 1
      // Arrow slits.
      if (Math.abs(x - tx) < 2 && y > top + 22 && y < top + 40) return 0
      if (y > top) return y < top + STEP ? 1 : 0.85
      if (y > top - 10 && Math.floor((x - tx + half) / 10) % 2 === 0) return 1
      return 0
    }
  }
  if (x < L.wallEnd) {
    const top = ground - 72
    if (y > top) return y < top + STEP ? 1 : 0.6
    if (y > top - 8 && Math.floor(x / 12) % 2 === 0) return 1
  }
  const [b0, b1] = L.bridge
  if (x > b0 && x < b1 && y > ground - 62) {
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

export function drawStatic(ctx: CanvasRenderingContext2D, L: Layout, phase: number) {
  ctx.clearRect(0, 0, L.w, L.h)
  const narrow = L.w < 700
  const mx = L.w * (narrow ? 0.2 : 0.13)
  const my = narrow ? 70 : 120
  const mr = narrow ? 34 : 58
  for (let gy = 0; gy * STEP < L.h; gy++) {
    for (let gx = 0; gx * STEP < L.w; gx++) {
      const x = gx * STEP + STEP / 2
      const y = gy * STEP + STEP / 2
      const d = Math.hypot(x - mx, y - my)
      if (d < mr) {
        const nx = (x - mx) / mr
        const ny = (y - my) / mr
        const edge = Math.sqrt(Math.max(0, 1 - ny * ny))
        const xt = edge * Math.cos(2 * Math.PI * phase)
        const lit = phase < 0.5 ? nx > xt : nx < -xt
        // Lit dots thin out toward the limb, like the dithered moons in old pixel art.
        if (lit && on(gx, gy, 0.35 + 0.65 * Math.sqrt(Math.max(0, 1 - (d / mr) ** 2)))) {
          ctx.fillStyle = 'rgba(239,233,220,0.85)'
          ctx.fillRect(x - 1.5, y - 1.5, 3, 3)
        } else if (!lit && on(gx, gy, 0.3)) {
          // Earthshine: the dark side stays faintly visible, even at new moon.
          ctx.fillStyle = 'rgba(239,233,220,0.16)'
          ctx.fillRect(x - 1, y - 1, 2, 2)
        }
        continue
      }
      const c = city(L, x, y)
      if (c && on(gx, gy, c)) {
        ctx.fillStyle = `rgba(169,165,157,${0.4 + noise(gx, gy) * 0.3})`
        ctx.fillRect(x - 1.5, y - 1.5, 3, 3)
      }
    }
  }
}

type Cell = [number, number]
const GLIDER: Cell[] = [[1, 0], [2, 1], [0, 2], [1, 2], [2, 2]]

function lifeStep(cells: Cell[]): Cell[] {
  const key = (x: number, y: number) => `${x},${y}`
  const alive = new Set(cells.map(([x, y]) => key(x, y)))
  const counts = new Map<string, number>()
  for (const [x, y] of cells)
    for (let dx = -1; dx <= 1; dx++)
      for (let dy = -1; dy <= 1; dy++) if (dx || dy) counts.set(key(x + dx, y + dy), (counts.get(key(x + dx, y + dy)) ?? 0) + 1)
  return [...counts].filter(([k, n]) => n === 3 || (n === 2 && alive.has(k))).map(([k]) => k.split(',').map(Number) as Cell)
}

// The hacker emblem as a constellation: five brighter stars that really run
// Life, so the glider crawls across the sky one generation at a time.
function drawGlider(ctx: CanvasRenderingContext2D, L: Layout, t: number) {
  const cell = 13
  const top = 6
  const cols = Math.floor((L.w * 0.5) / cell)
  // The glider wraps inside the sky above the towers.
  const rows = Math.floor((L.ground - 130 - top) / cell)
  if (rows < 5) return
  const gen = Math.floor(t / 1.1)
  let cells = GLIDER
  for (let i = 0; i < gen % 4; i++) cells = lifeStep(cells)
  const shift = Math.floor(gen / 4)
  const left = L.w * 0.42
  for (const [x, y] of cells) {
    const gx = (((x + shift) % cols) + cols) % cols
    const gy = (((y + shift) % rows) + rows) % rows
    ctx.fillStyle = 'rgba(255,216,43,0.9)'
    ctx.fillRect(left + gx * cell, top + gy * cell, 4, 4)
  }
}

// Ursa Major's seven bright stars, which stand over Amed's northern sky all year.
const DIPPER: Cell[] = [[0, 0], [12, 3], [21, 6], [30, 9], [33, 19], [47, 21], [50, 9]]

function drawDipper(ctx: CanvasRenderingContext2D, L: Layout, t: number) {
  const narrow = L.w < 700
  const scale = narrow ? 2.2 : 3.4
  const left = L.w * (narrow ? 0.48 : 0.66)
  const top = narrow ? 40 : 70
  const at = ([x, y]: Cell) => [Math.round((left + x * scale) / STEP) * STEP, Math.round((top + y * scale) / STEP) * STEP]
  // The figure's lines, drawn as faint dots like a star chart.
  const lines: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]]
  ctx.fillStyle = 'rgba(239,233,220,0.18)'
  for (const [a, b] of lines) {
    const [x0, y0] = at(DIPPER[a])
    const [x1, y1] = at(DIPPER[b])
    const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / (STEP * 1.6)))
    for (let k = 1; k < n; k++) ctx.fillRect(Math.round(x0 + ((x1 - x0) * k) / n) + 1, Math.round(y0 + ((y1 - y0) * k) / n) + 1, 1.5, 1.5)
  }
  DIPPER.forEach(([x, y], i) => {
    const a = 0.75 + 0.25 * Math.sin(t * 0.8 + i * 1.7)
    ctx.fillStyle = `rgba(239,233,220,${a})`
    const px = Math.round((left + x * scale) / STEP) * STEP
    const py = Math.round((top + y * scale) / STEP) * STEP
    ctx.fillRect(px - 0.5, py - 0.5, 4, 4)
    ctx.fillStyle = `rgba(239,233,220,${a * 0.35})`
    ctx.fillRect(px - STEP + 1, py + 1, 1, 1)
    ctx.fillRect(px + STEP + 1, py + 1, 1, 1)
    ctx.fillRect(px + 1, py - STEP + 1, 1, 1)
    ctx.fillRect(px + 1, py + STEP + 1, 1, 1)
  })
}

function drawShootingStar(ctx: CanvasRenderingContext2D, L: Layout, t: number) {
  const every = 13
  const k = Math.floor(t / every)
  const p = (t - k * every) / 0.9
  if (p > 1) return
  const x0 = L.w * (0.25 + noise(k, 1) * 0.6)
  const y0 = 8 + noise(k, 2) * (L.ground - 160)
  for (let i = 0; i < 9; i++) {
    const q = p - i * 0.04
    if (q < 0) continue
    ctx.fillStyle = `rgba(239,233,220,${(1 - i / 9) * (1 - p) * 0.9})`
    ctx.fillRect(Math.round((x0 - q * 140) / STEP) * STEP, Math.round((y0 + q * 50) / STEP) * STEP, 2, 2)
  }
}

export function drawLive(ctx: CanvasRenderingContext2D, L: Layout, t: number, open: boolean) {
  drawGlider(ctx, L, t)
  drawDipper(ctx, L, t)
  drawShootingStar(ctx, L, t)
  for (let gy = 0; gy * STEP < L.ground - 120; gy++) {
    for (let gx = 0; gx * STEP < L.w; gx++) {
      const n = noise(gx, gy)
      if (n > 0.007) continue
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
      const d = fade * (0.3 + 0.3 * Math.sin(x * 0.06 - t * 1.4 + y * 0.45))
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
