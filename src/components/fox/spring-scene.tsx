'use client'

import { useEffect, useRef } from 'react'
import { hash, smoothstep } from '@/components/snow'
import { cloud, DOT, paint, roomFor, runScene, slope, soften, unit, wave, type Grid, type Slide } from './dot-field'
import { cells, COLS, PALETTE, ROWS, type Pose } from './sprites'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const SEED = 21
// Where the river bank lies, as a share of the height.
const BANK = 0.62
const SUN = { x: 0.78, y: 0.2 }
// The Ten-Eyed Bridge comes round every so many cells of the middle distance.
const BRIDGE_EVERY = 300
const ARCHES = 10
const ARCH = 9
// How fast the fox ambles, trots after the butterfly, and how fast its legs go, in cells and frames a second.
const AMBLE = 2.2
const TROT = 5
const STEP_FPS = 7
const LEAP = 0.55

/** How high the far hills stand at a column, in cells: long and low, the plain's edge. */
const hills = (wx: number) => 9 + 9 * wave(wx / 31, 49 ^ SEED) + 3 * wave(wx / 9, 50 ^ SEED)

/**
 * A tree in blossom, `dx` cells from its trunk and `up` cells above its foot.
 * Positive is the brightness of the tree, blossoms winking in the crown;
 * negative is how far outside it the cell lies, so what stands behind can dim
 * near its edge.
 */
function blossomTree(dx: number, up: number, tall: number, t: number, id: number) {
  const crown = 0.36 * tall + 1.5
  const out = Math.hypot(dx / 1.25, up - (tall - crown * 0.55)) / crown
  if (out < 1) {
    const flower = hash(Math.round(dx) + 40, Math.round(up), id)
    if (flower > 0.7) return 0.62 + 0.34 * Math.sin(1.7 * t + 40 * flower)
    return (0.2 + 0.16 * unit(0.5 - dx / crown)) * smoothstep(1, 0.8, out)
  }
  if (Math.abs(dx) < 0.6 && up > -0.5 && up < tall - crown) return 0.5
  // Two boughs fork off the trunk under the crown.
  if (up > tall * 0.3 && up < tall - crown && Math.abs(Math.abs(dx) - (up - tall * 0.3) * 0.7) < 0.5) return 0.42
  return -Math.max(0.01, (out - 1) * crown)
}

/**
 * The spring footer: the bank of the Tigris below Amed. Low hills at the
 * plain's edge, the Ten-Eyed Bridge coming round in the middle distance, trees
 * in blossom, a meadow in flower and the river carrying their reflections
 * past. The fox trots along the bank after a butterfly: the butterfly goes to
 * the pointer, and the fox hurries or dawdles to keep up. Clicking the scene
 * makes the fox leap at it; clicking the fox also makes it talk. It sleeps on
 * the bank, the butterfly on its ear, while the space is locked.
 */
export function SpringBank({ asleep, onPoke, label, caption, children }: { asleep: boolean; onPoke: () => void; label: string; caption: string; children?: React.ReactNode }) {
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

    // How far the fox has walked, in cells, and how fast it is going.
    let ran = 0
    let v = AMBLE
    // Where the pointer is, as shares of the scene, and where the butterfly has got to, in px from the fox.
    let pointer: [number, number] | null = null
    const fly = { x: 90, y: -70 }
    let leapt = -1
    let wantLeap = false
    let body = { left: 0, top: 0, w: 0, h: 0 }
    const slide: Slide = { ran: 0, depth: 0 }
    const layer = (by: number, depth: number) => {
      slide.ran = by
      slide.depth = depth
    }

    /** Builds this frame's brightness for every cell. */
    const field = (grid: Grid, t: number) => {
      const { cols, rows } = grid
      const bank = Math.round(rows * BANK)
      const here = Math.floor(ran)
      const mid = Math.floor(0.4 * ran) + 700
      const far = Math.floor(0.1 * ran) + 300
      const room = roomFor(body, grid, t)
      const trees: { x: number; tall: number; id: number }[] = []
      for (let k = Math.floor((here - 14) / 19); 19 * k < here + cols + 14; k++) {
        if (wave(k / 1.9, 242 ^ SEED) > (cols < 60 ? 0.45 : 0.55)) continue
        trees.push({ x: Math.round(19 * k + 7 * hash(k, 3, 241 ^ SEED) - here), tall: (13 + 7 * hash(k, 2, 241 ^ SEED)) * (cols < 60 ? 0.85 : 1), id: k })
      }
      const near = Array.from({ length: cols }, (_, col) => trees.filter(tree => Math.abs(col - tree.x) < 0.5 * tree.tall + 4))
      const crest = Array.from({ length: cols }, (_, col) => hills(col + far))
      const sunCol = Math.round(cols * SUN.x)
      const sunRow = Math.round(rows * SUN.y)

      /** Everything above the water: trees, the bridge, hills and sky. `mirrored` leaves the sky's lights out. */
      const land = (col: number, row: number, mirrored = false) => {
        const up = bank - row
        let shade = 1
        layer(ran, 1)
        for (const tree of near[col]) {
          if (up < -0.5 || up > tree.tall + 3) continue
          const tone = blossomTree(col - tree.x, up, tree.tall, t, tree.id)
          if (tone > 0) return tone
          shade *= 0.2 + 0.8 * smoothstep(0.4, 3.5, -tone)
        }
        // Meadow flowers: a stem and a bright head, nodding.
        const stem = hash(col + here, 7, SEED)
        if (stem > 0.82 && up > 0) {
          const tall = 1 + Math.floor(3 * hash(col + here, 8, SEED))
          if (up === tall) return 0.7 + 0.25 * Math.sin(2 * t + 30 * stem)
          if (up < tall) return 0.3
        }
        // The bridge: a deck with a parapet on ten pointed arches, its piers standing in the river.
        layer(0.4 * ran, 2)
        const at = (((col + mid) % BRIDGE_EVERY) + BRIDGE_EVERY) % BRIDGE_EVERY - 60
        if (at >= 0 && at < ARCHES * ARCH && up > -0.5) {
          if (up === 10) return at % 2 ? 0 : 0.5 * shade
          if (up === 8 || up === 9) return 0.66 * shade
          const off = Math.abs((at % ARCH) - (ARCH - 1) / 2)
          if (up < 8 && (off > 2.6 || up > 7.4 - off * off * 0.55)) return 0.44 * shade
          if (up < 8) shade *= 0.5
        }
        const below = row - (bank - crest[col])
        layer(below < -0.5 ? 0 : 0.1 * ran, 3)
        if (below > -0.5) return Math.min(0.5, 0.6 * slope(hills, col + far, below, -1, 66 ^ SEED, 7)) * (below < 0.5 ? below + 0.5 : 1) * shade
        if (mirrored) return 0
        // The sun, low over the plain, with eight short rays that breathe.
        const dx = col - sunCol
        const dy = row - sunRow
        const r = Math.hypot(dx, dy)
        if (r < 3.4) return 0.9
        const breath = still ? 0 : 0.6 * Math.sin(1.1 * t)
        if (r > 5 && r < 8 + breath && (dx === 0 || dy === 0 || Math.abs(dx) === Math.abs(dy))) return 0.55
        // Thin cloud, drifting.
        return row < bank - 20 && cloud(col / 13 + 0.05 * t, row / 2.6, 17 ^ SEED) > 0.74 ? 0.2 * shade : 0
      }

      return (col: number, row: number) => {
        const under = row - bank
        if (under <= -0.5) return Math.max(land(col, row) * room(col, row), 0)
        const world = col + here
        if (under <= 2.5) {
          // The meadow's edge: grass, lighter where it catches the sun, dark under the trees.
          layer(ran, 1)
          let shadow = 0
          for (const tree of near[col]) shadow = Math.max(shadow, smoothstep(0.5 * tree.tall, 0.2 * tree.tall, Math.abs(col - tree.x - under)))
          return (0.26 + 0.5 * +(hash(world, under, 31 ^ SEED) > 0.45 - 0.2 * Math.sin(world / 6))) * (1 - 0.55 * shadow) * unit(under + 0.75)
        }
        // The river: the bank mirrored and shimmering, and the current's streaks running past faster than the fox.
        const deep = under - 2.5
        const mirror = land(Math.max(0, Math.min(cols - 1, col + Math.round(0.9 * Math.sin(1.7 * row + 0.9 * t)))), bank - 1 - 1.4 * deep, true)
        const flow = world + Math.round(ran * 0.6 + 7 * t + 17.3 * row)
        const group = Math.floor(flow / 44)
        const along = flow - 44 * group - 4 - 26 * hash(group, row, 44)
        const streak = hash(group, row, 43) < 0.6 ? 0.32 * unit(Math.min(along, 3 + 9 * hash(group, row, 45) - along) / 1.3) : 0
        if (mirror < 0.1) layer(ran, 1)
        return Math.max(streak, soften(0.2 * Math.exp(-deep) + mirror * 0.7))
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
      const pose: Pose = !awake ? 'sleep' : leap >= 0 ? 'jump' : v < 0.4 || still ? 'sit' : Math.floor(t * STEP_FPS * (v > 3.4 ? 1.5 : 1)) % 2 ? 'walkA' : 'walkB'
      const fw = COLS * px
      const fh = ROWS * px
      const x = Math.round(w / 2)
      // Its feet stand on the bank's first row of grass.
      const feet = Math.round(grid.y0 + DOT * (Math.round(grid.rows * BANK) + 1) - 2.4 + 0.5 * px - (leap >= 0 ? 60 * 4 * leap * (1 - leap) : 0))
      ctx.imageSmoothingEnabled = false
      ctx.save()
      ctx.translate(x, feet)
      // The sprite faces left; the fox walks right.
      ctx.scale(-1, 1)
      ctx.drawImage(sprite(pose, awake && t % 4.3 < 0.13), -fw / 2, -fh, fw, fh)
      ctx.restore()
      const top = feet - fh
      body = { left: x - fw / 2, top, w: fw, h: fh }

      // The butterfly: two wings that open and close, in the fox's own cream.
      const open = Math.floor(t * 9) % 2 === 0 && awake
      const bx = Math.round(x + fly.x)
      const by = Math.round(feet - fh / 2 + fly.y)
      const wing = Math.round(px * 0.8)
      ctx.fillStyle = PALETTE.W
      for (const [dx, dy] of open ? [[-2, -2], [-1, -1], [1, -1], [2, -2], [-1, 1], [1, 1]] : [[-1, -2], [-1, -1], [1, -2], [1, -1], [-1, 1], [1, 1]]) ctx.fillRect(bx + dx * wing, by + dy * wing, wing, wing)
      ctx.fillStyle = PALETTE.H
      for (const dy of [-1, 0, 1]) ctx.fillRect(bx, by + dy * wing, wing, wing)

      if (hit.current) {
        hit.current.style.transform = `translate(${body.left}px, ${top}px)`
        hit.current.style.width = `${fw}px`
        hit.current.style.height = `${fh}px`
      }
      if (follow.current) follow.current.style.transform = `translate(${x}px, ${top}px)`
    }

    const step = (grid: Grid, t: number, dt: number) => {
      const awake = !sleeping.current
      // The butterfly goes to the pointer, or flutters a little ahead; asleep, it settles on the fox's ear.
      const tx = !awake ? 12 : pointer ? (pointer[0] - 0.5) * grid.w : 95 + 22 * Math.sin(0.7 * t)
      const ty = !awake ? 8 : pointer ? Math.min(-10, (pointer[1] - BANK) * grid.h + 20) : -70 + 26 * Math.sin(1.3 * t + 1)
      const ease = 1 - Math.exp(-(awake ? 2.2 : 1.2) * dt)
      fly.x += (tx + (awake ? 9 * Math.sin(5.1 * t) : 0) - fly.x) * ease
      fly.y += (ty + (awake ? 7 * Math.sin(6.3 * t + 2) : 0) - fly.y) * ease
      // The fox keeps up: it trots when the butterfly is well ahead, and sits down when it is behind.
      const want = !awake ? 0 : fly.x > 160 ? TROT : fly.x > 20 ? AMBLE : 0
      v += (want - v) * (1 - Math.exp(-2.5 * dt))
      ran += v * dt
      if (leapt >= 0 && t - leapt > LEAP) leapt = -1
      if (wantLeap && awake && leapt < 0) leapt = t
      wantLeap = false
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
      pointer = x < 0 || x > 1 || y < 0 || y > 1 ? null : [x, y]
    }
    const leave = () => (pointer = null)
    const leap = () => {
      if (!still) wantLeap = true
    }
    if (!still) {
      addEventListener('pointermove', move)
      addEventListener('pointerup', move)
      document.documentElement.addEventListener('mouseleave', leave)
    }
    el.addEventListener('click', leap)
    return () => {
      stop()
      removeEventListener('pointermove', move)
      removeEventListener('pointerup', move)
      document.documentElement.removeEventListener('mouseleave', leave)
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
