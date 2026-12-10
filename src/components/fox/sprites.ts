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

/** One path per colour: the whole fox is four SVG elements. */
export function paths(pose: Pose, face: Face = {}) {
  const look = face.look ?? 0
  const d: Record<string, string> = {}
  const put = (x: number, y: number, c: string) => {
    if (x < 0 || x >= COLS || y < 0 || y >= ROWS) return
    d[c] = (d[c] ?? '') + `M${x} ${y}h1v1h-1z`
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
  return d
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
