'use client'

import { useEffect, useRef } from 'react'
import { GROUND_FROM_BOTTOM, layout, noise, on, ridges, STEP, type Ridge } from './night-canvas'
import { cells, COLS, PALETTE, ROWS, skating, STRIDE_NAMES, type Stride } from './sprites'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
const ease = (k: number) => 1 - (1 - k) ** 3

const BACKDROP = 230
// The backdrop ends where the battlements begin, so the hills stand behind the walls.
const BACKDROP_BOTTOM = GROUND_FROM_BOTTOM + 80

const smooth = (x: number, seed: number) => {
  const i = Math.floor(x)
  const k = x - i
  const s = k * k * (3 - 2 * k)
  return noise(i, seed) * (1 - s) + noise(i + 1, seed) * s
}

function drawBackdrop(ctx: CanvasRenderingContext2D, w: number) {
  ctx.clearRect(0, 0, w, BACKDROP)
  const snow = 'rgba(239,233,220,0.8)'
  for (let gy = 0; gy * STEP < BACKDROP; gy++) {
    for (let gx = 0; gx * STEP < w; gx++) {
      const x = gx * STEP + STEP / 2
      const y = gy * STEP + STEP / 2
      let fill = ''
      // Pines along the foot of the hills, each a stack of widening tiers with snow on top.
      for (let k = Math.floor(x / 70) - 1; k <= Math.floor(x / 70) + 1 && !fill; k++) {
        if (noise(k, 21) < 0.45) continue
        const cx = (k + 0.2 + 0.6 * noise(k, 22)) * 70
        const dy = y - (BACKDROP - 34 - 22 * noise(k, 23))
        if (dy < 0 || Math.abs(x - cx) > 3 + (dy % 12) * 0.75 + dy * 0.1) continue
        fill = dy % 12 < 4 ? snow : 'rgba(169,165,157,0.7)'
      }
      if (!fill) {
        // The hills: snow on the crest, thinning rock below.
        const depth = y - BACKDROP * (0.62 - 0.38 * smooth(x / 170, 7) - 0.14 * smooth(x / 55, 8))
        if (depth < 0) continue
        const capped = depth < 10 + 14 * smooth(x / 30, 9)
        if (!on(gx, gy, capped ? 0.85 : Math.max(0.08, 0.34 - (depth / BACKDROP) * 0.5))) continue
        fill = capped ? snow : 'rgba(169,165,157,0.4)'
      }
      ctx.fillStyle = fill
      ctx.fillRect(x - 1.5, y - 1.5, 3, 3)
    }
  }
}

/** Snowy hills and pines behind the city walls, for the winter footer. */
export function WinterBackdrop() {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = canvas.current
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx) return
    const draw = () => {
      const w = cv.clientWidth
      if (!w) return
      const dpr = Math.min(2, devicePixelRatio || 1)
      cv.width = Math.round(w * dpr)
      cv.height = Math.round(BACKDROP * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      drawBackdrop(ctx, w)
    }
    const ro = new ResizeObserver(draw)
    ro.observe(cv)
    return () => ro.disconnect()
  }, [])
  return <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-x-0 w-full" style={{ bottom: BACKDROP_BOTTOM, height: BACKDROP }} />
}

// Room above the city for jumps and the speech bubble.
const HEADROOM = 170
const MARGIN = 16
const FPS = 12
// Speed, in pixels a second: each push adds an impulse that bleeds off to a slow coast.
const IMPULSE = 58
const COAST = 22
const TOP_SPEED = 120
const TRICK = 1.1

type Step = { stride: Stride; lean: number; push?: boolean; lift?: number }
const hold = (step: Step, n: number): Step[] => Array.from({ length: n }, () => step)
const STAND: Step = { stride: 'stand', lean: 0 }
const CROUCH: Step = { stride: 'crouch', lean: 4 }
const KICK: Step = { stride: 'push', lean: 9 }
const REACH: Step = { stride: 'reach', lean: 10 }
const SHUFFLE: Step = { stride: 'step', lean: 5 }

/** The big stroke: crouch, kick the hind leg back, hold it out for a glide of `glide` frames, bring it home. */
const stroke = (glide: number): Step[] => [
  ...hold(STAND, 2),
  ...hold(CROUCH, 2),
  { ...KICK, push: true },
  KICK,
  // The glide breathes: the fox rides a pixel higher every other pair of frames.
  ...Array.from({ length: glide }, (_, i) => ({ ...REACH, lift: (i >> 1) % 2 })),
  KICK,
  STAND
]
/** The small stroke off the front foot that keeps the rhythm between big ones. */
const shuffle = (): Step[] => [STAND, SHUFFLE, { ...SHUFFLE, push: true }, SHUFFLE, SHUFFLE, STAND]

/** A run of two to four strokes, big and small in turn, ending on a long glide of its own length. */
function run(last: number) {
  const options = [2, 2, 2, 3, 3, 4].filter(n => n !== last)
  const n = options[Math.floor(Math.random() * options.length)]
  const glide = 10 + Math.floor(Math.random() * 18)
  const steps = Array.from({ length: n }, (_, i) => ((n - 1 - i) % 2 ? shuffle() : stroke(i === n - 1 ? glide : 2))).flat()
  return { n, steps }
}

// The fox on skates, one canvas per stride, from the front and from behind.
function wardrobe() {
  const make = (stride: Stride, back: boolean) => {
    const c = document.createElement('canvas')
    c.width = COLS
    c.height = ROWS
    const ctx = c.getContext('2d')!
    for (const [x, y, colour] of skating(stride, back)) {
      ctx.fillStyle = PALETTE[colour]
      ctx.fillRect(x, y, 1, 1)
    }
    return c
  }
  const asleep = document.createElement('canvas')
  asleep.width = COLS
  asleep.height = ROWS
  const ctx = asleep.getContext('2d')!
  for (const [x, y, colour] of cells('sleep', { hat: true })) {
    ctx.fillStyle = PALETTE[colour]
    ctx.fillRect(x, y, 1, 1)
  }
  return {
    front: Object.fromEntries(STRIDE_NAMES.map(s => [s, make(s, false)])) as Record<Stride, HTMLCanvasElement>,
    back: Object.fromEntries(STRIDE_NAMES.map(s => [s, make(s, true)])) as Record<Stride, HTMLCanvasElement>,
    asleep
  }
}

type Mode = 'skate' | 'hop' | 'turn' | 'trick'

/**
 * The winter fox: it skates the snowy city walls in its beanie, the way a
 * skater does. It crouches, kicks a leg back in a puff of snow, glides with
 * the leg held out behind, and brings it home; big strokes and small ones in
 * turn, each push adding speed that bleeds away. It hops onto each tower and
 * over the gap to the bridge, and spins round at either end. Clicking the
 * scene makes it jump and spin; clicking the fox also makes it talk. It sleeps
 * where it stands while the space is locked.
 */
export function WallSkier({ height, asleep, onPoke, label, children }: { height: number; asleep: boolean; onPoke: () => void; label: string; children?: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const hit = useRef<HTMLButtonElement>(null)
  const follow = useRef<HTMLDivElement>(null)
  const sleeping = useRef(asleep)
  const poke = useRef(onPoke)

  useEffect(() => {
    sleeping.current = asleep
    poke.current = onPoke
  })

  useEffect(() => {
    const el = root.current
    const cv = canvas.current
    const ctx = cv?.getContext('2d')
    if (!el || !cv || !ctx) return
    const still = reducedMotion()
    const sprites = wardrobe()
    let fw = 0
    let fh = 0

    let w = 0
    let segs: Ridge[] = []
    let seg = 0
    let x = 0
    let y = 0
    let dir = 1
    let v = COAST
    let mode: Mode = 'skate'
    let since = 0
    let hop = { x0: 0, y0: 0, x1: 0, y1: 0, dur: 1, arc: 0 }
    let wantTrick = false
    // What is drawn: the stride, how far it leans, a turn about its own axis, and a lift off the wall.
    let now: Step = STAND
    let turned = 0
    let lifted = 0
    let queue: Step[] = []
    let strokes = 0
    let frames = 0
    const spray: { x: number; y: number; vx: number; vy: number; life: number }[] = []
    const puff = (n: number) => {
      for (let i = 0; i < n; i++) spray.push({ x: x - dir * (fw / 2 - 4), y: y - 3, vx: -dir * (20 + Math.random() * 50), vy: -20 - Math.random() * 50, life: 1 })
    }

    const fit = () => {
      w = el.clientWidth
      if (!w) return
      const dpr = Math.min(2, devicePixelRatio || 1)
      cv.width = Math.round(w * dpr)
      cv.height = Math.round((height + HEADROOM) * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.imageSmoothingEnabled = false
      // A bigger fox where the walls are wide enough to carry it.
      const px = w < 700 ? 3 : 4
      fw = COLS * px
      fh = ROWS * px
      segs = ridges(layout(w, height))
      // Start, and restart after a resize, on the widest stretch of wall.
      seg = segs.reduce((best, r, i) => (r.x1 - r.x0 > segs[best].x1 - segs[best].x0 ? i : best), 0)
      x = (segs[seg].x0 + segs[seg].x1) / 2
      y = segs[seg].y
      mode = 'skate'
      queue = []
      if (still) draw()
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, height + HEADROOM)
      ctx.fillStyle = PALETTE.W
      for (const p of spray) {
        ctx.globalAlpha = Math.max(0, p.life)
        ctx.fillRect(Math.round(p.x), Math.round(p.y + HEADROOM), 2, 2)
      }
      ctx.globalAlpha = 1
      const facing = Math.cos(turned)
      const sprite = sleeping.current ? sprites.asleep : (facing < 0 ? sprites.back : sprites.front)[now.stride]
      const feet = y + HEADROOM - lifted
      ctx.save()
      // Pivot on the skates, so a lean tips the head forward.
      ctx.translate(Math.round(x), Math.round(feet))
      ctx.rotate((dir * (sleeping.current ? 0 : now.lean) * Math.PI) / 180)
      // The sprite faces left; mirror it when the fox heads right. A spin squeezes it edge-on.
      ctx.scale((dir > 0 ? -1 : 1) * (Math.abs(facing) < 0.12 ? 0.12 : Math.abs(facing)), 1)
      ctx.drawImage(sprite, -fw / 2, -fh, fw, fh)
      ctx.restore()
      const top = feet - fh
      if (hit.current) {
        hit.current.style.transform = `translate(${x - fw / 2}px, ${top}px)`
        hit.current.style.width = `${fw}px`
        hit.current.style.height = `${fh}px`
      }
      if (follow.current) {
        follow.current.style.transform = `translate(${x}px, ${top}px)`
        // Keep the speech bubble on screen when the fox is near an edge.
        const half = Math.min(170, 0.42 * w)
        follow.current.style.setProperty('--edge', `${clamp(x, half, w - half) - x}px`)
      }
    }

    const step = (t: number, dt: number) => {
      for (const p of spray) {
        p.x += p.vx * dt
        p.y += p.vy * dt
        p.vy += 160 * dt
        p.life -= dt * 2.2
      }
      while (spray.length && spray[0].life <= 0) spray.shift()
      if (sleeping.current || !segs.length) return
      const s = segs[seg]
      if (mode === 'hop') {
        const k = Math.min(1, (t - since) / hop.dur)
        x = hop.x0 + (hop.x1 - hop.x0) * k
        y = hop.y0 + (hop.y1 - hop.y0) * k - hop.arc * 4 * k * (1 - k)
        now = { stride: 'tuck', lean: 6 }
        if (k >= 1) {
          seg += dir
          y = segs[seg].y
          v = Math.max(v, 60)
          puff(3)
          mode = 'skate'
          queue = [CROUCH, CROUCH, STAND]
        }
        return
      }
      if (mode === 'turn') {
        // A half spin on the spot leaves it facing the other way.
        const k = Math.min(1, (t - since) / 0.6)
        turned = Math.PI * ease(k)
        now = STAND
        if (k >= 1) {
          turned = 0
          dir = -dir
          mode = 'skate'
          queue = []
        }
        return
      }
      const edge = dir > 0 ? s.x1 - MARGIN : s.x0 + MARGIN
      if (mode === 'trick') {
        const k = Math.min(1, (t - since) / TRICK)
        x = dir > 0 ? Math.min(edge, x + v * dt) : Math.max(edge, x - v * dt)
        // Two full turns in the air, seen from the front, the side and behind.
        lifted = 40 * 4 * k * (1 - k)
        turned = Math.PI * 4 * ease(k)
        now = { stride: k < 0.9 ? 'tuck' : 'crouch', lean: 0 }
        if (k >= 1) {
          lifted = 0
          turned = 0
          puff(5)
          mode = 'skate'
          queue = [CROUCH, CROUCH, STAND]
        }
        return
      }

      // The skating itself runs on a 12-frames-a-second clock, one step of the stroke per frame.
      for (const due = Math.floor(t * FPS); frames < due; frames = Math.max(frames + 1, due - 2)) {
        if (!queue.length) {
          const next = run(strokes)
          strokes = next.n
          queue = next.steps
        }
        now = queue.shift()!
        if (now.push) {
          v = Math.min(TOP_SPEED, v + IMPULSE)
          puff(4)
        }
      }
      lifted = now.lift ?? 0
      v -= (v - COAST) * 0.4 * dt
      x += dir * v * dt
      y = s.y
      const room = Math.abs(edge - x)
      // A trick waits for a clear stretch and for both skates to be on the wall.
      if (wantTrick && now.stride === 'stand' && room > v * TRICK + 20) {
        wantTrick = false
        mode = 'trick'
        since = t
        return
      }
      if (dir > 0 ? x < edge : x > edge) return
      const next = segs[seg + dir]
      since = t
      if (!next) {
        x = edge
        mode = 'turn'
        return
      }
      const land = dir > 0 ? next.x0 + MARGIN : next.x1 - MARGIN
      hop = { x0: x, y0: s.y, x1: land, y1: next.y, dur: clamp(Math.abs(land - x) / Math.max(v, 70), 0.38, 0.9), arc: 16 + Math.abs(next.y - s.y) * 0.45 }
      mode = 'hop'
    }

    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)

    let raf = 0
    let last = 0
    const loop = (time: number) => {
      raf = requestAnimationFrame(loop)
      // Thirty frames a second is plenty for a pixel fox.
      if (time - last < 30) return
      const dt = last ? Math.min(0.1, (time - last) / 1000) : 0
      last = time
      step(time / 1000, dt)
      draw()
    }
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      last = 0
      if (e.isIntersecting && !still) raf = requestAnimationFrame(loop)
      else if (e.isIntersecting) draw()
    })
    io.observe(el)

    const trick = () => {
      if (!still && !sleeping.current) wantTrick = true
    }
    const host = el.parentElement
    host?.addEventListener('click', trick)

    return () => {
      ro.disconnect()
      io.disconnect()
      cancelAnimationFrame(raf)
      host?.removeEventListener('click', trick)
    }
  }, [height])

  return (
    <div ref={root} className="pointer-events-none absolute inset-x-0 bottom-0" style={{ height: height + HEADROOM }}>
      <canvas ref={canvas} aria-hidden className="absolute inset-0 size-full" />
      <button ref={hit} type="button" aria-label={label} onClick={() => poke.current()} className="pointer-events-auto absolute left-0 top-0 cursor-pointer rounded-full outline-offset-4" />
      {/* Speech bubble and sleep marks ride along above the fox. */}
      <div ref={follow} className="absolute left-0 top-0">
        {children}
      </div>
    </div>
  )
}
