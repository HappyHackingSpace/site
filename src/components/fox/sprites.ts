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

export const COLS = 17
export const ROWS = 14
export const POSES = { sit: SIT, sleep: SLEEP, walkA: WALK_A, walkB: WALK_B, jump: JUMP }
export type Pose = keyof typeof POSES

export const PALETTE: Record<string, string> = {
  Y: '#ffd82b',
  W: '#efe9dc',
  K: '#0a0a0b',
  E: '#0a0a0b',
  H: '#c9c4ba',
  G: '#ffffff',
  S: '#f5db9a'
}

export type Face = { look?: -1 | 0 | 1; blink?: boolean; ear?: boolean; swish?: boolean }

export type Cell = [x: number, y: number, colour: string]

/** Every filled cell of the fox in a pose, with the face applied. */
export function cells(pose: Pose, face: Face = {}): Cell[] {
  const look = face.look ?? 0
  const out: Cell[] = []
  const put = (x: number, y: number, c: string) => {
    if (x < 0 || x >= COLS || y < 0 || y >= ROWS) return
    out.push([x, y, c])
  }
  POSES[pose].forEach((row, y) => {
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
// one animal everywhere. The helmet is the outline of a disk around its head,
// cut flat where it seals at the neck; H is the ring, G the glint on the glass.
const PAD = 3
export const HELMET = { cx: 7 + PAD, cy: 7.5 + PAD, r: 9, collar: 9 + PAD }

function helmeted(rows: string[]) {
  const w = rows[0].length + PAD * 2
  const h = rows.length + PAD
  const g = Array.from({ length: h }, (_, y) => [...'.'.repeat(PAD) + (rows[y - PAD] ?? '.'.repeat(rows[0].length)) + '.'.repeat(PAD)])
  const { cx, cy, r, collar } = HELMET
  const inside = (x: number, y: number) => y <= collar && (x - cx) ** 2 + (y - cy) ** 2 <= r * r
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      if (!inside(x, y)) continue
      const edge = !inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1) || !inside(x, y + 1)
      // The seal crosses the fox's neck; elsewhere the fox stays in front of the glass.
      if (edge && (y === collar || g[y][x] === '.')) g[y][x] = 'H'
    }
  const gx = Math.round(cx + r * 0.2)
  const gy = Math.round(cy - r * 0.8)
  for (const [x, y] of [[gx - 1, gy], [gx, gy], [gx, gy + 1]]) if (g[y][x] === '.') g[y][x] = 'G'
  return g.map(row => row.join(''))
}

export const SPACE_FOX = helmeted(SIT)
// Its legs mid-paddle, swapped in while it swims.
export const SPACE_FOX_KICK = helmeted(WALK_A)

// Little stars that twinkle around the space fox: each grows from a dot to a
// diamond to a cross and back, at its own spot and time, as on claude.dev.
const TWINKLE_SPOTS: [number, number, number][] = [
  [-3, 15, 0],
  [21, 5, 8],
  [-2, 6, 17],
  [22, 13, 23],
  [24, 1, 26],
  [-1, 11, 35]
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
