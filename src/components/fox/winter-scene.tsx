'use client'

import { useEffect, useRef } from 'react'
import { hash, smoothstep } from '@/components/snow'
import { cells, PALETTE, skating, SKATER_CENTRE, SKATER_COLS, SKATER_ROWS, type Skater } from './sprites'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const unit = (v: number) => Math.max(0, Math.min(1, v))
const ease = (k: number) => 1 - (1 - k) ** 3
// Darkens the faint end of a tone so reflections and far crests stay quiet.
const soften = (v: number) => (v < 0.5 ? v * v * 1.15 : 0.86 * v)

// The scene is a field of dots on the same 9px grid as the snow. Every cell
// has a brightness; a dot is drawn where that beats the cell's own threshold,
// small or big. The world is measured in cells and scrolls past the fox.
const DOT = 9
const SEED = 15
// Where the shore meets the ice and where on the ice the fox skates, as shares of the height.
const SHORE = 0.57
const RINK = 0.36
const STAR = { x: 0.24, y: 0.17 }
const FIRS = 0.9

/** Smooth noise along a line. */
const wave = (x: number, seed: number) => {
  const i = Math.floor(x)
  const k = x - i
  const s = k * k * (3 - 2 * k)
  return hash(i, 11, seed) * (1 - s) + hash(i + 1, 11, seed) * s
}

/** Smooth noise over a plane. */
const cloud = (x: number, y: number, seed: number) => {
  const i = Math.floor(x)
  const j = Math.floor(y)
  const u = x - i
  const v = y - j
  const s = u * u * (3 - 2 * u)
  const t = v * v * (3 - 2 * v)
  return (hash(i, j, seed) * (1 - s) + hash(i + 1, j, seed) * s) * (1 - t) + (hash(i, j + 1, seed) * (1 - s) + hash(i + 1, j + 1, seed) * s) * t
}

/** How high the far mountains stand at a column, in cells, before scaling to the scene. */
function mountains(wx: number, scale: number) {
  let top = 0
  for (let k = Math.floor(wx / 34) - 1; k < Math.floor(wx / 34) + 2; k++) {
    const off = wx - (k + 0.2 + 0.6 * hash(k, 1, 49 ^ SEED)) * 34
    top = Math.max(top, 29 + 8 * hash(k, 2, 49 ^ SEED) - Math.abs(off) * (0.42 + 0.22 * hash(k, off < 0 ? 3 : 4, SEED)))
  }
  return top * scale + (wave(wx / 7, 50 ^ SEED) - 0.5) * 3.4 + (wave(wx / 2.6, 51 ^ SEED) - 0.5) * 0.9
}

/** A snowy slope `below` cells under its crest: bright where it faces the light, fading with depth. */
function slope(height: (wx: number) => number, wx: number, below: number, light: number, seed: number, reach: number) {
  const at = wx + (cloud(wx / 7, below / 4, seed) - 0.5) * below * 1.5
  return (0.17 + 0.72 * smoothstep(-0.3, 0.3, ((height(at - 1) - height(at + 1)) / 2) * light) + 0.2 * Math.exp(-(1.3 * Math.max(0, below)))) * Math.exp(-((Math.max(0, below) / reach) ** 1.8))
}

/**
 * A fir, `dx` cells from its trunk and `up` cells above its foot: tiers of
 * drooping branches, lit on one side. Positive is the brightness of the tree;
 * negative is how far outside it the cell lies, so what stands behind can
 * dim near its edge.
 */
function fir(dx: number, up: number, tall: number, light: number, id: number) {
  const out = Math.abs(dx)
  const side = +(dx > 0)
  const lit = smoothstep(-2.5, 2.5, dx * light)
  const tier = 2.3 + 0.06 * tall
  const width = (y: number) => 0.38 * tall * Math.max(0, 1 - (y - 3) / (tall - 2)) ** 0.8
  let tone = out < 0.6 && up > -0.5 && up < tall + 0.5 ? (up < 3 ? 0.62 : up > tall - 3 ? 0.75 : 0.34) * unit(1.1 - out) : 0
  for (let k = Math.max(0, Math.floor((up - 3.4 - 0.14 * tall) / tier) - 1), end = k + 5; k < end; k++) {
    const y = 3.4 + 0.14 * tall + (k + 0.45 * side) * tier
    if (y > tall) break
    const half = width(y) * (0.74 + 0.36 * hash(k, side, id)) + 0.9
    const along = out / half
    if (along > 1.08) continue
    const droop = y - 0.62 * out + along * along * half * 0.26 - up
    const thick = tier * (1.15 - 0.72 * along)
    if (droop < -0.6 || droop > thick + 0.4) continue
    const snow = Math.exp(-((Math.max(0, droop - 0.35) / (0.6 + 0.16 * tier)) ** 2)) * (0.44 + 0.3 * lit) * (0.75 + 0.25 * smoothstep(0, 0.5, along))
    tone = Math.max(tone, (0.22 + 0.06 * lit + snow) * unit(1.4 * droop + 1) * unit(thick + 0.7 - droop) * unit((1.08 - along) * half + 0.5))
  }
  return tone > 0.07 ? tone : -Math.max(0.01, up > tall ? Math.hypot(dx, up - tall) : out - 0.8 * width(up + 0.4 * out))
}

// Scroll speed, in cells a second: a push adds to it and it bleeds off to a coast.
const SCROLL = 4
const COAST = 0.4 * SCROLL
const TOP_SPEED = 1.6 * SCROLL
const PUSH = 0.38 * SCROLL
const FPS = 12
// How many cells of trail the skates leave, and how many samples of its path are kept.
const PATH = 44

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
  ...Array.from({ length: glide }, (_, i): Frame => ({ lean: 2, kick: 4, tail: true, lift: (i >> 2) % 2 })),
  { lean: 1, kick: 3, tail: true },
  { kick: 2 }
]
/** The small stroke off the front foot that keeps the rhythm between big ones. */
const shuffle = (): Frame[] => [
  STAND,
  ...hold({ lean: 1, reach: true }, 3),
  { lean: 1, crouch: true, reach: true },
  { lean: 1, crouch: true, push: true },
  { lean: 1, crouch: true },
  ...hold({ lean: 1, kick: 1 }, 3),
  { kick: 1 },
  STAND
]

/** A run of two to four strokes, big and small in turn, ending on a long glide of its own length. */
function run(last: number) {
  const options = [2, 2, 2, 3, 3, 4].filter(n => n !== last)
  const n = options[Math.floor(Math.random() * options.length)]
  const glide = 3 * (5 + Math.floor(9 * Math.random())) + 5
  return { n, frames: Array.from({ length: n }, (_, i) => ((n - 1 - i) % 2 ? shuffle() : stroke(i === n - 1 ? glide : 2))).flat() }
}

// The trick: a wind-up crouch, a spin in the air, a landing, then straight into a push.
const WIND_UP = 6 / FPS
const AIR = 10 / FPS
const LANDING = 4 / FPS

/**
 * The winter footer: a frozen lake under far mountains, a line of low hills
 * and tall firs, each sliding past at its own pace, all mirrored in the ice.
 * The fox skates in its beanie in the middle of it: a crouch, a kick, a long
 * glide with a leg held out behind, each push speeding the world along. It
 * drifts up and down the lake after the pointer, and its skates leave a line
 * that fades behind it. Clicking the scene makes it jump and spin; clicking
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
    const ink = getComputedStyle(document.documentElement).getPropertyValue('--color-ash').trim()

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
    let x0 = 0
    let y0 = 0
    let cols = 0
    let rows = 0
    let shore = 0
    let ice = 0
    let px = 5
    // How far the world has scrolled, in cells, and how fast.
    let ran = 0
    let v = SCROLL
    let push = 0
    // The fox's place up and down the lake, in rows from its home row, on a soft spring toward the pointer.
    let pointer: number | null = null
    let drift = 0
    let driftSpeed = 0
    let path: number[] = []
    let cut = 0
    let trick = -1
    let wantTrick = false
    let now: Frame = STAND
    let turned = 0
    let lifted = 0
    let queue: Frame[] = []
    let strokes = 0
    let ticks = 0
    // Where the fox stands on screen, so the dots can give it room.
    let body = { left: 0, top: 0, w: 0, h: 0 }
    // Chips of ice thrown up behind the skate at each push.
    let spray: { x: number; y: number; vx: number; vy: number; born: number }[] = []

    // Each layer of the scene slides at its own pace; the field reports which one a cell showed.
    let slid = 0
    let depth = 0
    const layer = (by: number, at: number) => {
      slid = by
      depth = at
    }

    /** Builds this frame's brightness for every cell. */
    const field = (t: number) => {
      const here = Math.floor(ran)
      const fox = Math.round(0.5 * (cols - 1))
      const far = Math.floor(0.125 * ran) + 500
      const mid = Math.floor(0.5 * ran) + 900
      const scale = unit(shore / 66)
      const ridge = (wx: number) => shore - Math.round(3 + 5 * wave(wx / 26, 81 ^ SEED))
      const trees: { x: number; tall: number; id: number }[] = []
      for (let k = Math.floor((here - 12) / 15); 15 * k < here + cols + 12; k++) {
        if (wave(k / 1.7, 242 ^ SEED) > (cols < 60 ? 0.75 : 0.6) * FIRS) continue
        trees.push({ x: Math.round(15 * k + 5 * hash(k, 3, 241 ^ SEED) - here), tall: (12 + 6 * hash(k, 2, 241 ^ SEED)) * (cols < 60 ? 0.88 : 1), id: k })
      }
      const near = Array.from({ length: cols }, (_, col) => trees.filter(tree => Math.abs(col - tree.x) < 0.4 * tree.tall + 4))
      const crest = Array.from({ length: cols }, (_, col) => mountains(col + far, scale))
      const hill = Array.from({ length: cols }, (_, col) => ridge(col + mid))
      const peak = (wx: number) => mountains(wx, scale)
      const starCol = Math.round(cols * STAR.x)
      const starRow = Math.round(STAR.y * rows)

      // How much the dots give way around the fox.
      const room = (col: number, row: number) => {
        if (!body.w) return 1
        const dx = x0 + DOT * col - body.left
        const dy = y0 + DOT * row - body.top
        const away = ((2 * Math.hypot((dx - body.w / 2) / body.w, (dy - body.h / 2) / body.h) - 0.82) * Math.min(body.w, body.h)) / 2 / DOT
        return smoothstep(0.6, 2.2, away + (cloud(col / 3.2 + 0.15 * t, row / 3.2, 193) - 0.5) * smoothstep(0.6, 1.6, away))
      }

      /** Everything above the ice: firs, hills, mountains and sky. `mirrored` leaves the sky's lights out. */
      const land = (col: number, row: number, mirrored = false) => {
        let shade = 1
        layer(ran, 1)
        for (const tree of near[col]) {
          const up = shore - row
          if (up < -0.5 || up > tree.tall + 5) continue
          const tone = fir(col - tree.x, up, tree.tall, -1, tree.id)
          if (tone > 0) return tone
          shade *= 0.14 + 0.86 * smoothstep(0.6, 4.6, -tone)
        }
        layer(0.5 * ran, 2)
        const under = row - hill[col]
        if (under >= 0) return soften(0.42 * Math.exp(-under / 2.6)) * shade
        // Small trees stand along the low hills.
        for (let k = Math.floor((col + mid) / 7) - 1, end = under > -14 ? k + 3 : k; k < end; k++) {
          if (wave(k / 2.3, 82 ^ SEED) > 0.55) continue
          const at = 7 * k + Math.round(4 * hash(k, 1, 83 ^ SEED))
          const tall = 5 + 4 * hash(k, 2, 83 ^ SEED)
          const up = ridge(at) - row
          const out = Math.abs(col + mid - at) - (tall - up) * 0.36
          if (up >= 0 && up <= tall && out < 0.3) return 0.36 * shade
          if (up <= tall + 1.5) shade *= smoothstep(0.3, 2.2, out)
        }
        shade *= smoothstep(0, 2.5, -under)
        let tone = 0
        const below = row - (shore - crest[col])
        layer(below < -0.5 ? 0 : 0.125 * ran, 3)
        if (below > -0.5) {
          tone = Math.min(below > 15 ? 0 : 0.74 * slope(peak, col + far, below, -1, 66 ^ SEED, 5) + 0.09 * +(below < 2.5), below < 1.5 && shade > 0.8 ? 1 : 0.42)
          if (below < 0.5) tone *= below + 0.5
        } else if (!mirrored) {
          // One bright star, breathing, and a few faint ones that twinkle.
          const dx = Math.abs(col - starCol)
          const dy = row - starRow
          const breath = still ? 1 : 0.85 + 0.15 * Math.sin(1.6 * t)
          if (dx < 9 && Math.abs(dy) < 12) {
            const ray = dx === 0 ? 1 - Math.abs(dy) / ((dy > 0 ? 9.5 : 6.5) * breath) : dy === 0 ? 1 - dx / (5.5 * breath) : dx === Math.abs(dy) ? 0.62 - 0.22 * dx : 0
            if (ray > 0.08) return 0.18 + 0.8 * ray
            shade *= smoothstep(2, 7, Math.hypot(dx, 0.7 * dy))
          }
          const spark = hash(col, row, 119 ^ SEED)
          if (spark > 0.994) tone = 0.2 + 0.14 * Math.sin(1.3 * t + 9000 * spark)
        }
        return tone * shade
      }

      return (col: number, row: number) => {
        const under = row - shore
        if (under <= -0.5) return Math.max(land(col, row) * room(col, row), 0)
        const edge = unit(under + 0.75)
        const world = col + here
        const behind = fox - col
        if (under > 2.5) {
          // The lake: the shore mirrored and shimmering, old scratches sliding by, and the fresh line behind the skates.
          const line = ice + Math.round(path[behind - 5] ?? (behind < 5 ? drift : 0))
          const fresh = behind > 0 ? 2 - smoothstep(12, 17, behind) - smoothstep(32, 43, behind) : 0
          const deep = under - 2.5
          const mirror = land(Math.max(0, Math.min(cols - 1, col + Math.round(0.7 * Math.sin(1.9 * row + 0.6 * t)))), shore - 1 - 1.5 * deep, true)
          const slide = world + Math.round(ran * (2.9 + 0.2 * deep) + 17.3 * row)
          const group = Math.floor(slide / 52)
          const along = slide - 52 * group - 4 - 34 * hash(group, row, 44)
          const scratch = deep > 3 && hash(group, row, 43) < 0.55 ? 0.3 * unit(Math.min(along, 3 + 8 * hash(group, row, 45) - along) / 1.3) : 0
          if (row === line && fresh > 0) {
            layer(ran, 0)
            return fresh > 1 ? 0.45 * fresh - 0.15 : 0.3 * fresh
          }
          if (mirror < 0.1) layer(ran, 1)
          const beside = Math.abs(row - line) === 1 ? 1 - 0.65 * Math.min(1, fresh) : 1
          return Math.max(scratch, soften(0.2 * Math.exp(-deep) + mirror * 0.72)) * beside * (row < ice + drift ? room(col, row) : 1)
        }
        // The snowbank at the water's edge, with the firs' shadows falling across it.
        layer(ran, 1)
        let shadow = 0
        const bright = smoothstep(0.6, -0.6, under - 2.6 - 2.2 * Math.abs(Math.sin(world / 5.5)))
        for (const tree of near[col]) shadow = Math.max(shadow, smoothstep(0.6, -0.6, Math.abs(col - tree.x - under * 1.1) - tree.tall * 0.3 + 0.55 * under) * smoothstep(0.3, 1, under))
        return (0.3 + +(bright > 0.5) * 0.5) * (1 - +(shadow > 0.5) * (under < 3 ? 0.62 : 1)) * edge
      }
    }

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      const tone = field(t)
      // Only what has scrolled into view is drawn.
      const reveal = still ? h : innerHeight - el.getBoundingClientRect().top + 36
      ctx.fillStyle = ink
      ctx.beginPath()
      for (let row = 0, y = y0; row < rows && y < reveal; row++, y += DOT) {
        // Dots from layers sliding at different paces can land on top of each other; the nearer one wins.
        let at = -9
        let size = 0
        let front = 0
        const flush = () => {
          if (!size) return
          ctx.moveTo(x0 + (at + size) * DOT, y)
          ctx.arc(x0 + DOT * at, y, DOT * size, 0, Math.PI * 2)
        }
        for (let col = 0; col < cols; col++) {
          const value = tone(col, row)
          if (value < 0.035) continue
          const whole = Math.floor(slid)
          const grain = hash(col + whole, row, 24301)
          if (value < 0.05 + 0.15 * grain) continue
          const x = col - (slid - whole)
          if (x - at > 0.72) flush()
          else if (depth >= front) continue
          at = x
          size = value > 0.47 + 0.1 * grain ? 0.267 : 0.15
          front = depth
        }
        flush()
      }
      // The dots sit back so the fox is the brightest thing on the ice.
      ctx.globalAlpha = 0.7
      ctx.fill()
      ctx.globalAlpha = 1

      const facing = Math.cos(turned)
      const fox = sleeping.current ? sprite('asleep') : sprite({ lean: now.lean, crouch: now.crouch, kick: now.kick, reach: now.reach, tuck: now.tuck, pompom: now.pompom, tail: now.tail, back: facing < 0 })
      const fw = SKATER_COLS * px
      const fh = SKATER_ROWS * px
      const x = Math.round(w / 2)
      // The blades rest just above the row the trail is drawn on.
      const feet = Math.round(y0 + DOT * (ice + drift) - 2.4 + 0.5 * px - lifted)
      ctx.imageSmoothingEnabled = false
      ctx.save()
      ctx.translate(x, feet)
      // The sprite faces left and the fox skates right, so it is mirrored. A spin squeezes it edge-on.
      ctx.scale(-Math.max(0.12, Math.abs(facing)), 1)
      ctx.drawImage(fox, -SKATER_CENTRE * px, -fh, fw, fh)
      ctx.restore()
      ctx.fillStyle = PALETTE.W
      const chip = Math.max(2, Math.round(px * 0.4))
      for (const bit of spray) {
        const age = t - bit.born
        if (age < 0) continue
        ctx.fillRect(Math.round(x + bit.x + bit.vx * age), Math.round(feet + bit.y + bit.vy * age + 90 * age * age), chip, chip)
      }
      const top = feet - fh
      body = { left: x - fw / 2, top, w: fw, h: fh }
      if (hit.current) {
        hit.current.style.transform = `translate(${body.left}px, ${top}px)`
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
      x0 = (w % DOT) / 2
      y0 = (h % DOT) / 2
      cols = Math.floor((w - x0) / DOT) + 2
      rows = Math.floor((h - y0) / DOT) + 1
      shore = Math.round(rows * SHORE)
      ice = shore + Math.round((rows - shore) * RINK)
      px = w < 700 ? 4 : 5
      if (still) draw(0)
    }

    const step = (t: number, dt: number) => {
      const awake = !sleeping.current
      spray = spray.filter(bit => t - bit.born < 0.45)
      // Up and down the lake after the pointer, never off the ice.
      const target = pointer === null || !awake ? 0 : Math.max(-6, shore + 5 - ice, Math.min(9.5, rows - 3 - ice, pointer * rows - ice))
      driftSpeed += ((target - drift) * 1.1 - 2.1 * driftSpeed) * dt
      drift += driftSpeed * dt
      if (trick >= 0) {
        const since = t - trick
        const k = unit((since - WIND_UP) / AIR)
        // Two full turns in the air, seen from the front, the side and behind.
        lifted = 46 * 4 * k * (1 - k)
        turned = Math.PI * 4 * ease(k)
        now = since < WIND_UP ? { crouch: true, lean: 1 } : k < 1 ? { tuck: true, tail: true } : { crouch: true, lean: 1, pompom: true }
        if (since > WIND_UP + AIR + LANDING) {
          trick = -1
          lifted = 0
          turned = 0
          queue = []
          strokes = 0
        }
      } else if (awake) {
        // The skating runs on a 12-frames-a-second clock, one frame of the stroke at a time.
        for (const due = Math.floor(t * FPS); ticks < due; ticks = Math.max(ticks + 1, due - 2)) {
          if (!queue.length) {
            const next = run(strokes)
            strokes = next.n
            queue = next.frames
          }
          now = queue.shift()!
          if (now.push) {
            push = PUSH
            for (let i = 0; i < 5; i++) spray.push({ x: -(7 + 2 * Math.random()) * px, y: -2 - 6 * Math.random(), vx: -(25 + 55 * Math.random()), vy: -(15 + 45 * Math.random()), born: t + 0.05 * i })
          }
        }
        lifted = now.lift ?? 0
        // A trick waits for all four skates to be on the ice.
        if (wantTrick && !now.kick && !now.reach) {
          wantTrick = false
          trick = t
        }
      }
      // A push comes on over a quarter of a second, and the speed bleeds back to a coast. Asleep, it stops.
      const gain = push * Math.min(1, 4 * dt)
      push -= gain
      v = awake ? Math.min(TOP_SPEED, v + gain - (v - COAST) * 0.4 * dt) : v * Math.exp(-2 * dt)
      ran += v * dt
      // The skates' path is remembered so the line behind them bends where the fox did.
      for (; cut < Math.floor(4.4 * ran); cut++) path = [drift, ...path].slice(0, PATH)
    }

    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)

    let raf = 0
    let last = 0
    const loop = (time: number) => {
      raf = requestAnimationFrame(loop)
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

    const move = (e: PointerEvent) => {
      // A touch steers on release; a mouse steers as it moves.
      if ((e.pointerType === 'touch') !== (e.type === 'pointerup')) return
      const r = el.getBoundingClientRect()
      const y = (e.clientY - r.top) / r.height
      pointer = y < 0 || y > 1 || e.clientX < r.left || e.clientX > r.right ? null : y
    }
    const leave = () => (pointer = null)
    const jump = () => {
      if (!still && !sleeping.current) wantTrick = true
    }
    if (!still) {
      addEventListener('pointermove', move)
      addEventListener('pointerup', move)
      document.documentElement.addEventListener('mouseleave', leave)
    }
    el.addEventListener('click', jump)

    return () => {
      ro.disconnect()
      io.disconnect()
      cancelAnimationFrame(raf)
      removeEventListener('pointermove', move)
      removeEventListener('pointerup', move)
      document.documentElement.removeEventListener('mouseleave', leave)
      el.removeEventListener('click', jump)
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
