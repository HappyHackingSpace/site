'use client'

import { useEffect, useRef } from 'react'
import { hash } from '@/components/snow'
import { DOT, paint, REDRAW, roomFor, runScene, unit, wave, type Grid, type Slide } from './dot-field'
import { cells, COLS, PALETTE, ROWS, type Pose } from './sprites'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const SEED = 34
// Where the ground the fox walks lies, as a share of the height.
const GROUND = 0.7
const SUN = { x: 0.72, y: 0.22 }
// An oak stands every so many cells, and a raked pile of leaves every so many.
const OAK_EVERY = 47
const PILE_EVERY = 64
const PILE = { wide: 8, tall: 5 }
// How far above the ground the distant walls stand, in cells.
const RISE = 9
// How fast the fox walks and leaps, in cells a second, and how long a leap lasts.
const WALK = 3
const LEAP_SPEED = 9
const LEAP = 0.75
const LEAP_HEIGHT = 80
const STEP_FPS = 7

const mod = (n: number, m: number) => ((n % m) + m) % m

/** Karacadağ on the horizon: one long, low volcano, in cells above the plain. */
const mountain = (wx: number) => 5 + 9 * wave(wx / 90, 49 ^ SEED) + 1.5 * wave(wx / 11, 50 ^ SEED)

/**
 * An oak in autumn, `dx` cells from its trunk and `up` cells above its foot: a
 * thick trunk, boughs forking wide, twigs, and the last leaves hanging on.
 */
function oak(dx: number, up: number, tall: number, id: number, t: number) {
  if (up < 0 || up > tall + 1 || Math.abs(dx) > tall * 0.75) return 0
  const fork = tall * 0.38
  if (up <= fork) return Math.abs(dx) <= (up < 1 ? 2.6 : 1.6) ? (dx < 0 ? 0.7 : 0.44) : 0
  // Four boughs leave the fork, each bending outward as it climbs.
  const rise = up - fork
  for (let i = 0; i < 4; i++) {
    const lean = (i - 1.5) * 0.62 + 0.3 * (hash(i, 1, id) - 0.5)
    const reach = (tall - fork) * (0.8 + 0.2 * hash(i, 2, id))
    if (rise > reach) continue
    const at = lean * rise * (1 + 0.5 * (rise / reach))
    if (Math.abs(dx - at) < 0.9) return 0.6
    // Twigs off the bough, near its end.
    if (rise > reach * 0.55 && Math.abs(Math.abs(dx - at) - (rise - reach * 0.55) * 0.7) < 0.5 && hash(i, Math.round(rise / 3), id) > 0.4) return 0.3
  }
  // The leaves that are left, thick at the edge of the crown, trembling.
  const out = Math.hypot(dx / 1.5, up - tall * 0.72) / (tall * 0.4)
  const leaf = hash(Math.round(dx) + 50, Math.round(up), id)
  if (out < 1 && leaf > 0.72 - 0.3 * out) return 0.4 + 0.3 * Math.sin(2.3 * t + 40 * leaf)
  return 0
}

/**
 * The autumn footer: the oaks on the plain below Amed, shedding. Leaves come
 * off the trees and blow along the ground, cranes cross the sky heading south,
 * Karacadağ lies on the horizon under a low sun, and someone has raked the
 * leaves into piles. The fox walks through the grove and leaps into each pile
 * it comes to, sending the leaves up. Clicking the scene makes it leap;
 * clicking the fox also makes it talk. It sleeps under an oak while the space
 * is locked.
 */
export function AutumnGrove({ asleep, onPoke, label, caption, children }: { asleep: boolean; onPoke: () => void; label: string; caption: string; children?: React.ReactNode }) {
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

    // One small canvas per pose of the fox, drawn the first time it is needed.
    const drawn = new Map<string, HTMLCanvasElement>()
    const sprite = (pose: Pose, blink: boolean) => {
      const key = `${pose} ${blink}`
      let c = drawn.get(key)
      if (c) return c
      c = document.createElement('canvas')
      c.width = COLS
      c.height = ROWS
      const sctx = c.getContext('2d')!
      for (const [x, y, colour] of cells(pose, { blink })) {
        sctx.fillStyle = PALETTE[colour]
        sctx.fillRect(x, y, 1, 1)
      }
      drawn.set(key, c)
      return c
    }

    // How far the fox has walked, in cells, how fast, and when it last took off.
    let ran = 0
    let v = WALK
    let leapt = -1
    let wantLeap = false
    // Leaves it has kicked up, in px from the scene's corner.
    let kicked: { x: number; y: number; vx: number; vy: number; born: number; spin: number }[] = []
    let body = { left: 0, top: 0, w: 0, h: 0 }
    const slide: Slide = { ran: 0, depth: 0 }
    const layer = (by: number, depth: number) => {
      slide.ran = by
      slide.depth = depth
    }

    const foxCol = (grid: Grid) => Math.round(0.5 * (grid.cols - 1))
    /** How far ahead of the fox the next pile of leaves is, in cells. */
    const toPile = (grid: Grid) => mod(PILE_EVERY / 2 - (ran + foxCol(grid)), PILE_EVERY)

    /** Builds this frame's brightness for every cell. */
    const field = (grid: Grid, t: number) => {
      const { cols, rows } = grid
      const ground = Math.round(rows * GROUND)
      const here = Math.floor(ran)
      const mid = Math.floor(0.35 * ran) + 700
      const far = Math.floor(0.08 * ran) + 300
      const room = roomFor(body, grid, t)
      const oaks: { x: number; tall: number; id: number }[] = []
      for (let k = Math.floor((here - 30) / OAK_EVERY); OAK_EVERY * k < here + cols + 30; k++) {
        if (hash(k, 1, 242 ^ SEED) > 0.7) continue
        oaks.push({ x: Math.round(OAK_EVERY * k + 16 * hash(k, 3, 241 ^ SEED) - here), tall: Math.min(ground - 6, (24 + 10 * hash(k, 2, 241 ^ SEED)) * (cols < 60 ? 0.8 : 1)), id: k })
      }
      const crest = Array.from({ length: cols }, (_, col) => Math.round(mountain(col + far)))
      const sunCol = Math.round(cols * SUN.x)
      const sunRow = Math.round(rows * SUN.y)
      // Cranes: a V heading south across the sky, wings beating in turn.
      const lead = cols + 30 - ((t * 2.4) % (cols + 90))
      const cranes: [number, number, boolean][] = []
      for (let i = -5; i <= 5; i++) cranes.push([Math.round(lead + 5 * Math.abs(i)), Math.round(rows * 0.12 + 2.2 * i + 1.5 * Math.sin(0.6 * t)), Math.sin(5 * t + i) > 0])

      return (col: number, row: number) => {
        const up = ground - row
        const world = col + here
        if (up <= 0) {
          // The ground: a lit edge, fallen leaves thinning with depth, and leaves the wind is running along it.
          layer(ran, 1)
          if (up === 0) return 0.5
          const flow = world + Math.round(11 * t + 17.3 * row)
          const group = Math.floor(flow / 31)
          const along = flow - 31 * group - 2 - 14 * hash(group, row, 44)
          if (hash(group, row, 43) < 0.3 && along >= 0 && along < 3) return 0.5
          return hash(world, row, 31 ^ SEED) < 0.22 * Math.exp(up / 9) ? 0.2 : 0
        }
        layer(ran, 1)
        // A pile of raked leaves, rounded and ragged.
        const inPile = mod(world, PILE_EVERY) - PILE_EVERY / 2
        if (Math.abs(inPile) <= PILE.wide && up <= PILE.tall * (1 - (inPile / PILE.wide) ** 2) + 0.5) return hash(world, up, 77 ^ SEED) > 0.3 ? 0.72 : 0.34
        for (const tree of oaks) {
          const tone = oak(col - tree.x, up, tree.tall, tree.id, t)
          if (tone) return tone * room(col, row)
          // Leaves letting go, rocking from side to side on the way down.
          for (let i = 0; i < 5; i++) {
            const fall = (0.11 * t + hash(i, 5, tree.id)) % 1
            const from = (hash(i, 6, tree.id) - 0.5) * tree.tall * 0.9
            if (Math.round(tree.x + from - 9 * fall + 2.2 * Math.sin(9 * fall + i)) === col && Math.round(tree.tall * 0.8 * (1 - fall)) === up) return 0.6
          }
        }
        // Dry grass along the ground, leaning with the wind.
        if (up <= 2 && hash(world + up, 7, SEED) > 0.8) return 0.26
        // The city walls a long way off, and Karacadağ behind them.
        layer(0.35 * ran, 2)
        const gx = col + mid
        const tower = mod(gx, 31) < 5
        // They stand on a low rise, clear of the ground the fox walks.
        const over = up - RISE
        if (over <= 0) return hash(gx, up, 53 ^ SEED) < 0.07 ? 0.14 : 0
        if (over <= 3 + (tower ? 2 : 0)) return (tower ? 0.36 : over % 2 ? 0.26 : 0.18) * room(col, row)
        if (over === 4 + (tower ? 2 : 0)) return gx % 2 ? 0 : 0.26
        layer(up > crest[col] + RISE + 7 ? 0 : 0.08 * ran, 3)
        const below = crest[col] + RISE + 6 - up
        if (below >= 0) return below === 0 ? 0.3 : hash(col + far, row, 52 ^ SEED) < 0.16 ? 0.14 : 0
        // The sun, low and large, cut by bands of haze.
        const r = Math.hypot(col - sunCol, row - sunRow)
        if (r < 6.4) return (row - sunRow) % 3 === 1 ? 0 : 0.8
        for (const [bx, by, wingsUp] of cranes) {
          const ax = Math.abs(col - bx)
          if (ax < 2 && row === by + (ax ? (wingsUp ? -1 : 1) : 0)) return 0.6
        }
        return 0
      }
    }

    const draw = (ctx: CanvasRenderingContext2D, grid: Grid, t: number) => {
      const { w, h } = grid
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = ink
      paint(ctx, grid, field(grid, t), slide, still ? h : innerHeight - el.getBoundingClientRect().top + 36)

      const px = w < 700 ? 4 : 5
      const awake = !sleeping.current
      const leap = leapt < 0 ? -1 : unit((t - leapt) / LEAP)
      const pose: Pose = !awake ? 'sleep' : leap >= 0 ? 'jump' : still ? 'sit' : Math.floor(t * STEP_FPS) % 2 ? 'walkA' : 'walkB'
      const fw = COLS * px
      const fh = ROWS * px
      const x = Math.round(grid.x0 + DOT * foxCol(grid))
      const floor = Math.round(grid.y0 + DOT * Math.round(grid.rows * GROUND) - 2.4)
      const feet = floor - (leap >= 0 ? Math.round(LEAP_HEIGHT * 4 * leap * (1 - leap)) : 0)
      ctx.imageSmoothingEnabled = false
      ctx.save()
      ctx.translate(x, feet)
      // The sprite faces left; the fox walks right.
      ctx.scale(-1, 1)
      ctx.drawImage(sprite(pose, awake && t % 4.3 < 0.13), -fw / 2, -fh, fw, fh)
      ctx.restore()
      const top = feet - fh
      body = { left: x - fw / 2, top, w: fw, h: fh }

      // The leaves it sent up, tumbling: each shows flat, then edge on.
      ctx.fillStyle = ink
      for (const leaf of kicked) {
        const flat = Math.sin(leaf.spin + 9 * (t - leaf.born)) > 0
        ctx.globalAlpha = 0.9 * unit(2.2 - (t - leaf.born))
        ctx.fillRect(Math.round(leaf.x), Math.round(leaf.y), flat ? px : px / 2, flat ? px / 2 : px)
      }
      ctx.globalAlpha = 1

      if (hit.current) {
        hit.current.style.transform = `translate(${body.left}px, ${top}px)`
        hit.current.style.width = `${fw}px`
        hit.current.style.height = `${fh}px`
      }
      if (follow.current) follow.current.style.transform = `translate(${x}px, ${top}px)`
    }

    const step = (grid: Grid, t: number, dt: number) => {
      const awake = !sleeping.current
      const ahead = toPile(grid)
      if (leapt >= 0 && t - leapt > LEAP) {
        leapt = -1
        // Landing in a pile sends its leaves up; landing on bare ground stirs only a few.
        const inPile = Math.min(ahead, PILE_EVERY - ahead) < PILE.wide
        const x = grid.x0 + DOT * foxCol(grid)
        const y = grid.y0 + DOT * Math.round(grid.rows * GROUND)
        for (let i = 0; i < (inPile ? 34 : 6); i++) kicked.push({ x: x + (Math.random() - 0.5) * 60, y: y - Math.random() * 14, vx: (Math.random() - 0.5) * 260, vy: -(inPile ? 120 + Math.random() * 300 : 60 + Math.random() * 90), born: t, spin: Math.random() * 6 })
      }
      // It takes off far enough back to come down in the middle of the pile.
      const run = LEAP * LEAP_SPEED
      if (awake && leapt < 0 && (wantLeap || (ahead < run + 0.3 && ahead > run - 1))) leapt = t
      wantLeap = false
      const want = !awake ? 0 : leapt >= 0 ? LEAP_SPEED : WALK
      v += (want - v) * (1 - Math.exp(-(leapt >= 0 ? 14 : 5) * dt))
      ran += v * dt
      // Kicked leaves fall slowly, drag in the air, and are left behind as the fox walks on.
      for (const leaf of kicked) {
        leaf.vy += 420 * dt
        leaf.vx *= Math.exp(-1.6 * dt)
        leaf.vy = Math.min(leaf.vy, 90)
        leaf.x += (leaf.vx - v * DOT) * dt
        leaf.y += leaf.vy * dt
      }
      kicked = kicked.filter(leaf => t - leaf.born < 2.2)
    }

    const stop = runScene(el, cv, still, (ctx, grid, t, dt) => {
      step(grid, t, dt)
      draw(ctx, grid, t)
    })
    const leap = () => {
      if (!still) wantLeap = true
    }
    el.addEventListener('click', leap)
    return () => {
      stop()
      el.removeEventListener('click', leap)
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
