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
  E: '#0a0a0b'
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

// The fox in a round helmet, for the sky over the walls. H is the helmet ring.
export const SPACE_FOX = [
  '.....HHHHHHH.....',
  '...HH.......HH...',
  '..H..Y.....Y..H..',
  '.H...YY...YY...H.',
  '.H...YYYYYYY...H.',
  'H....YEYYYEY....H',
  'H....YYWWWYY....H',
  'H....YYWKWYY....H',
  '.H....YYYYY....H.',
  '.H.............H.',
  '..HH.........HH..',
  '....HHHHHHHHH....',
  '...WWWWWWWWWWW...',
  '..WW.WWWWWWW.WW.Y',
  '.....WW...WW..YYY',
  '.....WW...WW...YW'
]

// Its legs and tail mid-paddle, swapped in while someone points at it.
export const SPACE_FOX_KICK = [
  ...SPACE_FOX.slice(0, 13),
  '..WW.WWWWWWW.WW..',
  '....WW.....WW.YYY',
  '...WW.......WWYW.'
]
