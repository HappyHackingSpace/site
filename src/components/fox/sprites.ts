// Drawn on a 24x24 grid, the same square cells the Game of Life uses, so the
// fox and the tower read as one world. E marks the eyes, which move on their own.
const SIT = [
  '........................',
  '....O..............O....',
  '....OO............OO....',
  '....ODO..........ODO....',
  '....ODDO........ODDO....',
  '....ODDYOOOOOOOOYDDO....',
  '....OYYYYYYYYYYYYYYO....',
  '...OYYYYYYYYYYYYYYYYO...',
  '...YYYYYYYYYYYYYYYYYY...',
  '..YYYYYEEYYYYYYEEYYYYY..',
  '..YYYYYEEYYYYYYEEYYYYY..',
  '..WYYYYYYYYYYYYYYYYYYW..',
  '..WWYYYYYYYYYYYYYYYYWW..',
  '...WWWYYYYYYYYYYYYWWW...',
  '....WWWWWWWKKWWWWWWW....',
  '......WWWWWWWWWWWW......',
  '.......OYWWWWWWWYO...OO.',
  '......OYYYWWWWWYYYO.OYYO',
  '......YYYYWWWWWYYYYOYYYY',
  '.....OYYYYWWWWWYYYYOYYYY',
  '.....YYYYYYWWWYYYYYYOYYY',
  '.....YYYYYYYYYYYYYYYYOYW',
  '.....YDDYYYYYYYYYDDYYWWW',
  '.....DDDDYYYYYYYDDDDWWW.'
]

const SLEEP = [
  '.................O......',
  '...........OOOOOODO.....',
  '........OOOYYYYYYDDO....',
  '......OOYYYYYYYYYYYYO...',
  '.....OYYYYYYYYYYYYYYYO..',
  '....OYYYYYYYYYYYYYYYYYO.',
  '...OYYYYYYYYYYYYKKKYYYY.',
  '..OYYYYYYYYYYYYYYYYYYWWK',
  '..YYYYYYYYYYYYYYYYYWWWW.',
  '.OYYYYYYYYYYYYYYYYYYY...',
  '.YYYYYYYYYYYYYOOOOOOOO..',
  '.YYYYYYYYYYYYOYYYYYYYYWW',
  '.WYYYYYYYYYYOYYYYYYYYWWW',
  '..WWYYYYYYYYYYYYYYYWWWW.',
  '....WWWWWWWWWWWWWWWWW...'
]

const WALK_BODY = [
  '................O..O....',
  '...............OYOOYO...',
  '...............YYYYYY...',
  '..............YYYYKYYY..',
  '..............YYYYYYWWWK',
  '..............YYYWWWWW..'
]
const WALK_A = [
  ...WALK_BODY,
  '...WWO.......YYYYWWW....',
  '..WYYYOO....YYYYYWW.....',
  '.WYYYYYYOOOOYYYYYYW.....',
  'WYYYYYYYYYYYYYYYYYW.....',
  '.WYYYYYYYYYYYYYYYYW.....',
  '......YYYYYYYYYYYYY.....',
  '......YYYYYYYYYYYY......',
  '......YYY.....YYY.......',
  '.....DY........YD.......',
  '....DD..........DD......',
  '...DD............DD.....'
]
const WALK_B = [
  ...WALK_BODY,
  '.............YYYYWWW....',
  '..WWO.......YYYYYWW.....',
  '.WYYYOOOOOOOYYYYYYW.....',
  'WYYYYYYYYYYYYYYYYYW.....',
  '.WYYYYYYYYYYYYYYYYW.....',
  '..WW..YYYYYYYYYYYYY.....',
  '......YYYYYYYYYYYY......',
  '.......YY......YY.......',
  '.......DD......DD.......',
  '.......DD......DD.......',
  '......DDD.....DDD.......'
]

// Every pose stands on the bottom row, so swapping poses never makes the fox jump.
const bottom = (rows: string[]) => [...Array(24 - rows.length).fill('.'.repeat(24)), ...rows]

export const POSES = { sit: SIT, sleep: bottom(SLEEP), walkA: bottom(WALK_A), walkB: bottom(WALK_B) }
export type Pose = keyof typeof POSES

export const PALETTE: Record<string, string> = {
  Y: '#ffd82b',
  O: '#c79f0c',
  W: '#efe9dc',
  K: '#0a0a0b',
  D: '#5a4410',
  E: '#0a0a0b'
}

export type Face = { look?: -1 | 0 | 1; blink?: boolean; ear?: boolean; swish?: boolean }

/** One path per colour: a few hundred cells become five SVG elements. */
export function paths(pose: Pose, face: Face = {}) {
  const look = face.look ?? 0
  const d: Record<string, string> = {}
  const put = (x: number, y: number, c: string) => {
    if (x < 0 || x > 23 || y < 0 || y > 23) return
    d[c] = (d[c] ?? '') + `M${x} ${y}h1v1h-1z`
  }
  POSES[pose].forEach((row, y) => {
    ;[...row].forEach((c, x) => {
      if (c === '.') return
      if (c === 'E') {
        put(x, y, 'Y')
        if (face.blink ? y === 10 : true) put(x + look, y, 'E')
        return
      }
      // The left ear folds when it twitches.
      if (face.ear && pose === 'sit' && x < 8 && y > 0 && y < 3) return
      // The tail lifts a cell when it swishes.
      if (face.swish && pose === 'sit' && x > 19 && y > 15) return put(x, y - 1, c)
      put(x, y, c)
    })
  })
  return d
}
