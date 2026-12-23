'use client'

import { useEffect, useRef } from 'react'
import { hash, smoothstep } from '@/components/snow'
import { cloud, DOT, paint, roomFor, runScene, unit, wave, type Grid, type Slide } from './dot-field'
import { cells, COLS, PALETTE, ROWS, type Pose } from './sprites'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const SEED = 21
// Where the hillside the fox walks lies, as a share of the height.
const GROUND = 0.74
const MOON = { x: 0.2, y: 0.16 }
// A bonfire stands every so many cells along the hill, and a small far one every so many along the ridge.
const FIRE_EVERY = 58
const FAR_FIRE_EVERY = 83
// How fast the fox walks and leaps, in cells a second, and how long a leap lasts.
const WALK = 3
const LEAP_SPEED = 10
const LEAP = 0.8
const LEAP_HEIGHT = 96
const STEP_FPS = 7

const mod = (n: number, m: number) => ((n % m) + m) % m

/**
 * A bonfire, `dx` cells from its middle and `up` cells above its foot, at time
 * `t`: crossed logs and a flame that leans and licks. `big` is its height.
 */
function flame(dx: number, up: number, t: number, id: number, big: number) {
  if (up < 0) return 0
  if (up < 1) return Math.abs(dx) <= 0.4 * big ? 0.6 : 0
  const tall = big * (0.86 + 0.14 * Math.sin(7 * t + id))
  if (up > tall) return 0
  const lick = dx + (cloud(up / 2.1 - 3.2 * t, id, 77) - 0.5) * 0.5 * up
  const half = 0.36 * big * (1 - up / tall) ** 0.75 + 0.3
  if (Math.abs(lick) > half) return 0
  // Hot at the heart, breaking up towards the tip.
  return hash(Math.round(dx) + 9, Math.round(up + 6 * t), id) < 0.25 * (up / tall) ? 0 : 0.5 + 0.5 * (1 - Math.abs(lick) / half) * (1 - (0.6 * up) / tall)
}

/**
 * The spring footer: Newroz night on a hill outside Amed. Bonfires along the
 * hillside throw sparks at the sky, a line of dancers does the halay on the
 * ridge behind, small fires answer from further off, and the city walls stand
 * dim on the skyline under a crescent moon. The fox walks the hill and leaps
 * each fire as it comes to it, the way the night is kept. Clicking the scene
 * makes it leap; clicking the fox also makes it talk. It sleeps by a fire
 * while the space is locked.
 */
export function NewrozNight({ asleep, onPoke, label, caption, children }: { asleep: boolean; onPoke: () => void; label: string; caption: string; children?: React.ReactNode }) {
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
    if (!el || !cv) return
    const still = reducedMotion()
    const root = getComputedStyle(document.documentElement)
    const ink = root.getPropertyValue('--color-ash').trim()
    const fire = root.getPropertyValue('--color-flag').trim()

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
    let body = { left: 0, top: 0, w: 0, h: 0 }
    const slide: Slide = { ran: 0, depth: 0 }
    const layer = (by: number, depth: number) => {
      slide.ran = by
      slide.depth = depth
    }

    /** The column the fox stands on, and how far ahead of it the next bonfire is, in cells. */
    const foxCol = (grid: Grid) => Math.round(0.5 * (grid.cols - 1))
    const toFire = (grid: Grid) => mod(FIRE_EVERY / 2 - (ran + foxCol(grid)), FIRE_EVERY)

    /** Builds this frame's two fields: what is lit in ash, and what burns in yellow. */
    const fields = (grid: Grid, t: number) => {
      const { cols, rows } = grid
      const ground = Math.round(rows * GROUND)
      const here = Math.floor(ran)
      const mid = Math.floor(0.4 * ran) + 700
      const far = Math.floor(0.1 * ran) + 300
      const room = roomFor(body, grid, t)
      const awake = !sleeping.current
      // The hillside rolls a little; the ridge behind it stands higher, the skyline higher still.
      const hill = Array.from({ length: cols }, (_, col) => ground - Math.round(2.4 * wave((col + here) / 19, SEED)))
      const ridge = Array.from({ length: cols }, (_, col) => ground - 8 - Math.round(6 * wave((col + mid) / 33, 3 ^ SEED)))
      const skyline = Array.from({ length: cols }, (_, col) => ground - 19 - Math.round(5 * wave((col + far) / 41, 5 ^ SEED)))
      const big = rows < 60 ? 7 : 9
      // The bonfires in view, by column. Asleep, the fox has one burning beside it.
      const fires: { col: number; id: number }[] = []
      for (let k = Math.floor(here / FIRE_EVERY) - 1; k * FIRE_EVERY < here + cols + FIRE_EVERY; k++) fires.push({ col: k * FIRE_EVERY + FIRE_EVERY / 2 - here, id: k })
      if (!awake) fires.push({ col: foxCol(grid) + 11, id: 999 })
      const moonCol = Math.round(cols * MOON.x)
      const moonRow = Math.round(rows * MOON.y)

      /** How strongly a bonfire lights a cell near it, from 0 to 1, flickering. */
      const glow = (col: number, row: number) => {
        let lit = 0
        for (const f of fires) lit = Math.max(lit, Math.exp(-Math.hypot(col - f.col, (row - hill[Math.max(0, Math.min(cols - 1, Math.round(f.col)))]) * 1.6) / 7) * (0.8 + 0.2 * Math.sin(11 * t + f.id)))
        return lit
      }

      const lit = (col: number, row: number) => {
        const under = row - hill[col]
        const world = col + here
        if (under >= 0) {
          // The hillside: a lit edge, grass thinning down the slope, warmer near a fire.
          layer(ran, 1)
          const warm = glow(col, row)
          if (under === 0) return 0.34 + 0.5 * warm
          return hash(world, row, 31 ^ SEED) < 0.5 * Math.exp(-under / 8) + 0.5 * warm ? 0.16 + 0.5 * warm : 0
        }
        // Tufts of grass along the hill's edge.
        if (under === -1 && hash(world, 7, SEED) > 0.72) {
          layer(ran, 1)
          return 0.3
        }
        const behind = row - ridge[col]
        const gx = col + mid
        if (behind >= -4) {
          layer(0.4 * ran, 2)
          if (behind >= 0) return (behind === 0 ? 0.3 : hash(gx, row, 33 ^ SEED) < 0.22 ? 0.13 : 0) * room(col, row)
          // The halay: a line of dancers, hands joined, stepping together and bobbing in turn.
          const line = mod(gx, 71)
          if (line < 34 && hash(Math.floor(gx / 71), 1, 9 ^ SEED) < 0.75) {
            const beat = Math.floor(2.4 * t) % 2
            const dancer = mod(gx + Math.floor(1.2 * t), 3) === 0
            const bob = dancer && (Math.floor((gx + Math.floor(1.2 * t)) / 3) + beat) % 2 ? 1 : 0
            if (dancer && behind === -3 - bob) return 0.66
            if (dancer && behind > -3 - bob) return 0.44
            if (!dancer && behind === -2) return 0.26
          }
          return 0
        }
        // The city on the skyline: the walls and their towers, dim, with battlements.
        const above = skyline[col] - row
        const fx = col + far
        layer(above > 7 ? 0 : 0.1 * ran, 3)
        const tower = mod(fx, 29) < 6
        const wall = 3 + (tower ? 2 : 0)
        if (above >= 0 && above <= wall) return tower ? 0.34 : 0.24
        if (above === wall + 1) return fx % 2 ? 0 : 0.24
        if (above < 0) return hash(fx, row, 52 ^ SEED) < 0.2 ? 0.12 : 0
        // The sky: a crescent moon, and stars that twinkle.
        const dx = col - moonCol
        const dy = row - moonRow
        if (Math.hypot(dx, dy) < 4.2 && Math.hypot(dx - 2.2, dy + 1) > 3.6) return 0.86
        const star = hash(col, row, 119 ^ SEED)
        return star > 0.992 ? 0.22 + 0.14 * Math.sin(1.3 * t + 9000 * star) : 0
      }

      const burning = (col: number, row: number) => {
        // The bonfires on the hillside, and the sparks they throw.
        layer(ran, 0)
        for (const f of fires) {
          const dx = col - f.col
          if (Math.abs(dx) > 14) continue
          const foot = hill[Math.max(0, Math.min(cols - 1, Math.round(f.col)))]
          const tone = flame(dx, foot - 1 - row, t, f.id, big)
          if (tone) return tone
          for (let i = 0; i < 12; i++) {
            const rise = (0.3 * t + i / 12 + hash(i, 1, f.id)) % 1
            const x = Math.round(f.col + (hash(i, 2, f.id) - 0.5) * 3 + Math.sin(8 * rise + i) * (1 + 5 * rise) + 3 * rise)
            if (x === col && Math.round(foot - big - rise * (rows * 0.42)) === row) return 0.9 * (1 - rise) ** 0.6
          }
        }
        // Small fires on the ridge behind, answering.
        const gx = col + mid
        const at = mod(gx - 40, FAR_FIRE_EVERY)
        if (at < 3) {
          layer(0.4 * ran, 2)
          const up = ridge[col] - 1 - row
          const id = Math.floor((gx - 40) / FAR_FIRE_EVERY)
          if (up >= 0 && up <= 1 + +(at === 1) * (1 + Math.round(1.4 * (0.5 + 0.5 * Math.sin(9 * t + id))))) return at === 1 ? 0.9 : 0.5
        }
        return 0
      }
      return { lit, burning }
    }

    const draw = (ctx: CanvasRenderingContext2D, grid: Grid, t: number) => {
      const { w, h } = grid
      ctx.clearRect(0, 0, w, h)
      const { lit, burning } = fields(grid, t)
      const reveal = still ? h : innerHeight - el.getBoundingClientRect().top + 36
      ctx.fillStyle = ink
      paint(ctx, grid, lit, slide, reveal)
      // The fires are the one thing in the scene drawn in the site's yellow.
      ctx.fillStyle = fire
      paint(ctx, grid, burning, slide, reveal, 0.95)

      const px = w < 700 ? 4 : 5
      const awake = !sleeping.current
      const leap = leapt < 0 ? -1 : unit((t - leapt) / LEAP)
      const pose: Pose = !awake ? 'sleep' : leap >= 0 ? 'jump' : still ? 'sit' : Math.floor(t * STEP_FPS) % 2 ? 'walkA' : 'walkB'
      const fw = COLS * px
      const fh = ROWS * px
      const x = Math.round(grid.x0 + DOT * foxCol(grid))
      const ground = Math.round(grid.rows * GROUND) - Math.round(2.4 * wave((foxCol(grid) + Math.floor(ran)) / 19, SEED))
      const feet = Math.round(grid.y0 + DOT * ground - 2.4 - (leap >= 0 ? LEAP_HEIGHT * 4 * leap * (1 - leap) : 0))
      ctx.imageSmoothingEnabled = false
      ctx.save()
      ctx.translate(x, feet)
      // The sprite faces left; the fox walks right.
      ctx.scale(-1, 1)
      ctx.drawImage(sprite(pose, awake && t % 4.3 < 0.13), -fw / 2, -fh, fw, fh)
      ctx.restore()
      const top = feet - fh
      body = { left: x - fw / 2, top, w: fw, h: fh }
      if (hit.current) {
        hit.current.style.transform = `translate(${body.left}px, ${top}px)`
        hit.current.style.width = `${fw}px`
        hit.current.style.height = `${fh}px`
      }
      if (follow.current) follow.current.style.transform = `translate(${x}px, ${top}px)`
    }

    const step = (grid: Grid, t: number, dt: number) => {
      const awake = !sleeping.current
      if (leapt >= 0 && t - leapt > LEAP) leapt = -1
      // It takes off far enough back that the top of the leap is over the flames.
      const ahead = toFire(grid)
      if (awake && leapt < 0 && (wantLeap || (ahead < 0.5 * LEAP * LEAP_SPEED + 0.3 && ahead > 0.5 * LEAP * LEAP_SPEED - 1))) leapt = t
      wantLeap = false
      const want = !awake ? 0 : leapt >= 0 ? LEAP_SPEED : WALK
      v += (want - v) * (1 - Math.exp(-(leapt >= 0 ? 14 : 5) * dt))
      // Lying down, it stops well short of the next fire.
      ran += (awake || ahead > 14 ? v : 0) * dt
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
