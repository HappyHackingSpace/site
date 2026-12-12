// What a week leaves in the universe. The pattern is chosen by what happened,
// so the shape itself carries meaning: see PATTERNS.
export type Seed =
  | { kind: 'merge'; repo: string; who: string }
  | { kind: 'meetup' | 'workshop' | 'hackathon' | 'event'; title: string; slug: string }

export type Merge = Extract<Seed, { kind: 'merge' }>
export type Happening = Exclude<Seed, Merge>
export const isMerge = (s: Seed): s is Merge => s.kind === 'merge'
export const isHappening = (s: Seed): s is Happening => s.kind !== 'merge'

export type Week = { start: number; label: string; seeds: Seed[] }

export const SIZE = 48
// Generations the universe runs between two weekly layers, so gliders visibly travel.
export const GENS_PER_WEEK = 3

type Cells = [number, number][]

// Each kind of thing that happens drops the pattern whose behaviour matches it.
export const PATTERNS: Record<Seed['kind'], { name: string; meaning: string; cells: Cells }> = {
  merge: {
    name: 'Glider',
    meaning: 'a merged pull request. The hacker emblem: small, and it keeps moving.',
    cells: [[1, 0], [2, 1], [0, 2], [1, 2], [2, 2]]
  },
  meetup: {
    name: 'Blinker',
    meaning: 'a weekly meetup. Period two: it keeps coming back, always in the same place.',
    cells: [[0, 0], [1, 0], [2, 0]]
  },
  workshop: {
    name: 'Spaceship',
    meaning: 'a workshop. It carries something to the other side of the universe.',
    cells: [[1, 0], [4, 0], [0, 1], [0, 2], [4, 2], [0, 3], [1, 3], [2, 3], [3, 3]]
  },
  hackathon: {
    name: 'R-pentomino',
    meaning: 'a hackathon. Five cells that stay chaotic for 1,103 generations.',
    cells: [[1, 0], [2, 0], [0, 1], [1, 1], [1, 2]]
  },
  event: {
    name: 'Pi-heptomino',
    meaning: 'a talk, AMA or one-off event. It grows into something bigger than it started.',
    cells: [[0, 0], [1, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]]
  }
}

// FNV-1a, so the same repo or meetup always lands in the same spot.
export function hash(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
  return h >>> 0
}

const keyOf = (s: Seed) => (s.kind === 'merge' ? s.repo : s.kind === 'meetup' ? s.title : s.slug)

// `mark` remembers which seed (1-based) made each cell, so the page can find a person's gliders.
export function stamp(grid: Uint8Array, seed: Seed, salt = 0, mark?: Uint16Array, id = 1) {
  const h = hash(keyOf(seed))
  const x0 = h % SIZE
  const y0 = (h >>> 8) % SIZE
  // Merges into one repo fan out a little so a busy week is not one blob.
  const jitter = seed.kind === 'merge' ? salt * 7 : 0
  const flip = (h >>> 16) & 3
  for (const [cx, cy] of PATTERNS[seed.kind].cells) {
    const px = flip & 1 ? -cx : cx
    const py = flip & 2 ? -cy : cy
    const x = (((x0 + px + jitter) % SIZE) + SIZE) % SIZE
    const y = (((y0 + py + jitter) % SIZE) + SIZE) % SIZE
    grid[y * SIZE + x] = 1
    if (mark) mark[y * SIZE + x] = id
  }
}

// One generation of B3/S23 on a torus.
export function step(grid: Uint8Array): Uint8Array {
  const next = new Uint8Array(SIZE * SIZE)
  for (let y = 0; y < SIZE; y++) {
    const up = ((y + SIZE - 1) % SIZE) * SIZE
    const mid = y * SIZE
    const down = ((y + 1) % SIZE) * SIZE
    for (let x = 0; x < SIZE; x++) {
      const l = (x + SIZE - 1) % SIZE
      const r = (x + 1) % SIZE
      const n =
        grid[up + l] + grid[up + x] + grid[up + r] + grid[mid + l] + grid[mid + r] + grid[down + l] + grid[down + x] + grid[down + r]
      next[mid + x] = n === 3 || (n === 2 && grid[mid + x]) ? 1 : 0
    }
  }
  return next
}

export type Layer = { cells: Uint8Array; seeded: Uint16Array }

/** Runs the whole history: each week drops its seeds, is recorded as a layer, then the universe moves on. */
export function simulate(weeks: Week[]): { layers: Layer[]; grid: Uint8Array } {
  let grid: Uint8Array = new Uint8Array(SIZE * SIZE)
  const layers: Layer[] = []
  for (const w of weeks) {
    const seeded = new Uint16Array(SIZE * SIZE)
    const perRepo = new Map<string, number>()
    w.seeds.forEach((s, id) => {
      const k = keyOf(s)
      const n = perRepo.get(k) ?? 0
      perRepo.set(k, n + 1)
      stamp(grid, s, n, seeded, id + 1)
    })
    layers.push({ cells: grid.slice(), seeded })
    for (let g = 0; g < GENS_PER_WEEK; g++) grid = step(grid)
  }
  return { layers, grid }
}
