// Chunky and flat on purpose: one yellow, a white muzzle and tail tip, square
// eyes. E marks the eyes, which move on their own.
const HEAD = [
  '.................',
  '..Y.........Y....',
  '..YY.......YY....',
  '..YYY.....YYY....',
  '..YYYYYYYYYYY....',
  '..YYEYYYYYEYY....',
  '..YYEYYYYYEYY..YY',
  '..YYYWWWWWYYY.YYY',
  '...YYWWKWWYY.YYYY',
  '....YYYYYYY.YYYYW',
  '...YYYYYYYYYYYYW.',
  '...YYYYYYYYYYYY..'
]

const SIT = [...HEAD, '...YY.Y...Y.YY...', '...Y..Y...Y..Y...']
const WALK_A = [...HEAD, '...Y..Y...Y..Y...', '..Y....Y.Y....Y..']
const WALK_B = [...HEAD, '...YY.Y...Y.YY...', '....Y.Y...Y.Y....']
const JUMP = [...HEAD, '...YYYY...YYYY...', '.................']
const SLEEP = [
  '.................',
  '.................',
  '.................',
  '.................',
  '.................',
  '.................',
  '...Y.......Y.....',
  '...YY.....YY.....',
  '...YYYYYYYYY..YY.',
  '..YYKKYYYKKYYYYYY',
  '..YYYWWKWWYYYYYYW',
  '..YYYYYYYYYYYYYW.',
  '..YYYYYYYYYYYYY..',
  '..YYYYYYYYYYYY...'
]

// Winter: a knit beanie with a pompom and a cream brim, the ears poking out at
// the sides. Laid over the top of the head, which sits lower when the fox sleeps.
const BEANIE = ['.......W.........', '......RRR........', '.....RRRRR.......', '....RRRRRRR......', '...WWWWWWWWW.....']
const NIGHTCAP = ['.......W.........', '......RRR........', '.....RRRRR.......', '....WWWWWWW......']
const dressed = (rows: string[], hat: string[], from: number) =>
  rows.map((row, y) => (hat[y - from] ? [...row].map((c, x) => (hat[y - from][x] === '.' ? c : hat[y - from][x])).join('') : row))

export const COLS = 17
export const ROWS = 14
export const POSES = { sit: SIT, sleep: SLEEP, walkA: WALK_A, walkB: WALK_B, jump: JUMP }
export type Pose = keyof typeof POSES

export const PALETTE: Record<string, string> = {
  Y: '#ffd82b',
  W: '#efe9dc',
  K: '#0a0a0b',
  E: '#0a0a0b',
  H: '#d1cfc4',
  G: '#faf9f4',
  S: '#f5db9a',
  // The winter beanie, in the site's stop red so it reads against the yellow fox.
  R: '#ff6b5b'
}

export type Face = { look?: -1 | 0 | 1; blink?: boolean; ear?: boolean; swish?: boolean; hat?: boolean }

export type Cell = [x: number, y: number, colour: string]

// Skating: the head and beanie hold still while the legs work. Each stride is
// the two leg rows, W for a skate: a push kicks the hind leg back, a reach holds
// it out behind for the glide, a step is the small stroke off the front foot,
// and a tuck is the legs pulled up for a jump.
const STRIDES = {
  stand: ['...Y..Y...Y..Y...', '...W..W...W..W...'],
  crouch: ['...Y..Y...Y..Y...', '..W..W.....W..W..'],
  push: ['...Y..Y...Y...YY.', '...W..W...W.....W'],
  reach: ['...Y..Y...Y..YYYW', '...W..W...W......'],
  step: ['..Y...Y...Y..Y...', '.W....W...W..W...'],
  tuck: ['...YW.YW..YW.YW..', '.................']
}
export type Stride = keyof typeof STRIDES
export const STRIDE_NAMES = Object.keys(STRIDES) as Stride[]

/** The fox on skates in its beanie; from behind there is no face, for the spin. */
export function skating(stride: Stride, back = false): Cell[] {
  const head = dressed(HEAD, BEANIE, 0).map((row, y) => (back && y > 4 ? [...row].map((c, x) => (x < 13 && c !== '.' ? 'Y' : c)).join('') : row))
  return draw([...head, ...STRIDES[stride]], {})
}

/** Every filled cell of the fox in a pose, with the face applied. */
export function cells(pose: Pose, face: Face = {}): Cell[] {
  return draw(!face.hat ? POSES[pose] : pose === 'sleep' ? dressed(SLEEP, NIGHTCAP, 5) : dressed(POSES[pose], BEANIE, 0), face)
}

function draw(rows: string[], face: Face): Cell[] {
  const look = face.look ?? 0
  const out: Cell[] = []
  const put = (x: number, y: number, c: string) => {
    if (x < 0 || x >= COLS || y < 0 || y >= ROWS) return
    out.push([x, y, c])
  }
  rows.forEach((row, y) => {
    ;[...row].forEach((c, x) => {
      if (c === '.') return
      if (c === 'E') {
        put(x, y, 'Y')
        // Closed eyes are a short line on the lower row.
        if (face.blink) {
          if (y === 6) [0, 1].forEach(dx => put(x + look + dx - (x > 8 ? 1 : 0), y, 'E'))
        } else put(x + look, y, 'E')
        return
      }
      // The left ear folds when it twitches.
      if (face.ear && x < 5 && y > 0 && y < 3) return
      // The tail lifts a cell when it swishes.
      if (face.swish && x > 12 && y > 5 && y < 12) return put(x, y - 1, c)
      put(x, y, c)
    })
  })
  return out
}

/** One path per colour: the whole fox is four SVG elements. */
export function paths(pose: Pose, face: Face = {}) {
  const d: Record<string, string> = {}
  for (const [x, y, c] of cells(pose, face)) d[c] = (d[c] ?? '') + `M${x} ${y}h1v1h-1z`
  return d
}

const tick = (n: number) => {
  const s = Math.sin(n * 12.9898) * 43758.5453
  return s - Math.floor(s)
}

/**
 * What a sitting fox does with itself, as a function of the clock: it breathes,
 * blinks, glances about, twitches an ear and swishes its tail. Every fox on the
 * site uses it, so they all feel like the same animal. `seed` keeps two foxes
 * on one page from moving in step.
 */
export function idleFace(ms: number, seed = 0): Face & { bob: boolean } {
  const t = ms + seed * 1777
  const glance = tick(Math.floor(t / 2600) + seed)
  return {
    blink: t % 4300 < 130 || (t % 4300 > 300 && t % 4300 < 400 && glance > 0.8),
    look: glance < 0.22 ? -1 : glance < 0.44 ? 1 : 0,
    ear: t % 9100 < 220,
    swish: Math.floor(t / 1100) % 2 === 0,
    bob: Math.floor(t / 700) % 2 === 0
  }
}

// The same fox in a round helmet, for the sky over the walls, so it reads as the
// one animal everywhere. The helmet is a glass bubble around its head: the
// outline of a squarish ellipse whose lower rim crosses in front of the fox.
// H is the rim, G the glint.
export const TOP = 3
export const SIDE = 1
export const HELMET = { cx: 7 + SIDE, cy: 4.6 + TOP, rx: 7.6, ry: 5.8, p: 2.6 }

function helmeted(rows: string[]) {
  const w = rows[0].length + SIDE * 2
  const h = rows.length + TOP
  const g = Array.from({ length: h }, (_, y) => [...'.'.repeat(SIDE) + (rows[y - TOP] ?? '.'.repeat(rows[0].length)) + '.'.repeat(SIDE)])
  const { cx, cy, rx, ry, p } = HELMET
  const inside = (x: number, y: number) => Math.abs((x - cx) / rx) ** p + Math.abs((y - cy) / ry) ** p <= 1
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const rim = inside(x, y) && !(inside(x - 1, y) && inside(x + 1, y) && inside(x, y - 1) && inside(x, y + 1))
      // The rim passes in front of the fox but never over its eyes or nose.
      if (rim && g[y][x] !== 'E' && g[y][x] !== 'K') g[y][x] = 'H'
    }
  const gx = Math.round(cx + rx * 0.5)
  const gy = g.findIndex(row => row[gx] === 'H') + 1
  for (const [x, y] of [[gx - 1, gy], [gx, gy], [gx + 1, gy + 1]]) if (g[y][x] === '.') g[y][x] = 'G'
  return g.map(row => row.join(''))
}

// A spare row under the legs so the fox can sink a pixel inside its helmet.
const EMPTY = '.'.repeat(COLS)
export const SPACE_FOX = helmeted([...SIT, EMPTY])

// The swim: it never stops moving in small ways.
// Over two seconds at 12 frames a second the fox rises and sinks a pixel inside
// its helmet, its legs wave one after another and its tail sways.
export const SWIM_FRAMES = 24
export const SWIM_FPS = 12
const LEGS = [3, 6, 10, 13]

export function swim(k: number) {
  const turn = (2 * Math.PI * k) / SWIM_FRAMES
  const up = [...EMPTY]
  const tip = [...EMPTY]
  LEGS.forEach((x, i) => {
    const s = Math.sin(2 * turn + (i * Math.PI) / 2)
    up[x] = 'Y'
    tip[x + (s > 0.35 ? -1 : s < -0.35 ? 1 : 0)] = 'Y'
  })
  const sway = Math.sin(turn) > 0
  const head = HEAD.map((row, y) =>
    [...row].map((c, x) => (x > 12 && y > 4 && y < 11 && sway ? (HEAD[y + 1]?.[x] ?? '.') : c)).join('')
  )
  const rows = [...head, up.join(''), tip.join('')]
  const sink = Math.cos(turn) < 0
  return helmeted(sink ? [EMPTY, ...rows] : [...rows, EMPTY])
}

// Little stars that twinkle around the space fox: each grows from a dot to a
// diamond to a cross and back, at its own spot and time.
const TWINKLE_SPOTS: [number, number, number][] = [
  [-3, 17, 0],
  [22, 7, 8],
  [-2, 6, 17],
  [23, 15, 23],
  [24, 2, 26],
  [-2, 12, 35]
]
const DOT = [[0, 0]]
const DIAMOND = [[0, -1], [-1, 0], [1, 0], [0, 1]]
const CROSS = [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]]
const TWINKLE = [DOT, DIAMOND, CROSS, DIAMOND, DOT]
export const TWINKLE_FPS = 12
const TWINKLE_LOOP = 60

/** The twinkle cells lit at a frame, in the helmeted sprite's own grid. */
export function twinkles(frame: number): [number, number][] {
  const out: [number, number][] = []
  for (const [x, y, start] of TWINKLE_SPOTS) {
    const k = Math.floor((((frame - start) % TWINKLE_LOOP) + TWINKLE_LOOP) % TWINKLE_LOOP / 3)
    if (k < TWINKLE.length) for (const [dx, dy] of TWINKLE[k]) out.push([x + dx, y + dy])
  }
  return out
}
