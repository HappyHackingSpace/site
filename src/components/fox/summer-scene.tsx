'use client'

import { useEffect, useRef } from 'react'
import { hash, smoothstep } from '@/components/snow'
import { DOT, paint, REDRAW, roomFor, runScene, sheet, slope, soften, unit, wave, cloud, type Grid, type Slide } from './dot-field'
import { cells, PALETTE, snorkelling, SWIM_FPS, SWIM_FRAMES, SWIMMER_CENTRE, SWIMMER_COLS, SWIMMER_ROWS, type Cell } from './sprites'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const SEED = 6
// How far down the scene the fox floats and where the seabed lies, as shares of the height.
const FLOAT = 0.56
const BED = 0.88

// To turn round the fox swings its body upright, then lets it trail the other way: how far it
// trails at each frame of the turn. It never swims faster than REACH px a second.
const TURN: (0 | 1 | 2)[] = [1, 1, 0, 0, 0, 0, 0, 1, 1, 2]
const REACH = 330
const BOW: [number, number][] = [[-2, 7], [-1, 6], [1, 6], [2, 7], [-2, 6], [2, 6]]
const TOPPER: [number, number][] = [[0, 0], [0, -1], [0, -2], [0, -3], [-1, 0], [-2, 0], [-3, 0], [1, 0], [2, 0], [3, 0], [-1, -1], [1, -1], [0, 1], [-1, 1], [1, 1], [-1, 2], [1, 2], [-2, 3], [2, 3]]

// A bubble seen close: a small ring, and a big one.
const RINGS: [number, number][][] = [
  [[0, -1], [-1, 0], [1, 0], [0, 1]],
  [[0, -1], [1, -1], [-1, 0], [2, 0], [-1, 1], [2, 1], [0, 2], [1, 2]]
]

/**
 * The summer footer: the sea floor. Sand with light rippling over it, seaweed
 * that sways, corals, a gift and a decorated tree somebody sank, far hills,
 * shoals of fish crossing and shafts of light from the surface. The fox swims
 * in a diving mask, a string of bubbles rising from its snorkel: it wanders on
 * its own, heads for the pointer, turns round to get there, and the view
 * drifts after it. Clicking the scene sends up a burst of bubbles; clicking
 * the fox also makes it talk. It dozes where it floats while the space is locked.
 */
export function SummerSea({ asleep, onPoke, label, caption, children }: { asleep: boolean; onPoke: () => void; label: string; caption: string; children?: React.ReactNode }) {
  const stage = useRef<HTMLDivElement>(null)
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
    stage.current?.dispatchEvent(new Event(REDRAW))
  }, [asleep])

  useEffect(() => {
    const el = stage.current
    const cv = canvas.current
    if (!el || !cv) return
    const still = reducedMotion()
    const ink = getComputedStyle(document.documentElement).getPropertyValue('--color-ash').trim()

    // One small canvas per frame of the fox, drawn the first time it is needed.
    const drawn = new Map<string, HTMLCanvasElement>()
    const sprite = (key: string, make: () => Cell[]) => {
      let c = drawn.get(key)
      if (c) return c
      c = document.createElement('canvas')
      c.width = SWIMMER_COLS
      c.height = SWIMMER_ROWS
      const sctx = c.getContext('2d')!
      for (const [x, y, colour] of make()) {
        sctx.fillStyle = PALETTE[colour]
        sctx.fillRect(x, y, 1, 1)
      }
      drawn.set(key, c)
      return c
    }

    // How far the view has drifted sideways, in cells; it eases after a slow swing.
    let pan = 0
    let then = 0
    let wantBurst = false
    let bursts: { at: number; x: number; y: number }[] = []
    let body = { left: 0, top: 0, w: 0, h: 0 }
    // The swimmer: where it is, as shares of the scene from its resting place, where the pointer wants it,
    // which way it faces, and how far through a turn it is (-1 when it isn't turning).
    const fox = { x: 0, y: 0, vx: 0, vy: 0, to: null as [number, number] | null, face: 1, want: 1, turn: -1, tilt: 0, ticks: 0, frame: 0 }
    const slide: Slide = { ran: 0, depth: 0 }
    const layer = (ran: number, depth: number) => {
      slide.ran = ran
      slide.depth = depth
    }

    /** Builds this frame's brightness for every cell. */
    const field = (grid: Grid, t: number) => {
      const { cols, rows } = grid
      const awake = !sleeping.current
      // The fox's middle, in cells: bubbles start there and the dots give it room.
      const centre: [number, number] | null = body.w ? [(body.left + body.w / 2 - grid.x0) / DOT, (body.top + body.h / 2 - grid.y0) / DOT] : null
      const room = roomFor(body, grid, t)
      const shade = (x: number, row: number) => smoothstep(rows * (0.2 + 0.34 * wave(x / 23 + 0.02 * t, 225 ^ SEED)), -4, row)
      const float = Math.round(rows * FLOAT)
      const bed = Math.round(BED * rows)
      const mid = Math.round(0.5 * (cols - 1))
      const half = cols / 2
      pan += ((centre ? centre[0] - half : 0) + Math.sin(0.13 * t) * half * 0.3 - pan) * (1 - Math.exp((then - t) * 0.65))
      then = t
      const near = Math.floor(0.1 * pan)
      const far = Math.floor(0.045 * pan)
      const front = Math.floor(0.2 * pan)
      const farthest = Math.floor(0.015 * pan)
      // The sand dips in the middle, where the fox floats, and rises to the sides.
      const sand = (col: number) => bed - 4 - Math.round((Math.abs(col + near - mid) / half) ** 1.6 * Math.min(11, 0.25 * half) + 3 * wave((col + near + 40) / 9, SEED))
      const hill = (wx: number) => 6 + 14 * smoothstep(4, half, Math.abs(wx - mid)) * (0.6 + 0.6 * (1 - Math.abs(2 * wave(wx / 13, 33 ^ SEED) - 1)))
      const floor = Array.from({ length: cols }, (_, col) => sand(col))
      const hills = Array.from({ length: cols }, (_, col) => hill(col + far))

      const marks = sheet(cols, rows)
      // How far each marked cell's own layer has slid, where that isn't the sand's pace.
      const paces = new Float32Array(cols * rows).fill(NaN)
      const mark = (x: number, y: number, tone: number, pace: number) => {
        const at = Math.round(y) * cols + Math.round(x)
        const before = marks.ink[at]
        marks.put(x, y, tone)
        if (marks.ink[at] > before) paces[at] = pace
      }

      // A wrapped gift with a bow, and a tree with drooping boughs, lights at their tips and a star on top.
      const narrow = cols < 60
      const tall = Math.min(narrow ? 19 : 30, (0.42 * rows) | 0)
      const gift = mid - (narrow ? 8 : 17) - near
      const tree = Math.min(mid + (narrow ? 12 : 27), cols - 1 - Math.round(0.4 * tall)) - near
      const giftFoot = Math.round(sand(gift)) + 1
      const treeFoot = Math.round(sand(tree)) + 1
      for (let up = 0; up < 6; up++) for (let dx = -3; dx <= 3; dx++) marks.put(gift + dx, giftFoot - up, dx === 0 || Math.abs(dx) === 3 || up % 5 === 0 ? 0.9 : 0.4)
      for (const [dx, up] of BOW) marks.put(gift + dx, giftFoot - up, 0.9)
      for (let up = 0; up < tall; up++) {
        marks.put(tree, treeFoot - up, 0.85)
        if (up <= 2 || up % 4) continue
        for (const side of [-1, 1])
          for (let out = 1, reach = (tall + 2 - up) * 0.44; out <= reach; out++) {
            const k = out / reach
            const y = Math.min(treeFoot - up + 2.6 * k - k * k * k * 1.6 + Math.sin(0.9 * t + up) * k * 0.5, sand(tree + side * out) - 1)
            marks.put(tree + side * out, y, out + 1 > reach ? 0.55 + 0.4 * Math.sin(2.4 * t + up + side) : 0.8)
            for (let under = 1; under < 3.2 - 2 * k; under++) marks.put(tree + side * out, y + under, 0.34)
          }
      }
      for (const [dx, dy] of TOPPER) marks.put(tree + dx, treeFoot - tall - 3 + dy, 0.9)
      marks.spread()
      // The gift and the tree throw a soft shadow on the sand around them.
      const shadow = marks.near.slice()

      for (let wx = -12; wx < cols + 14; wx += 7) {
        const kind = hash(wx, 2, SEED)
        // A few tall weeds stand nearer than the rest and slide by faster.
        const close = kind < 0.56 && hash(wx, 3, SEED) > 0.55 && Math.abs(wx - mid) > 0.5 * half
        const x = wx - (close ? front : near)
        const pace = close ? 0.2 * pan : NaN
        const foot = sand(x) + (close ? 4 : 1)
        if (Math.abs(wx - mid) < 9 || Math.abs(wx - near - gift) < (narrow ? 4 : 8) || Math.abs(wx - near - tree) < tall / 2 + 2 || kind > 0.86) continue
        if (kind < 0.56) {
          // Seaweed: a swaying stem with leaves to either side, lit on the side that faces the middle.
          const long = (13 + 22 * hash(wx, 3, SEED) + 6 * +close) * Math.min(1, rows / 70)
          const lit = Math.sign(mid - x)
          for (let up = 0; up < long; up += 0.5) {
            const stem = x + (up / long) * Math.sin(up / 3.6 - 1.1 * t + wx) * 2.8
            const leaf = Math.sin(0.8 * up + wx) * Math.sin((up / long) * 3.1)
            mark(stem, foot - up, 0.45 + (up / long) * 0.4, pace)
            for (let out = 1; out <= 2.6 * Math.abs(leaf); out++) mark(stem + Math.sign(leaf) * out, foot - up - 0.5 * out, (leaf * lit > 0 ? 0.55 : 0.34) - 0.08 * out, pace)
          }
        } else {
          // Coral: a trunk that forks twice, with a bright tip on every branch.
          const branch = (bx: number, by: number, angle: number, length: number, forks: number) => {
            for (let k = 0.5; k <= length; k += 0.5) marks.put(bx + Math.cos(angle) * k, by - Math.sin(angle) * k, 0.75 - (2 - forks) * 0.14)
            const ex = bx + Math.cos(angle) * length
            const ey = by - Math.sin(angle) * length
            if (forks) {
              branch(ex, ey, angle + 0.62, 0.82 * length, forks - 1)
              branch(ex, ey, angle - 0.56, 0.82 * length, forks - 1)
            } else marks.put(ex, ey, 0.9)
          }
          branch(x, foot, 1.57, 4.4, 2)
        }
      }

      // Three shoals of four fish cross at their own depths and paces, tails flicking.
      for (let i = 0; i < 12; i++) {
        const shoal = i % 3
        const place = (i / 3) | 0
        const heading = shoal % 2 ? 1 : -1
        const along = (hash(shoal, 7, SEED) + t * (0.02 + 0.006 * shoal)) % 1
        const x = (heading > 0 ? along : 1 - along) * (cols + 60) - 30 - heading * place * 6 - pan * (0.03 + 0.05 * shoal)
        const col = Math.ceil(x)
        const y = float * (0.25 + 0.17 * shoal) + (place % 2) * 3 + Math.sin(t + i)
        const flick = 0.5 * Math.sin(7 * t + i)
        for (const [dx, dy, tone] of [[1, 0, 0.6], [0, 0, 0.9], [-1, 0, 0.75], [-2, 0.4 * flick, 0.45], [-3, flick - 0.8, 0.36], [-3, flick + 0.8, 0.36]]) mark(col + heading * dx, y + dy, tone, -x)
      }

      const [fx, fy] = centre ?? [mid, float - 4]
      if (wantBurst) {
        wantBurst = false
        bursts.push({ at: t, x: fx + 3, y: fy - 3 })
      }
      bursts = bursts.filter(burst => t - burst.at < 5).slice(-4)
      // Big bubbles are rings; small ones keep clear of them.
      const rings: [number, number][] = []
      const bubble = (x: number, y: number, tone: number) => {
        if (!rings.some(([rx, ry]) => Math.hypot(x - rx, y - ry) < 3.2)) mark(x, y, tone, 0)
      }
      for (const big of [true, false])
        for (const burst of bursts)
          for (let i = 0; i < 16; i++) {
            const dice = (n: number) => hash(i, n, SEED ^ Math.round(97 * burst.at))
            const rise = (t - burst.at - 0.1 * i) / (big ? 3.2 : 2.2 + 1.4 * dice(1))
            if (big !== (i % 4 === 0) || rise < 0 || rise > 1) continue
            const x = Math.round(burst.x + (big ? [0.1, -0.3, 0.38, -0.08][i / 4] : dice(2) - 0.5) * 22 * Math.sqrt(rise) + 0.8 * Math.sin(11 * rise + i))
            const y = Math.round(burst.y - rise * (big ? 1 - 0.02 * i : 0.55 + 0.45 * dice(3)) * (burst.y - 4))
            if (!big || rise < 0.1) {
              bubble(x, y, i % 2 && rise < 0.8 ? 0.9 : 0.36)
              continue
            }
            rings.push([x, y])
            for (const [dx, dy] of RINGS[+(i % 8 === 0 && rise > 0.4)]) mark(x + dx, y + dy, dx + dy < 1 && rise < 0.88 ? 0.9 : 0.36, 0)
          }
      // The steady string of bubbles from the snorkel.
      if (awake)
        for (let i = 0; i < 9; i++) {
          const rise = (0.14 * t + i / 9) % 1
          bubble(fx + 2 + Math.sin(9 * rise + i) * (1 + 2.4 * rise), fy - 4 - rise * Math.max(6, fy - 8), (0.3 + 0.7 * rise) * smoothstep(1, 0.85, rise))
        }
      marks.spread()

      /** The water behind everything: far hills, thin far weeds, a farther ridge, shafts of light and drifting specks. */
      const water = (col: number, row: number) => {
        const under = row - (bed - 8 - hills[col])
        layer(0.045 * pan, 2)
        if (under > -0.5) return 0.36 * slope(hill, col + far, under, Math.sign(mid - col), 65 ^ SEED, 5)
        const weed = Math.floor((col + far) / 5)
        const up = -under / (5 + 8 * hash(weed, 6, SEED))
        if (up < 1 && hash(weed, 5, SEED) < 0.4 && Math.round(5 * weed + 2 - far + Math.sin(under / 3 + 0.7 * t + weed) * up * 1.4) === col) return 0.26
        const ridge = row - bed + 17 + smoothstep(6, half, Math.abs(col - mid)) * rows * 0.2 * (0.5 + wave((col + farthest + 90) / 17, 35 ^ SEED))
        layer(0.015 * pan, 3)
        if (ridge > 0 && ridge < 4) return soften(0.46 * Math.exp(-ridge / 2.2)) * smoothstep(0, 3, -under)
        layer(0, 4)
        const deep = row / rows
        const ray = (col - mid) / (0.55 + deep) + 2 * Math.sin(3 * deep + 0.3 * t) + 300
        const beam = 0.6 * wave(ray / 5 + 0.16 * t, 98 ^ SEED) + 0.4 * wave(ray / 2 - 0.3 * t, 101 ^ SEED)
        const cut = shade(1.6 * ray, row)
        const light = (beam * beam * 1.15 * Math.exp(-(1.7 * deep)) * Math.exp(-(((col - mid) / half) ** 2)) - 0.06 - 0.4 * cut) * (1 - cut)
        return Math.max(soften(Math.min(0.34, light)), 0.24 * +(hash(col, row + Math.floor(1.2 * t + 9 * hash(col, 1, SEED)), 119 ^ SEED) > 0.992))
      }

      return (col: number, row: number) => {
        const at = row * cols + col
        const tone = marks.ink[at]
        if (tone > 0.1 && !Number.isNaN(paces[at])) layer(paces[at], 0)
        else layer(0.1 * pan, 1)
        if (tone > 0.1) return tone * room(col, row)
        const under = row - floor[col]
        if (under > -0.5) {
          // Sand, brightest at its surface, with the light's ripples moving across it.
          const u = (col + near) / 7
          const v = row / 2.6
          const ripple = (1 - Math.min(1, 3.4 * Math.abs(cloud(u + 0.5 * Math.sin(1.3 * v + 0.5 * t), v + 0.12 * t, SEED) - cloud(1.25 * u - 0.1 * t + 9, 1.25 * v + 0.5 * Math.cos(u + 0.4 * t), 3 ^ SEED)))) ** 2
          return (0.22 + 0.66 * Math.exp(-(1.2 * under)) + 0.5 * ripple) * unit(under + 0.75) * (1 - shadow[at] * (under > 1 ? 1.2 : 0.4))
        }
        return water(col, row) * (1 - marks.near[at]) * room(col, row)
      }
    }

    const draw = (ctx: CanvasRenderingContext2D, grid: Grid, t: number) => {
      const { w, h } = grid
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = ink
      paint(ctx, grid, field(grid, t), slide, still ? h : innerHeight - el.getBoundingClientRect().top + 36)

      const px = w < 700 ? 4 : 5
      const blink = sleeping.current || (t % 4.3 < 0.13 && !still)
      const turning = fox.turn >= 0
      const trail = turning ? TURN[fox.turn] : 2
      // Half way through a turn the body has swung upright and starts to trail the other way.
      const face = turning && fox.turn >= TURN.length / 2 ? -fox.face : fox.face
      const sprite0 = sleeping.current ? sprite('asleep', () => cells('sleep')) : sprite(`${fox.frame} ${face} ${trail} ${blink}`, () => snorkelling(fox.frame, { heading: face < 0 ? -1 : 1, trail, blink }))
      // The head is what sits at the fox's place; the body trails out behind it.
      const fw = 2 * SWIMMER_CENTRE * px
      const fh = SWIMMER_ROWS * px
      // It rides a slow swell around the place the pointer, or its own wandering, has taken it.
      const rest = grid.y0 + DOT * Math.round(grid.rows * FLOAT) - 2.4 + (still ? 0 : 7 * Math.sin(0.9 * t))
      const left = Math.max(0, Math.round(w * (0.5 + fox.x) - fw / 2))
      const top = Math.round(rest - fh + 0.5 * px + h * fox.y)
      ctx.imageSmoothingEnabled = false
      ctx.save()
      ctx.translate(left + fw / 2, top + fh / 2)
      ctx.rotate((fox.tilt * Math.PI) / 180)
      ctx.drawImage(sprite0, -SWIMMER_CENTRE * px, -fh / 2, SWIMMER_COLS * px, fh)
      ctx.restore()
      body = { left, top, w: fw, h: fh }
      if (hit.current) {
        hit.current.style.transform = `translate(${left}px, ${top}px)`
        hit.current.style.width = `${fw}px`
        hit.current.style.height = `${fh}px`
      }
      if (follow.current) follow.current.style.transform = `translate(${Math.round(left + fw / 2)}px, ${top}px)`
    }

    const step = (grid: Grid, t: number, dt: number) => {
      const awake = !sleeping.current
      const rest = (grid.y0 + DOT * Math.round(grid.rows * FLOAT)) / grid.h
      // Where it is headed: the pointer, if there is one, and always a slow wander of its own.
      const hx = (fox.to && awake ? fox.to[0] - 0.5 : 0) + 0.028 * Math.sin(0.45 * t) + 0.018 * Math.sin(0.19 * t + 1.7)
      const hy = (fox.to && awake ? fox.to[1] - rest + 0.04 : 0) + 0.03 * Math.sin(0.62 * t + 0.8)
      const reach = REACH / grid.w
      fox.vx += (0.12 * Math.max(-reach, Math.min(reach, hx - fox.x)) - 0.8 * fox.vx) * dt
      fox.x += fox.vx * dt
      fox.vy += ((hy - fox.y) * 0.12 - 0.8 * fox.vy) * dt
      fox.y += fox.vy * dt
      if (Math.abs(hx - fox.x) > 0.07) fox.want = Math.sign(hx - fox.x)
      // It noses up or down the way it is swimming, and levels out while it turns.
      fox.tilt += ((fox.turn < 0 ? Math.max(-8, Math.min(8, fox.vy * fox.face * 90)) : 0) - fox.tilt) * Math.min(1, 5 * dt)
      for (const due = Math.floor(t * SWIM_FPS); fox.ticks < due; fox.ticks = Math.max(fox.ticks + 1, due - 2)) {
        fox.frame = (fox.frame + 1) % SWIM_FRAMES
        if (!awake || (fox.turn < 0 && fox.want === fox.face)) continue
        if (++fox.turn >= TURN.length) {
          fox.turn = -1
          fox.face *= -1
        }
      }
    }

    const stop = runScene(el, cv, still, (ctx, grid, t, dt) => {
      step(grid, t, dt)
      draw(ctx, grid, t)
    })
    const move = (e: PointerEvent) => {
      // A touch steers on release; a mouse steers as it moves.
      if ((e.pointerType === 'touch') !== (e.type === 'pointerup')) return
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width
      const y = (e.clientY - r.top) / r.height
      fox.to = x < 0 || x > 1 || y < 0 || y > 1 ? null : [Math.max(0.1, Math.min(0.9, x)), Math.max(0.2, Math.min(0.7, y))]
    }
    if (!still) {
      addEventListener('pointermove', move)
      addEventListener('pointerup', move)
    }
    const burst = () => {
      if (!still) wantBurst = true
    }
    el.addEventListener('click', burst)
    return () => {
      stop()
      removeEventListener('pointermove', move)
      removeEventListener('pointerup', move)
      el.removeEventListener('click', burst)
    }
  }, [])

  return (
    <div ref={stage} className="relative h-[75svh] overflow-hidden">
      <canvas ref={canvas} aria-hidden className="absolute inset-0 size-full" />
      <button ref={hit} type="button" aria-label={label} onClick={() => poke.current()} className="absolute left-0 top-0 cursor-pointer rounded-full outline-offset-4" />
      {/* Speech bubble and sleep marks ride along above the fox. */}
      <div ref={follow} className="pointer-events-none absolute left-0 top-0">
        {children}
      </div>
      <p className="absolute bottom-2 right-4 font-pixel text-[10px] text-shade">{caption}</p>
    </div>
  )
}
