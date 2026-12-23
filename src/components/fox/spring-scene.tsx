'use client'

import { useEffect, useRef } from 'react'
import { hash, smoothstep } from '@/components/snow'
import { DOT, paint, REDRAW, roomFor, runScene, unit, wave, type Grid, type Slide } from './dot-field'
import { cells, COLS, PALETTE, ROWS, type Pose } from './sprites'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const SEED = 21
// Where the garden path lies, as a share of the height.
const BANK = 0.56
// A tree stands right beside the path every so many cells, and the near beds are this many cells long.
const CLOSE_EVERY = 230
const BED = 46

const mod = (n: number, m: number) => ((n % m) + m) % m
const SUN = { x: 0.78, y: 0.13 }
// The Ten-Eyed Bridge comes round every so many cells of the middle distance.
const BRIDGE_EVERY = 300
const ARCHES = 10
const ARCH = 9
// How fast the fox ambles, trots after the butterfly, and how fast its legs go, in cells and frames a second.
const AMBLE = 2.2
const TROT = 5
const STEP_FPS = 7
const LEAP = 0.55

/** How high the basalt escarpment the city stands on rises above the gardens at a column, in cells. */
const cliff = (wx: number) => 17 + 3 * wave(wx / 41, 49 ^ SEED) + 1.2 * wave(wx / 9, 50 ^ SEED)
// The walls along its top, with a round tower every so often.
const WALL = 4
const TOWER = { every: 27, wide: 7, rise: 3 }
// The gardens step down in three terraces of plots, a path between each plot and the next.
const TERRACE = 4
const PLOT = 23

/**
 * A fruit tree in blossom, `dx` cells from its trunk and `up` cells above its
 * foot: a trunk, two boughs, and a crown ringed with flowers that wink.
 * Positive is the brightness of the tree; negative is how far outside it the
 * cell lies, so what stands behind can dim near its edge.
 */
function blossomTree(dx: number, up: number, tall: number, t: number, id: number) {
  const crown = 0.34 * tall + 1.6
  const out = Math.hypot(dx / 1.3, up - (tall - crown * 0.6)) / crown
  if (out < 1) {
    const flower = hash(Math.round(dx) + 40, Math.round(up), id)
    // Flowers crowd the outside of the crown and thin towards the trunk.
    if (flower > 0.82 - 0.45 * out * out) return 0.66 + 0.3 * Math.sin(1.7 * t + 40 * flower)
    return out > 0.84 ? 0.4 : 0.16
  }
  if (Math.abs(dx) < 0.6 && up > -0.5 && up < tall - crown) return 0.62
  if (up > tall * 0.28 && up < tall - crown * 0.8 && Math.abs(Math.abs(dx) - (up - tall * 0.28) * 0.8) < 0.55) return 0.5
  return -Math.max(0.01, (out - 1) * crown)
}

/**
 * The spring footer: inside the Hevsel Gardens, below Amed's walls. The fox
 * walks a garden path with an irrigation channel running beside it. On the
 * near side the beds pass close up, lettuces, beans on their stakes and fresh
 * furrows, and now and then a fruit tree in blossom right by the path. Behind
 * the path the plots step up in terraces between poplars to the basalt cliff,
 * the walls and their round towers along its top. The fox is after a
 * butterfly: the butterfly goes to the pointer, and the fox hurries or dawdles
 * to keep up. Clicking the scene makes the fox leap at it; clicking the fox
 * also makes it talk. It sleeps on the path, the butterfly on its ear, while
 * the space is locked.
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
        if (wave(k / 1.9, 242 ^ SEED) > (cols < 60 ? 0.28 : 0.33)) continue
        trees.push({ x: Math.round(19 * k + 7 * hash(k, 3, 241 ^ SEED) - here), tall: (9 + 5 * hash(k, 2, 241 ^ SEED)) * (cols < 60 ? 0.85 : 1), id: k })
      }
      const near = Array.from({ length: cols }, (_, col) => trees.filter(tree => Math.abs(col - tree.x) < 0.5 * tree.tall + 4))
      const crest = Array.from({ length: cols }, (_, col) => Math.max(3 * TERRACE + 3, Math.round(cliff(col + far) * unit(rows / 70 + 0.2))))
      const sunCol = Math.round(cols * SUN.x)
      const sunRow = Math.round(rows * SUN.y)

      // Swallows: three pairs crossing high up, wings beating.
      const birds: [number, number, boolean][] = []
      for (let i = 0; i < 6; i++) {
        const along = (hash(i, 7, SEED) + t * (0.035 + 0.008 * (i % 3))) % 1
        birds.push([Math.round((i % 2 ? along : 1 - along) * (cols + 40) - 20 + (i > 2 ? 5 : 0)), Math.round(rows * (0.1 + 0.07 * (i % 3)) + 2 * Math.sin(1.3 * t + i) + (i > 2 ? 3 : 0)), Math.sin(9 * t + i) > 0])
      }

      /** Everything above the water: trees, gardens, the walls and sky. `mirrored` leaves the sky's lights out. */
      const land = (col: number, row: number, mirrored = false) => {
        const up = Math.round(bank - row)
        let shade = 1
        layer(ran, 1)
        for (const tree of near[col]) {
          if (up < -0.5 || up > tree.tall + 3) continue
          const tone = blossomTree(col - tree.x, up, tree.tall, t, tree.id)
          if (tone > 0) return tone
          shade *= 0.12 + 0.88 * smoothstep(0.3, 3, -tone)
          // Petals come loose and fall slowly past the trunk.
          const petal = hash(col - tree.x + 50, 3, tree.id)
          if (petal > 0.7 && !mirrored && up < tree.tall && Math.round(tree.tall - ((0.9 * t + 31 * petal) % 1) * tree.tall) === up) return 0.5
        }
        // Meadow flowers: a stem and a bright head, nodding.
        const stem = hash(col + here, 7, SEED)
        if (stem > 0.8 && up > 0) {
          const tall = 1 + Math.floor(3 * hash(col + here, 8, SEED))
          if (up === tall) return 0.74 + 0.22 * Math.sin(2 * t + 30 * stem)
          if (up < tall) return 0.3
        }

        layer(0.4 * ran, 2)
        const gx = col + mid
        // The Ten-Eyed Bridge: a deck with a parapet on ten pointed arches, its piers standing in the river.
        const at = (((gx % BRIDGE_EVERY) + BRIDGE_EVERY) % BRIDGE_EVERY) - 60
        if (at >= 0 && at < ARCHES * ARCH && up > -0.5 && up < 11) {
          if (up === 10) return at % 2 ? 0 : 0.5 * shade
          if (up === 8 || up === 9) return 0.7 * shade
          const off = Math.abs((at % ARCH) - (ARCH - 1) / 2)
          return off > 2.6 || up > 7.4 - off * off * 0.55 ? 0.46 * shade : 0
        }
        // A poplar stands on each path between the plots, lit from the left.
        const plot = Math.floor(gx / PLOT)
        const inPlot = gx - plot * PLOT
        for (const [k, trunk] of [[plot, 1], [plot + 1, 1]]) {
          const tall = 13 + 6 * hash(k, 3 + trunk, 5 ^ SEED)
          const dx = gx - k * PLOT - trunk
          if (up < 0 || up > tall) continue
          const half = up < 3 ? 0.4 : 0.5 + 0.7 * Math.sin((Math.PI * (up - 3)) / (tall - 2.4)) ** 0.55
          if (Math.abs(dx) <= half) return (dx < 0 ? 0.62 : dx === 0 ? 0.44 : 0.26) * shade
          if (Math.abs(dx) <= half + 1.2) shade *= 0.35
        }
        // The plots: each terrace's edge is a low stone line, and every plot is planted its own way.
        if (up > 0 && up <= 3 * TERRACE && inPlot > 4) {
          const step = Math.floor((up - 1) / TERRACE)
          const inStep = (up - 1) % TERRACE
          const crop = hash(plot, step, 9 ^ SEED)
          if (inStep === TERRACE - 1) return 0.3 * shade
          // Rows of vegetables, a young orchard, or lettuce beds; some lie fallow.
          if (crop < 0.3) return inStep === 1 ? 0.22 * shade : 0
          if (crop < 0.55) return inPlot % 3 === 0 && inStep < 2 ? (inStep ? 0.5 : 0.24) * shade : 0
          if (crop < 0.8) return (inPlot + inStep) % 2 && inStep < 2 ? 0.16 * shade : 0
        }

        // The escarpment: basalt columns hanging from its lip. On it the city walls, a round tower
        // every so often, banded in two stones, with battlements and arrow slits.
        const top = crest[col]
        const fx = col + far
        layer(up > top + WALL + TOWER.rise + 2.5 ? 0 : 0.1 * ran, 3)
        const inTower = (((fx % TOWER.every) + TOWER.every) % TOWER.every) - (TOWER.wide - 1) / 2
        const tower = Math.abs(inTower) <= (TOWER.wide - 1) / 2
        const wall = top + WALL + (tower ? TOWER.rise : 0)
        if (up > top && up <= wall) {
          // A tower's shoulders are rounded, and it has a slit to shoot from.
          if (tower && up === wall && Math.abs(inTower) > (TOWER.wide - 3) / 2) return 0
          if (tower && inTower === 0 && (up === wall - 2 || up === wall - 3)) return 0.12
          return (tower ? (inTower < 0 ? 0.9 : 0.56) : (up - top) % 2 ? 0.5 : 0.36) * shade
        }
        if (up === wall + 1 && !(tower && Math.abs(inTower) > (TOWER.wide - 3) / 2)) return fx % 2 ? 0 : (tower ? 0.62 : 0.5) * shade
        if (up === top) return 0.5 * shade
        if (up < top && up > 3 * TERRACE) {
          const column = hash(fx, 1, 52 ^ SEED)
          return column > 0.45 && top - up < 2 + 9 * hash(fx, 2, 52 ^ SEED) ? (0.34 - 0.02 * (top - up)) * shade : 0
        }
        if (mirrored || up <= top) return 0
        // The sun, low over the walls, with eight short rays that breathe.
        const dx = col - sunCol
        const dy = row - sunRow
        const r = Math.hypot(dx, dy)
        if (r < 3.4) return 0.9
        const breath = still ? 0 : 0.6 * Math.sin(1.1 * t)
        if (r > 5 && r < 8 + breath && (dx === 0 || dy === 0 || Math.abs(dx) === Math.abs(dy))) return 0.55
        for (const [bx, by, wingsUp] of birds) {
          const ax = Math.abs(col - bx)
          if (ax < 3 && row === by + (wingsUp ? -ax : ax ? 0 : 1) - (ax === 2 && !wingsUp ? -1 : 0)) return 0.62
        }
        return 0
      }

      const front = Math.floor(1.5 * ran) + 900
      const overhead = Math.round(rows * 0.1)

      return (col: number, row: number) => {
        const under = row - bank
        // A fruit tree right beside the path slides past now and then, its trunk across the view and its crown overhead.
        const beside = mod(col + front, CLOSE_EVERY) - 20
        if (Math.abs(beside) < 20) {
          const out = Math.hypot(beside / 1.5, row - overhead) / 12
          if (out < 1 || (Math.abs(beside) <= 1 && row > overhead)) layer(1.5 * ran, 0)
          if (out < 1) {
            const flower = hash(beside + 40, row, 71 ^ SEED)
            return flower > 0.8 - 0.4 * out * out ? 0.66 + 0.3 * Math.sin(1.7 * t + 40 * flower) : out > 0.88 ? 0.36 : 0.12
          }
          if (Math.abs(beside) <= 1 && row > overhead) return beside < 0 ? 0.6 : beside ? 0.26 : 0.42
        }
        if (under <= -0.5) return Math.max(land(col, row) * room(col, row), 0)
        const world = col + here
        if (under <= 2.5) {
          // The path: a trodden edge, bare earth, dark where a tree shades it.
          layer(ran, 1)
          let shadow = 0
          for (const tree of near[col]) shadow = Math.max(shadow, smoothstep(0.5 * tree.tall, 0.2 * tree.tall, Math.abs(col - tree.x - under)))
          return (under < 0.5 ? 0.7 : hash(world, under, 31 ^ SEED) > 0.84 ? 0.22 : 0) * (1 - 0.55 * shadow)
        }
        if (under <= 6.5) {
          // The irrigation channel beside it: two stone lips, and water running between them.
          layer(ran, 1)
          if (under < 3.5 || under > 5.5) return world % 7 ? 0.4 : 0.2
          const flow = world + Math.round(9 * t + 17.3 * row)
          const group = Math.floor(flow / 22)
          const along = flow - 22 * group - 2 - 9 * hash(group, row, 44)
          return hash(group, row, 43) < 0.7 ? 0.34 * unit(Math.min(along, 3 + 6 * hash(group, row, 45) - along) / 1.3) : 0
        }
        // The beds this side of the path, close up: each planted its own way, a furrow to walk between them.
        layer(1.5 * ran, 0)
        const fx = col + front
        const deep = under - 8
        const bed = Math.floor(fx / BED)
        const inBed = fx - bed * BED
        if (inBed < 4 || deep < 0) return 0
        const kind = hash(bed, 1, 61 ^ SEED)
        if (kind < 0.4) {
          // Lettuces: round heads in staggered rows, hearts catching the light.
          const d = Math.hypot(((inBed + (Math.floor(deep / 5) % 2) * 3) % 6) - 2.5, (deep % 5) - 2)
          return d < 1.2 ? 0.7 : d < 2.3 ? 0.28 : 0
        }
        if (kind < 0.7) {
          // Beans on stakes: stalks with a bright tip, nodding out of step.
          const at = deep % 6
          return inBed % 4 ? 0 : at === 0 ? 0.6 + 0.2 * Math.sin(2 * t + fx) : at < 4 ? 0.32 : 0
        }
        // Freshly sown: bare furrows, and the first shoots.
        return deep % 3 === 0 ? 0.22 : hash(fx, deep, 62 ^ SEED) > 0.93 ? 0.6 : 0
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
      const wing = px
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
