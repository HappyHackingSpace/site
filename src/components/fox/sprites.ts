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
  R: '#ff6b5b',
  // The summer diving mask.
  B: '#6f7cf7'
}

export type Face = { look?: -1 | 0 | 1; blink?: boolean; ear?: boolean; swish?: boolean; hat?: boolean }

export type Cell = [x: number, y: number, colour: string]

// Skating. The fox is put together cell by cell for each frame so the motion can
// be drawn the way pixel art leans and crouches, by shifting rows, instead of
// turning the whole sprite. It faces left, the way its tail trails.
export const SKATER_COLS = COLS + 3
export const SKATER_ROWS = ROWS + 1
// The column the body is centred on, for placing and mirroring the sprite.
export const SKATER_CENTRE = 8.5

export type Skater = {
  /** How far the head and shoulders are thrown forward, in cells. */
  lean?: 0 | 1 | 2
  /** Knees bent: the body sits a cell lower. */
  crouch?: boolean
  /** The hind leg's sweep: 0 on the ground, 1 sliding back, 2 kicked out, 3 lifted, 4 held high. */
  kick?: 0 | 1 | 2 | 3 | 4
  /** The front leg reaching ahead for the small stroke. */
  reach?: boolean
  /** Legs pulled up under the body, for a jump. */
  tuck?: boolean
  /** The pompom lagging behind the head. */
  pompom?: boolean
  tail?: boolean
  /** Seen from behind, with no face, for a spin. */
  back?: boolean
}

/** The fox on skates in its beanie, as cells on the skater's own, slightly larger, grid. */
export function skating({ lean = 0, crouch = false, kick = 0, reach = false, tuck = false, pompom = false, tail = false, back = false }: Skater = {}): Cell[] {
  const out: Cell[] = []
  const put = (x: number, y: number, c: string) => {
    if (x >= 0 && x < SKATER_COLS && y >= 0 && y < SKATER_ROWS) out.push([x, y, c])
  }
  const drop = crouch || tuck ? 1 : 0
  dressed(HEAD, BEANIE, 0).forEach((row, y) => {
    ;[...row].forEach((c, x) => {
      if (c === '.') return
      const isTail = x > 12 && y > 4
      // The lean throws the top of the head furthest; the tail stays behind.
      const dx = isTail ? 0 : -(lean > 0 && y < 7 ? 1 : 0) - (lean > 1 && y < 4 ? 1 : 0) + (pompom && y === 0 ? 1 : 0)
      const dy = drop - (isTail && tail && y < 11 ? 1 : 0)
      if (c === 'E' || (back && !isTail && y > 4 && c !== 'Y')) put(x + dx, y + dy, 'Y')
      if (!(back && !isTail && y > 4)) put(x + dx, y + dy, c === 'E' ? 'E' : c)
    })
  })
  // A leg on the wall: shin, a boot with its toe forward, and the blade under it.
  const stand = (x: number) => {
    if (!drop) put(x, 12, 'Y')
    put(x - 1, 13, 'W')
    put(x, 13, 'W')
    for (let b = -2; b <= 0; b++) put(x + b, 14, 'H')
  }
  if (tuck) {
    for (const x of [3, 6, 10, 13]) {
      put(x - 1, 13, 'W')
      put(x, 13, 'W')
    }
    return out
  }
  stand(reach ? 2 : 3)
  stand(6)
  stand(10)
  if (kick === 0) stand(13)
  if (kick === 1) stand(14)
  if (kick === 2) {
    put(14, 12, 'Y')
    put(15, 12, 'Y')
    put(16, 13, 'W')
    put(17, 13, 'W')
    for (let b = 16; b <= 18; b++) put(b, 14, 'H')
  }
  if (kick > 2) {
    // Lifted behind, the boot hangs toe down with its blade to the rear.
    const y = kick === 3 ? 12 : 11
    put(15, y, 'Y')
    put(16, y, 'Y')
    put(17, y, 'W')
    put(17, y - 1, 'W')
    put(18, y, 'H')
    put(18, y - 1, 'H')
  }
  return out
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

// Summer: the fox under water. Its head faces the reader in a diving mask, two
// lenses in one frame, with a snorkel: a mouthpiece from its mouth across to a
// tube that rises past its ear. The body trails behind and below the head, the
// legs slanting back and kicking one after another, the tail streaming. The
// head never flips: to swim the other way only the body, legs and tail swing
// across, so the snorkel stays on the same side of the face.
const SWIMMER_MARGIN = 5
export const SWIMMER_COLS = COLS + 2 * SWIMMER_MARGIN
export const SWIMMER_ROWS = ROWS + 1
/** The column the head is centred on, for placing the sprite. */
export const SWIMMER_CENTRE = 7.5 + SWIMMER_MARGIN
const lens = (x: number) => (x > 2 && x < 6) || (x > 8 && x < 12)
const MASK: [number, number][] = [4, 5, 6, 7].flatMap(y => Array.from({ length: 13 }, (_, i): [number, number] => [i + 1, y]).filter(([x]) => y === 4 || y === 7 ? x > 1 && x < 13 : !lens(x)))
const SNORKEL: [number, number][] = [...Array.from({ length: 9 }, (_, y): [number, number] => [14, y]), ...Array.from({ length: 6 }, (_, i): [number, number] => [i + 8, 8]), [12, 9], [13, 9], [14, 9]]

/**
 * The diving fox at a frame of its paddle, as cells on the swimmer's own grid.
 * `heading` is the way it swims, -1 left or 1 right; `trail` is how far the
 * body streams behind the head, from 0, upright and treading water as it turns
 * round, to 2, swimming; `blink` closes its eyes.
 */
export function snorkelling(frame: number, { heading = -1, trail = 2, blink = false }: { heading?: -1 | 1; trail?: 0 | 1 | 2; blink?: boolean } = {}): Cell[] {
  const turn = (2 * Math.PI * frame) / SWIM_FRAMES
  const sway = Math.sin(turn) > 0
  const out: Cell[] = []
  const put = (x: number, y: number, c: string) => {
    if (x + SWIMMER_MARGIN >= 0 && x + SWIMMER_MARGIN < SWIMMER_COLS && y >= 0 && y < SWIMMER_ROWS) out.push([x + SWIMMER_MARGIN, y, c])
  }
  // What trails is drawn for a fox heading left and swung across the head's middle for one heading right.
  const behind = (x: number, y: number, c: string) => put(heading < 0 ? x : 14 - x, y, c)
  // The further down the body, the further behind the head it trails.
  const back = (y: number) => (y < 9 ? 0 : y < 11 ? Math.ceil(trail / 2) : trail)
  HEAD.forEach((row, y) => {
    ;[...row].forEach((c, x) => {
      const isTail = x > 12 && y > 4
      const cell = isTail && y < 11 && sway ? (HEAD[y + 1]?.[x] ?? '.') : c
      if (cell === '.') return
      // The tail streams out a little further than the body it hangs from.
      const dx = isTail ? Math.max(back(y), Math.ceil(trail / 2)) : back(y)
      if (cell === 'E') {
        put(x, y, 'Y')
        if (!blink || y === 6) put(x, y, 'E')
      } else if (isTail || y > 8) behind(x + dx, y, cell)
      else put(x, y, cell)
    })
  })
  for (const [x, y] of MASK) put(x, y, 'B')
  for (const [x, y] of SNORKEL) put(x, y, 'H')
  LEGS.forEach((x, i) => {
    const kick = Math.sin(2 * turn + (i * Math.PI) / 2)
    const flick = kick > 0.35 ? 1 : kick < -0.35 ? -1 : 0
    const knee = x + trail + Math.ceil(trail / 2)
    behind(x + trail, 12, 'Y')
    behind(knee, 13, 'Y')
    // Treading water the feet only swing. Swimming, each leg slants back, and its kick sweeps
    // the foot up level with the knee and then down under it.
    if (!trail) behind(knee + flick, 14, 'Y')
    else if (flick > 0) behind(knee + 1, 13, 'Y')
    else behind(knee + 1 + flick, 14, 'Y')
  })
  return out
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
