'use client'

import { useEffect, useRef } from 'react'
import { hash, smoothstep } from '@/components/snow'
import { cells, PALETTE, skating, SKATER_CENTRE, SKATER_COLS, SKATER_ROWS, type Skater } from './sprites'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
const ease = (k: number) => 1 - (1 - k) ** 3

// The scene is a field of dots on the same grid as the snow, and the world is
// measured in its cells: `wx` is a column of the world, which scrolls past.
const DOT = 9
// Where the far shore meets the ice, and where on the ice the fox skates, as shares of the height.
const SHORE = 0.57
const RINK = 0.36

/** Smooth noise along a line. */
const wave = (x: number, seed: number) => {
  const i = Math.floor(x)
  const k = x - i
  const s = k * k * (3 - 2 * k)
  return hash(i, 11, seed) * (1 - s) + hash(i + 1, 11, seed) * s
}

/** How high the hills stand at a column, in cells: a peak every so often, each with its own slopes. */
function hills(wx: number) {
  let top = 0
  for (let k = Math.floor(wx / 34) - 1; k <= Math.floor(wx / 34) + 1; k++) {
    const peak = (k + 0.2 + 0.6 * hash(k, 1, 49)) * 34
    top = Math.max(top, 15 + 8 * hash(k, 2, 49) - Math.abs(wx - peak) * (0.42 + 0.22 * hash(k, wx < peak ? 3 : 4, 7)))
  }
  return top + (wave(wx / 7, 50) - 0.5) * 3.4 + (wave(wx / 2.6, 51) - 0.5) * 0.9
}

/** How bright the far shore is at a column and a height above the ice, from 0 to 1. */
function shore(wx: number, up: number): number {
  // Amed's walls stand on the far shore now and then: a stretch of battlements between two towers.
  const stretch = Math.floor(wx / 150)
  if (hash(stretch, 1, 71) < 0.55) {
    const at = wx - stretch * 150 - 30 - Math.floor(40 * hash(stretch, 2, 71))
    if (at >= 0 && at < 46) {
      const top = at < 5 || at >= 41 ? 8 : 5
      if (up <= top || (up === top + 1 && at % 2 === 0)) return 0.62
    }
  }
  // Pines along the water, each a stack of widening tiers.
  for (let k = Math.floor(wx / 13) - 1; k <= Math.floor(wx / 13) + 1; k++) {
    if (hash(k, 1, 61) > 0.62) continue
    const trunk = Math.round((k + 0.2 + 0.6 * hash(k, 2, 61)) * 13)
    const down = 7 + Math.floor(7 * hash(k, 3, 61)) - up
    if (down < 0) continue
    const half = up < 1.5 ? 0.6 : 0.4 + (down % 3) * 0.95 + down * 0.14
    if (Math.abs(wx - trunk) <= half) return 0.42 + 0.3 * hash(wx, up, 62)
  }
  // The hills: lit along the crest from the left, fading out below it.
  const below = hills(wx) - up
  if (below < 0) return 0
  const lit = smoothstep(-0.3, 0.3, (hills(wx - 1) - hills(wx + 1)) / 2)
  const tone = (0.17 + 0.5 * lit) * Math.exp(-((below / 6) ** 1.8))
  return hash(wx, up, 52) < tone * 1.6 ? tone : 0
}

// Speed, in cells a second: each push adds to it, and it bleeds off to a slow coast.
const COAST = 1.6
const TOP_SPEED = 6.4
const IMPULSE = 3
const FPS = 12
const TRICK = 1.1
const HEAL = 7

type Frame = Skater & { push?: boolean; lift?: number }
const hold = (frame: Frame, n: number): Frame[] => Array.from({ length: n }, () => frame)
const STAND: Frame = {}

/** The big stroke: a crouch, the hind leg kicked back, a glide of `glide` frames with it held out behind, and home. */
const stroke = (glide: number): Frame[] => [
  ...hold(STAND, 2),
  ...hold({ lean: 1, crouch: true, pompom: true }, 2),
  { lean: 1, crouch: true, kick: 1, pompom: true },
  { lean: 2, kick: 2, pompom: true, push: true },
  { lean: 2, kick: 2 },
  { lean: 2, kick: 3 },
  // The glide breathes: the fox rides a pixel higher every other four frames.
  ...Array.from({ length: glide }, (_, i): Frame => ({ lean: 1, kick: 4, tail: true, lift: (i >> 2) % 2 })),
  { lean: 1, kick: 3, tail: true },
  { lean: 1, kick: 2 },
  { kick: 1 },
  STAND
]
/** The small stroke off the front foot that keeps the rhythm between big ones. */
const shuffle = (): Frame[] => [STAND, ...hold({ lean: 1, reach: true }, 2), { lean: 1, crouch: true, push: true }, { lean: 1, crouch: true }, { lean: 1 }, STAND]

/** A run of two to four strokes, big and small in turn, ending on a long glide of its own length. */
function run(last: number) {
  const options = [2, 2, 2, 3, 3, 4].filter(n => n !== last)
  const n = options[Math.floor(Math.random() * options.length)]
  const glide = 10 + Math.floor(Math.random() * 18)
  return { n, frames: Array.from({ length: n }, (_, i) => ((n - 1 - i) % 2 ? shuffle() : stroke(i === n - 1 ? glide : 3))).flat() }
}

/**
 * The winter footer: a frozen lake under snowy hills, pines and, now and then,
 * the city walls on the far shore, all mirrored in the ice. The fox skates in
 * its beanie and the world scrolls past it: a crouch, a kick, a long glide with
 * a leg held out behind, each push adding speed that bleeds away, a dotted
 * trail left on the ice. Clicking the scene makes it jump and spin; clicking
 * the fox also makes it talk. It sleeps on the ice while the space is locked.
 */
export function WinterLake({ asleep, onPoke, label, caption, children }: { asleep: boolean; onPoke: () => void; label: string; caption: string; children?: React.ReactNode }) {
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
    const el = stage.current
    const cv = canvas.current
    const ctx = cv?.getContext('2d')
    if (!el || !cv || !ctx) return
    const still = reducedMotion()
    const ink = getComputedStyle(document.documentElement).getPropertyValue('--color-dust').trim()

    // One small canvas per frame of the fox, drawn the first time it is needed.
    const drawn = new Map<string, HTMLCanvasElement>()
    const sprite = (frame: Skater | 'asleep') => {
      const key = JSON.stringify(frame)
      let c = drawn.get(key)
      if (c) return c
      c = document.createElement('canvas')
      c.width = SKATER_COLS
      c.height = SKATER_ROWS
      const sctx = c.getContext('2d')!
      for (const [x, y, colour] of frame === 'asleep' ? cells('sleep', { hat: true }) : skating(frame)) {
        sctx.fillStyle = PALETTE[colour]
        sctx.fillRect(x, y, 1, 1)
      }
      drawn.set(key, c)
      return c
    }

    let w = 0
    let h = 0
    let cols = 0
    let rows = 0
    let shoreRow = 0
    let rinkRow = 0
    let px = 4
    // How far the world has scrolled, in cells, and which way the fox is heading.
    let ran = 0
    let dir = 1
    let v = COAST
    let pushing = 0
    let mode: 'skate' | 'turn' | 'trick' = 'skate'
    let since = 0
    let wantTrick = false
    let now: Frame = STAND
    let turned = 0
    let lifted = 0
    let queue: Frame[] = []
    let strokes = 0
    let ticks = 0
    let trail: { wx: number; born: number }[] = []

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = ink
      // The world moves a whole cell at a time, so every dot stays on the grid.
      const scroll = Math.floor(ran)
      // Dots are gathered by brightness so each shade is one path.
      const shades: number[][] = [[], [], []]
      const dot = (col: number, row: number, tone: number) => shades[tone > 0.5 ? 2 : tone > 0.26 ? 1 : 0].push(col * DOT + DOT / 2, row * DOT + DOT / 2, DOT * (0.09 + 0.3 * Math.min(1, tone)))
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const wx = col + scroll
          if (row < shoreRow) {
            const tone = shore(wx, shoreRow - row)
            if (tone) dot(col, row, tone)
          } else if (row < shoreRow + 2) {
            // The edge of the ice, the brightest line in the scene.
            dot(col, row, 0.56)
          } else {
            // The shore again in the ice, squashed, fading with depth, broken into dashes.
            const deep = row - shoreRow - 1
            const tone = hash(wx >> 1, row, 77) < 0.7 ? shore(wx, Math.round(deep * 1.3)) * 0.55 * Math.exp(-deep / 7) : 0
            if (tone > 0.05) dot(col, row, tone)
            // Scratches left on the ice by other evenings.
            else if (hash(Math.floor((wx + row * 3) / 6), row, 78) < 0.05) dot(col, row, 0.12)
          }
        }
      }
      // A single bright star over the hills, breathing slowly.
      const sx = Math.round(cols * 0.24)
      const sy = Math.round(rows * 0.13)
      const glow = still ? 1 : 0.8 + 0.2 * Math.sin(t * 1.3)
      for (let i = -5; i <= 5; i++) {
        if (Math.abs(i) < 4) dot(sx + i, sy, (0.75 - Math.abs(i) * 0.17) * glow)
        if (i) dot(sx, sy + i, (0.75 - Math.abs(i) * 0.13) * glow)
      }
      for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) dot(sx + i, sy + j, 0.2 * glow)
      shades.forEach((list, i) => {
        ctx.globalAlpha = [0.4, 0.62, 0.9][i]
        ctx.beginPath()
        for (let k = 0; k < list.length; k += 3) {
          ctx.moveTo(list[k] + list[k + 2], list[k + 1])
          ctx.arc(list[k], list[k + 1], list[k + 2], 0, Math.PI * 2)
        }
        ctx.fill()
      })
      // The line its skates have cut, fading as the ice heals.
      ctx.fillStyle = PALETTE.W
      for (const mark of trail) {
        ctx.globalAlpha = clamp(1 - (t - mark.born) / HEAL, 0, 1) * 0.8
        ctx.beginPath()
        ctx.arc((mark.wx - scroll) * DOT + DOT / 2, rinkRow * DOT + DOT / 2, DOT * 0.26, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1

      const facing = Math.cos(turned)
      const fox = sleeping.current ? sprite('asleep') : sprite({ lean: now.lean, crouch: now.crouch, kick: now.kick, reach: now.reach, tuck: now.tuck, pompom: now.pompom, tail: now.tail, back: facing < 0 })
      const fw = SKATER_COLS * px
      const fh = SKATER_ROWS * px
      const x = Math.round(w / 2)
      // The blades sit on the trail's row.
      const feet = rinkRow * DOT + DOT / 2 + 2 - Math.round(lifted)
      ctx.imageSmoothingEnabled = false
      ctx.save()
      ctx.translate(x, feet)
      // The sprite faces left; mirror it when the fox heads right. A spin squeezes it edge-on.
      ctx.scale((dir > 0 ? -1 : 1) * Math.max(0.12, Math.abs(facing)), 1)
      ctx.drawImage(fox, -SKATER_CENTRE * px, -fh, fw, fh)
      ctx.restore()
      const top = feet - fh
      if (hit.current) {
        hit.current.style.transform = `translate(${x - fw / 2}px, ${top}px)`
        hit.current.style.width = `${fw}px`
        hit.current.style.height = `${fh}px`
      }
      if (follow.current) follow.current.style.transform = `translate(${x}px, ${top}px)`
    }

    const fit = () => {
      w = el.clientWidth
      h = el.clientHeight
      if (!w) return
      const dpr = Math.min(2, devicePixelRatio || 1)
      cv.width = Math.round(w * dpr)
      cv.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cols = Math.ceil(w / DOT)
      rows = Math.ceil(h / DOT)
      shoreRow = Math.round(rows * SHORE)
      rinkRow = shoreRow + Math.round((rows - shoreRow) * RINK)
      px = w < 700 ? 4 : 5
      if (still) draw(0)
    }

    const step = (t: number, dt: number) => {
      trail = trail.filter(mark => t - mark.born < HEAL)
      if (sleeping.current) return
      if (mode === 'turn') {
        // A half spin on the spot, and the world starts sliding the other way.
        const k = Math.min(1, (t - since) / 0.7)
        turned = Math.PI * ease(k)
        now = k < 0.5 ? { crouch: true } : STAND
        v *= Math.exp(-3 * dt)
        if (k >= 1) {
          turned = 0
          dir = -dir
          mode = 'skate'
          queue = []
        }
      } else if (mode === 'trick') {
        const k = Math.min(1, (t - since) / TRICK)
        // Two full turns in the air, seen from the front, the side and behind.
        lifted = 44 * 4 * k * (1 - k)
        turned = Math.PI * 4 * ease(k)
        now = k < 0.12 || k > 0.9 ? { crouch: true } : { tuck: true, tail: true }
        if (k >= 1) {
          lifted = 0
          turned = 0
          mode = 'skate'
          queue = [...hold({ crouch: true, lean: 1 }, 2), STAND]
        }
      } else {
        // The skating runs on a 12-frames-a-second clock, one frame of the stroke at a time.
        for (const due = Math.floor(t * FPS); ticks < due; ticks = Math.max(ticks + 1, due - 2)) {
          if (!queue.length) {
            // Now and then, between runs, it turns and heads back the way it came.
            if (strokes && Math.random() < 0.22) {
              mode = 'turn'
              since = t
              strokes = 0
              return
            }
            const next = run(strokes)
            strokes = next.n
            queue = next.frames
          }
          now = queue.shift()!
          if (now.push) pushing += IMPULSE
        }
        lifted = now.lift ?? 0
        if (wantTrick && !now.kick && !now.crouch) {
          wantTrick = false
          mode = 'trick'
          since = t
        }
      }
      // A push comes on over a quarter of a second, not all at once.
      const gain = pushing * Math.min(1, 4 * dt)
      pushing -= gain
      v = Math.min(TOP_SPEED, v + gain - (v - COAST) * 0.4 * dt)
      const before = Math.floor(ran)
      ran += dir * v * dt
      // Skates on the ice leave a mark in every cell they cross.
      if (Math.floor(ran) !== before && lifted < 3) trail.push({ wx: Math.floor(ran) + Math.round(cols / 2 - 1) - dir * 2, born: t })
    }

    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)

    let raf = 0
    let last = 0
    const loop = (time: number) => {
      raf = requestAnimationFrame(loop)
      // Thirty frames a second is plenty for dots and a pixel fox.
      if (time - last < 30) return
      const dt = last ? Math.min(0.1, (time - last) / 1000) : 0
      last = time
      step(time / 1000, dt)
      draw(time / 1000)
    }
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      last = 0
      if (e.isIntersecting && !still) raf = requestAnimationFrame(loop)
      else if (e.isIntersecting) draw(0)
    })
    io.observe(el)

    const trick = () => {
      if (!still && !sleeping.current) wantTrick = true
    }
    el.addEventListener('click', trick)

    return () => {
      ro.disconnect()
      io.disconnect()
      cancelAnimationFrame(raf)
      el.removeEventListener('click', trick)
    }
  }, [])

  return (
    <div ref={stage} className="relative h-[520px] overflow-hidden md:h-[640px]">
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
