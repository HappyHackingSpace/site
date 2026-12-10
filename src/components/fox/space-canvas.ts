// The sky over Amed, drawn in the same square dots as the city below it:
// clumps of star dust, the moon in tonight's real phase and a ringed planet.

const STEP = 6
const hash = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return s - Math.floor(s)
}
const smooth = (t: number) => t * t * (3 - 2 * t)
function valueNoise(x: number, y: number) {
  const xi = Math.floor(x)
  const yi = Math.floor(y)
  const u = smooth(x - xi)
  const v = smooth(y - yi)
  const a = hash(xi, yi)
  const b = hash(xi + 1, yi)
  const c = hash(xi, yi + 1)
  const d = hash(xi + 1, yi + 1)
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v
}
// Star dust gathers in clumps, the way the Milky Way does on a dark night.
const dust = (x: number, y: number) => valueNoise(x / 110, y / 110) * 0.65 + valueNoise(x / 37, y / 37) * 0.35

const dot = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, a: number) => {
  ctx.fillStyle = `rgba(239,233,220,${a})`
  ctx.fillRect(Math.round(x - size / 2), Math.round(y - size / 2), size, size)
}

function moon(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, phase: number) {
  for (let y = cy - r; y <= cy + r; y += STEP)
    for (let x = cx - r; x <= cx + r; x += STEP) {
      const d = Math.hypot(x - cx, y - cy)
      if (d > r) continue
      const nx = (x - cx) / r
      const ny = (y - cy) / r
      const edge = Math.sqrt(Math.max(0, 1 - ny * ny))
      const xt = edge * Math.cos(2 * Math.PI * phase)
      const lit = phase < 0.5 ? nx > xt : nx < -xt
      // Earthshine keeps the dark side faintly there, even at new moon.
      if (lit) dot(ctx, x, y, d > r - STEP ? 2 : 3, 0.7)
      else if (hash(x, y) < 0.35) dot(ctx, x, y, 2, 0.12)
    }
}

function planet(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  const tilt = -0.18
  const rx = r * 2.1
  const ry = r * 0.42
  const ring = (x: number, y: number) => {
    const dx = x - cx
    const dy = y - cy
    const u = dx * Math.cos(tilt) + dy * Math.sin(tilt)
    const v = -dx * Math.sin(tilt) + dy * Math.cos(tilt)
    return { e: (u / rx) ** 2 + (v / ry) ** 2, front: v > 0 }
  }
  for (let y = cy - rx; y <= cy + rx; y += STEP)
    for (let x = cx - rx; x <= cx + rx; x += STEP) {
      const d = Math.hypot(x - cx, y - cy)
      const { e, front } = ring(x, y)
      const onRing = e > 0.62 && e < 1.08
      if (onRing && (front || d > r)) dot(ctx, x, y, 3, 0.6)
      else if (d < r) {
        // Lit from the upper left: dots thin toward the shadowed edge.
        const shade = 0.5 + 0.5 * ((cx - x) * 0.6 + (cy - y) * 0.8) / r
        if (hash(x, y) < 0.4 + shade * 0.6) dot(ctx, x, y, 3, 0.35 + shade * 0.4)
      }
    }
}

export function drawSky(ctx: CanvasRenderingContext2D, w: number, h: number, phase: number) {
  ctx.clearRect(0, 0, w, h)
  for (let y = STEP / 2; y < h; y += STEP)
    for (let x = STEP / 2; x < w; x += STEP) {
      const n = dust(x, y)
      const r = hash(x * 0.37, y * 0.71)
      if (r > Math.max(0, n - 0.56) * 0.7 && r > 0.006) continue
      dot(ctx, x, y, r < 0.004 ? 3 : 2, 0.18 + n * 0.35)
    }
  const narrow = w < 700
  moon(ctx, w * (narrow ? 0.16 : 0.1), h * 0.26, narrow ? 30 : 46, phase)
  planet(ctx, w * (narrow ? 0.8 : 0.78), h * 0.68, narrow ? 26 : 40)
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

/** What moves: a few twinkling stars and the hacker emblem, a glider of five stars that really runs Life. */
export function drawSkyLive(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  for (let i = 0; i < 40; i++) {
    const x = Math.floor(hash(i, 3) * w / STEP) * STEP + STEP / 2
    const y = Math.floor(hash(i, 7) * h / STEP) * STEP + STEP / 2
    dot(ctx, x, y, 2, 0.15 + 0.6 * Math.abs(Math.sin(t * (0.3 + hash(i, 9)) + i)))
  }
  const cell = 12
  const cols = Math.floor((w * 0.4) / cell)
  const rows = Math.floor((h * 0.5) / cell)
  const gen = Math.floor(t / 1.1)
  let cells = GLIDER
  for (let i = 0; i < gen % 4; i++) cells = lifeStep(cells)
  const shift = Math.floor(gen / 4)
  for (const [x, y] of cells) {
    const gx = (((x + shift) % cols) + cols) % cols
    const gy = (((y + shift) % rows) + rows) % rows
    ctx.fillStyle = 'rgba(255,216,43,0.8)'
    ctx.fillRect(w * 0.3 + gx * cell, 12 + gy * cell, 4, 4)
  }
}
