// Each icon is a list of 16x16 frames played while its item is hovered.
// A frame row uses '#' for a lit pixel, '+' for a dim one and '.' for empty.
export type Frame = string[]
export type IconName = keyof typeof icons

const N = 16
const blank = (): string[][] => Array.from({ length: N }, () => Array(N).fill('.'))
const rows = (g: string[][]): Frame => g.map(r => r.join(''))

// Real Life on a small torus, drawn at `scale` pixels per cell, so the
// event-kind icons behave like the patterns they stand for in the oak.
function life(cells: [number, number][], { gens, size = 8, at = [2, 2] }: { gens: number; size?: number; at?: [number, number] }) {
  const scale = N / size
  let live = new Set(cells.map(([x, y]) => `${(x + at[0]) % size},${(y + at[1]) % size}`))
  const frames: Frame[] = []
  for (let g = 0; g < gens; g++) {
    {
      const grid = blank()
      for (const k of live) {
        const [x, y] = k.split(',').map(Number)
        for (let dy = 0; dy < scale; dy++) for (let dx = 0; dx < scale; dx++) grid[y * scale + dy][x * scale + dx] = '#'
      }
      frames.push(rows(grid))
    }
    const counts = new Map<string, number>()
    for (const k of live) {
      const [x, y] = k.split(',').map(Number)
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dy) continue
          const n = `${(x + dx + size) % size},${(y + dy + size) % size}`
          counts.set(n, (counts.get(n) ?? 0) + 1)
        }
    }
    live = new Set([...counts].filter(([k, c]) => c === 3 || (c === 2 && live.has(k))).map(([k]) => k))
  }
  return frames
}

const BONE = [
  '................',
  '................',
  '................',
  '................',
  '.##..........##.',
  '####........####',
  '.##############.',
  '..############..',
  '..############..',
  '.##############.',
  '####........####',
  '.##..........##.',
  '................',
  '................',
  '................',
  '................'
]
const CRACK: [number, number][] = [[8, 6], [7, 7], [8, 8], [9, 9]]

// An x-ray scan passes over a bone; once it has passed the crack, the fracture
// shows and a detection box locks onto it.
function boneScan(): Frame[] {
  const frames: Frame[] = []
  for (let s = -1; s <= 17; s++) {
    const g = BONE.map(r => r.split(''))
    if (s > 9) for (const [x, y] of CRACK) g[y][x] = '.'
    if (s >= 0 && s < N) for (let y = 2; y < 14; y++) g[y][s] = g[y][s] === '#' ? '#' : '+'
    if (s >= 15) {
      for (const [x, y] of [[5, 3], [6, 3], [5, 4], [11, 3], [10, 3], [11, 4], [5, 12], [6, 12], [5, 11], [11, 12], [10, 12], [11, 11]]) g[y][x] = '+'
    }
    frames.push(rows(g))
  }
  const last = frames[frames.length - 1]
  return [...frames, last, last, last, last]
}

// A 3-4-2 network; the signal moves one layer per frame.
function network(): Frame[] {
  const layers: [number, number][][] = [
    [[2, 4], [2, 8], [2, 12]],
    [[8, 2], [8, 6], [8, 10], [8, 14]],
    [[13, 6], [13, 10]]
  ]
  const draw = (hot: number) => {
    const g = blank()
    for (let l = 0; l < layers.length - 1; l++)
      for (const [x0, y0] of layers[l])
        for (const [x1, y1] of layers[l + 1]) {
          const steps = x1 - x0
          for (let i = 1; i < steps; i++) {
            const x = x0 + i
            const y = Math.round(y0 + ((y1 - y0) * i) / steps)
            g[y][x] = hot === l ? '+' : g[y][x] === '+' ? '+' : '.'
          }
        }
    layers.forEach((nodes, l) =>
      nodes.forEach(([x, y]) => {
        for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) g[y + dy - 1][x + dx - 1] = l === hot || l === hot + 1 ? '#' : '+'
      })
    )
    return rows(g)
  }
  return [draw(-1), draw(0), draw(0), draw(1), draw(1), draw(2), draw(-1)]
}

// Feature maps: a stack of layers, the signal sinking through them.
function layers(): Frame[] {
  const draw = (hot: number) => {
    const g = blank()
    for (let l = 0; l < 3; l++) {
      const o = l * 3
      const c = l === hot ? '#' : '+'
      for (let i = 0; i < 9; i++) {
        g[1 + o][1 + o + i] = c
        g[9 + o][1 + o + i] = c
        g[1 + o + i][1 + o] = c
        g[1 + o + i][9 + o] = c
      }
    }
    return rows(g)
  }
  return [draw(-1), draw(0), draw(1), draw(2), draw(2), draw(-1)]
}

// A convolution window slides over a picture and fills a feature column.
function features(): Frame[] {
  const pic = ['.####.', '#....#', '#.##.#', '#....#', '#.##.#', '.####.']
  const frames: Frame[] = []
  const pos: [number, number][] = [[0, 0], [2, 0], [0, 2], [2, 2], [0, 4], [2, 4]]
  for (let f = 0; f <= pos.length; f++) {
    const g = blank()
    pic.forEach((r, y) => r.split('').forEach((c, x) => c === '#' && (g[5 + y][1 + x] = '+')))
    if (f < pos.length) {
      const [wx, wy] = pos[f]
      for (let i = 0; i < 4; i++) {
        g[4 + wy][wx + i] = '#'
        g[7 + wy][wx + i] = '#'
        g[4 + wy + i][wx] = '#'
        g[4 + wy + i][wx + 3] = '#'
      }
    }
    for (let k = 0; k < Math.min(f, pos.length); k++) {
      const y = 3 + k * 2
      g[y][12] = '#'
      g[y][13] = '#'
    }
    frames.push(rows(g))
  }
  return [...frames, frames[frames.length - 1], frames[frames.length - 1]]
}

// A seed in the ground grows into a small oak: where HHS began.
function sprout(): Frame[] {
  const ground = (g: string[][]) => { for (let x = 1; x < 15; x++) g[14][x] = '+' }
  const steps: [number, number][][] = [
    [[7, 13], [8, 13]],
    [[7, 12], [8, 12], [7, 11], [8, 11]],
    [[7, 10], [8, 10], [7, 9], [8, 9]],
    [[7, 8], [8, 8], [6, 8], [9, 8]],
    [[6, 4], [7, 4], [8, 4], [9, 4], [5, 5], [6, 5], [7, 5], [8, 5], [9, 5], [10, 5], [6, 6], [7, 6], [8, 6], [9, 6]],
    [[5, 2], [6, 2], [7, 2], [8, 2], [9, 2], [10, 2], [4, 3], [5, 3], [6, 3], [7, 3], [8, 3], [9, 3], [10, 3], [11, 3], [3, 4], [4, 4], [5, 4], [6, 4], [7, 4], [8, 4], [9, 4], [10, 4], [11, 4], [12, 4], [3, 5], [4, 5], [5, 5], [6, 5], [7, 5], [8, 5], [9, 5], [10, 5], [11, 5], [12, 5], [4, 6], [5, 6], [6, 6], [7, 6], [8, 6], [9, 6], [10, 6], [11, 6], [5, 7], [6, 7], [7, 7], [8, 7], [9, 7], [10, 7]]
  ]
  const frames: Frame[] = []
  const g = blank()
  ground(g)
  frames.push(rows(g))
  for (const s of steps) {
    for (const [x, y] of s) g[y][x] = '#'
    frames.push(rows(g))
  }
  const last = frames[frames.length - 1]
  return [...frames, last, last, last]
}


const put = (g: string[][], pts: [number, number][], c = '#') => { for (const [x, y] of pts) if (x >= 0 && x < N && y >= 0 && y < N) g[y][x] = c }
const rect = (x0: number, y0: number, x1: number, y1: number): [number, number][] => {
  const out: [number, number][] = []
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) out.push([x, y])
  return out
}
const hold = (frames: Frame[], n = 3) => [...frames, ...Array(n).fill(frames[frames.length - 1])]

// A padlock whose shackle lifts free: an authentication check bypassed.
function unlock(): Frame[] {
  return hold([3, 3, 2, 1].map(top => {
    const g = blank()
    put(g, rect(3, 8, 12, 14))
    put(g, [[7, 10], [8, 10], [7, 11], [8, 11], [7, 12], [8, 12]], '.')
    put(g, [...rect(5, top, 10, top), ...rect(4, top + 1, 4, 7), ...rect(11, top + 1, 11, top + 4)])
    return rows(g)
  }))
}

// A row of password dots giving way one by one to cracked characters.
function crack(): Frame[] {
  const frames: Frame[] = []
  for (let k = 0; k <= 4; k++) {
    const g = blank()
    put(g, [...rect(0, 4, 15, 4), ...rect(0, 11, 15, 11), ...rect(0, 4, 0, 11), ...rect(15, 4, 15, 11)], '+')
    for (let i = 0; i < 4; i++) {
      const x = 2 + i * 3
      if (i < k) put(g, [[x, 6], [x + 1, 6], [x, 7], [x + 1, 8], [x, 9], [x + 1, 9]])
      else put(g, [[x, 7], [x + 1, 7], [x, 8], [x + 1, 8]], '+')
    }
    frames.push(rows(g))
  }
  return hold(frames)
}

// Nested folders, and a cursor climbing out of each with ../ until it is outside them all.
function climb(): Frame[] {
  const frames: Frame[] = []
  for (let k = 0; k <= 4; k++) {
    const g = blank()
    for (let l = 0; l < 3; l++) {
      const o = l * 2
      put(g, [...rect(1 + o, 4 + o, 14 - o, 4 + o), ...rect(1 + o, 15 - o, 14 - o, 15 - o), ...rect(1 + o, 4 + o, 1 + o, 15 - o), ...rect(14 - o, 4 + o, 14 - o, 15 - o)], '+')
    }
    const y = [10, 8, 6, 4, 1][k]
    put(g, [[7, y], [8, y], [7, y + 1], [8, y + 1]])
    frames.push(rows(g))
  }
  return hold(frames)
}

// Angle brackets and a cursor typing a line.
function code(): Frame[] {
  const frames: Frame[] = []
  for (let k = 0; k <= 6; k++) {
    const g = blank()
    put(g, [[3, 5], [2, 6], [1, 7], [1, 8], [2, 9], [3, 10], [12, 5], [13, 6], [14, 7], [14, 8], [13, 9], [12, 10]], '+')
    for (let i = 0; i < k; i++) put(g, [[5 + i, 8]])
    if (k % 2 === 0 || k === 6) put(g, rect(5 + k, 6, 5 + k, 9))
    frames.push(rows(g))
  }
  return hold(frames)
}

// A door in its frame swinging open, light falling out of it.
function door(): Frame[] {
  return hold([8, 6, 4, 2].map(w => {
    const g = blank()
    put(g, [...rect(3, 1, 12, 1), ...rect(3, 1, 3, 14), ...rect(12, 1, 12, 14)], '+')
    put(g, rect(4, 2, 3 + w, 14))
    if (w < 8) put(g, rect(4 + w, 2, 11, 14), '.')
    if (w < 8) for (let i = 0; i < 8 - w; i++) put(g, [[4 + w + i, 15]], '+')
    if (w === 8) put(g, [[10, 8]], '.')
    return rows(g)
  }), 2)
}

// The Tigris, flowing.
function river(): Frame[] {
  const frames: Frame[] = []
  for (let t = 0; t < 8; t++) {
    const g = blank()
    for (let x = 0; x < N; x++) {
      const y = Math.round(7 + 2.5 * Math.sin(((x + t * 2) / 16) * Math.PI * 2))
      put(g, [[x, y], [x, y + 1]])
      put(g, [[x, y + 4]], '+')
    }
    frames.push(rows(g))
  }
  return frames
}

const GLIDER: [number, number][] = [[1, 0], [2, 1], [0, 2], [1, 2], [2, 2]]

export const icons = {
  // Event kinds, as Life patterns: the same ones that stand for them in the oak.
  glider: life(GLIDER, { gens: 32, at: [1, 1] }),
  blinker: life([[0, 0], [1, 0], [2, 0]], { gens: 2, at: [2, 3] }),
  spaceship: life([[1, 0], [4, 0], [0, 1], [0, 2], [4, 2], [0, 3], [1, 3], [2, 3], [3, 3]], { gens: 32, size: 16, at: [0, 6] }),
  rpentomino: life([[1, 0], [2, 0], [0, 1], [1, 1], [1, 2]], { gens: 40, size: 16, at: [7, 7] }),
  piheptomino: life([[0, 0], [1, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]], { gens: 24, size: 16, at: [7, 6] }),
  // Blog posts and topics.
  bone: boneScan(),
  network: network(),
  layers: layers(),
  features: features(),
  sprout: sprout(),
  unlock: unlock(),
  crack: crack(),
  climb: climb(),
  code: code(),
  door: door(),
  river: river()
} satisfies Record<string, Frame[]>

export const isIcon = (v: unknown): v is IconName => typeof v === 'string' && v in icons

// Topic tags that have their own icon; others fall back to the glider.
export const tagIcons: Record<string, IconName> = {
  happyhackingspace: 'glider',
  machinelearning: 'network',
  deeplearning: 'layers'
}
