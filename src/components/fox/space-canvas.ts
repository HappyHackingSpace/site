// The sky over Amed: a field of round dots on a 9px grid. Star dust streams
// slowly through it, a crescent moon hangs top left and a ringed planet floats
// low on the right, whole. The dust thickens as you scroll into it and clears
// around the fox.

export const SPACING = 9
const SMALL = 0.15 * SPACING
const BIG = 0.267 * SPACING

const hash = (x: number, y: number, seed: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453
  return s - Math.floor(s)
}
const smooth = (t: number) => {
  const c = Math.max(0, Math.min(1, t))
  return c * c * (3 - 2 * c)
}
function noise(x: number, y: number, seed: number, scale: number, drift: number) {
  const fx = x / scale + drift
  const fy = y / scale
  const xi = Math.floor(fx)
  const yi = Math.floor(fy)
  const u = smooth(fx - xi)
  const v = smooth(fy - yi)
  const a = hash(xi, yi, seed)
  const b = hash(xi + 1, yi, seed)
  const c = hash(xi, yi + 1, seed)
  const d = hash(xi + 1, yi + 1, seed)
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v
}

export type Rect = { left: number; top: number; w: number; h: number }
type Shot = { x: number; y: number; vx: number; vy: number; t: number; life: number }

export function createSky() {
  const shots: Shot[] = []
  let drift = 0

  /** A shooting star toward where you clicked: usually from a side edge, sometimes from the click itself. */
  const shoot = (x: number, y: number, w: number) => {
    const speed = 400 + 220 * Math.random()
    const angle = ((28 + 27 * Math.random()) * Math.PI) / 180
    if (Math.random() < 0.75) {
      const fromLeft = Math.random() < 0.5
      const x0 = fromLeft ? -40 : w + 40
      let a = angle
      const dx = Math.abs(x - x0)
      if (y - Math.tan(a) * dx < 10) a = Math.max((12 * Math.PI) / 180, Math.atan((y - 10) / dx))
      shots.push({ x: x0, y: y - Math.tan(a) * dx, vx: (fromLeft ? 1 : -1) * Math.cos(a) * speed, vy: Math.sin(a) * speed, t: 0, life: 2.4 })
    } else {
      shots.push({ x, y, vx: (Math.random() < 0.5 ? 1 : -1) * Math.cos(angle) * speed, vy: Math.sin(angle) * speed, t: 0, life: 1.6 })
    }
  }

  const frame = (
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    dt: number,
    progress: number,
    avoid: Rect | null,
    still: boolean,
    dot: string,
    shot: string
  ) => {
    if (!still) drift += 0.22 * dt
    ctx.clearRect(0, 0, w, h)
    if (progress <= 0) return
    const k = SPACING
    const ox = (w % k) / 2
    const oy = (h % k) / 2
    const H = Math.min(w, h)
    // Moon: a big disc with a smaller one cut out of it, leaving a crescent.
    const mr = Math.min(Math.max(52, 0.115 * H), 0.3 * H)
    const mx = Math.max(0.14 * w, 1.1 * mr)
    const my = Math.max(0.3 * h, 1.1 * mr)
    const cutX = mx + 0.45 * mr
    const cutR = 0.92 * mr
    // Planet: low on the right and fully in view, its ring tilted.
    const pr = Math.min(Math.max(60, 0.15 * H), 0.19 * H)
    const px = 0.8 * w
    const py = h - 1.55 * pr
    const ra = 1.75 * pr
    const rb = 0.32 * pr
    const cos = 0.9492
    const sin = 0.3146
    const threshold = 0.62 - progress * 0.34 * 0.42
    const top = threshold + 0.34 - 0.11

    const shape = (x: number, y: number, c: number, r: number): number => {
      const dx = x - mx
      const dy = y - my
      const d2 = dx * dx + dy * dy
      if (d2 < mr * mr) {
        const cx = x - cutX
        const e2 = cx * cx + dy * dy
        if (e2 >= cutR * cutR)
          return mr - Math.sqrt(d2) > Math.max(0.12 * mr, 0.9 * k) && Math.sqrt(e2) - cutR > Math.max(0.18 * cutR, 0.9 * k) ? 2 : 1
      }
      if (d2 < (2.2 * mr) ** 2) {
        const q = Math.sqrt(d2) / mr
        if (q < 1.4 || hash(c, r, 12) > smooth((q - 1.4) / 0.8)) return 0
      }
      const kx = x - px
      const ky = y - py
      const m = Math.hypot(kx, ky)
      const u = cos * kx + sin * ky
      const v = -sin * kx + cos * ky
      const p = Math.sqrt((u / ra) ** 2 + (v / rb) ** 2)
      const onRing = p > 0.8 && p < 1.2
      const ring = () => {
        const end = Math.abs(u) / ra
        if (end > 0.9 && hash(c, r, 37) < ((end - 0.9) / 0.1) * 0.9) return 0
        return Math.abs(p - 1) < 0.16 ? 2 : 1
      }
      if (onRing && v > 0) {
        const s = ring()
        if (s) return s
      }
      if (v > 0 && m < pr && p > 0.66 && p < 1.34) return 0
      if (m < pr) {
        const edge = 1 - m / pr
        if (edge < 0.05 && hash(c, r, 18) > (edge / 0.05) ** 1.4) return 0
        if (pr - m < Math.max(0.1 * pr, 0.9 * k)) return 1
        const lit = 0.5 * (-(kx / pr) * 0.28 - (ky / pr) * 0.82) + 0.5 + (noise(c, r, 24, 3.1, 0) - 0.5) * 0.35
        // The shadowed side keeps its small dots so the whole disc reads, not a bite.
        return lit > 0.82 ? 2 : 1
      }
      if (onRing) {
        const s = ring()
        if (s) return s
      }
      const halo = Math.min(m / (1.18 * pr), p / 1.24)
      return halo < 1.32 && (halo < 1 || hash(c, r, 30) > smooth((halo - 1) / 0.32)) ? 0 : -1
    }

    ctx.fillStyle = dot
    for (let r = 0, y = oy + k / 2; y < h; r++, y += k)
      for (let c = 0, x = ox + k / 2; x < w; c++, x += k) {
        const fall = 0.2 + (y / h) * 0.8
        const s = progress > 0.12 ? shape(x, y, c, r) : -1
        if (s === 0 || (s < 0 && hash(c, r, 170) > 1.15 * progress * fall)) continue
        // The fox flies in a little pocket of clear sky.
        if (avoid) {
          const g =
            Math.max(Math.max(0, avoid.left - x, x - (avoid.left + avoid.w)), Math.max(0, avoid.top + 2 * k - y, y - (avoid.top + avoid.h))) / k
          if (g <= 7 && hash(c, r, 30.98) > smooth((g - 1) / 6)) continue
        }
        if (s > 0) {
          ctx.beginPath()
          ctx.arc(x, y, s === 2 ? BIG : SMALL, 0, Math.PI * 2)
          ctx.fill()
          continue
        }
        // Star dust: each region streams in its own direction, and the whole field drifts.
        const region = noise(c, r, 273, 8.4, 0)
        const env = noise(c, r, 546, 5.3, 0.5 * drift)
        const field =
          region < 0.38
            ? noise(c / 9, r / 1.3, 819, 1, drift)
            : region < 0.52
              ? noise(c / 1.3, r / 9, 1092, 1, drift)
              : region < 0.62
                ? noise((c + r) / 7, (c - r) / 1.4, 1365, 1, drift)
                : noise(c, r, 1638, 2.6, drift)
        const o = (0.74 * field + 0.2 * hash(c, r, 2184)) * (0.12 + 1.15 * env ** 1.5)
        const lone = hash(c, r, 1911)
        if (o < threshold) {
          if (lone > 0.988) {
            ctx.beginPath()
            ctx.arc(x, y, SMALL * (0.7 + 25 * (lone - 0.988)), 0, Math.PI * 2)
            ctx.fill()
          }
          continue
        }
        const q = smooth((o - threshold) / Math.max(1e-4, top - threshold))
        let rad = 0.6 + (BIG - 0.6) * q
        if (lone > 0.9985) rad += 1.2 * (0.5 + 0.5 * q)
        if (rad < 0.45) continue
        ctx.beginPath()
        ctx.arc(x, y, rad, 0, Math.PI * 2)
        ctx.fill()
      }

    // Shooting stars: a head and a tapering tail, snapped to the same grid.
    const snap = (a: number, o: number) => o + Math.round((a - o) / k) * k
    const sx = (w % k) / 2 + k / 2
    const sy = (h % k) / 2 + k / 2
    ctx.fillStyle = shot
    for (let i = shots.length - 1; i >= 0; i--) {
      const s = shots[i]
      s.t += still ? s.life : dt
      if (s.t >= s.life) {
        shots.splice(i, 1)
        continue
      }
      const fade = Math.min(1, s.t / (0.25 * s.life)) * Math.min(1, (s.life - s.t) / (0.4 * s.life))
      const hx = s.x + s.vx * s.t
      const hy = s.y + s.vy * s.t
      const len = Math.hypot(s.vx, s.vy) || 1
      let lx: number | null = null
      let ly: number | null = null
      for (let j = 0; j < 9; j++) {
        const gx = snap(hx - (s.vx / len) * k * j, sx)
        const gy = snap(hy - (s.vy / len) * k * j, sy)
        if ((gx === lx && gy === ly) || gx < -20 || gx > w + 20 || gy < -20 || gy > h + 20) continue
        lx = gx
        ly = gy
        const rad = (j === 0 ? BIG : 0.15 * k * (1 - j / 12)) * fade
        if (rad < 0.4) continue
        ctx.beginPath()
        ctx.arc(gx, gy, rad, 0, Math.PI * 2)
        ctx.fill()
      }
    }
  }

  return { frame, shoot }
}
