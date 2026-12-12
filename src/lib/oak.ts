// The oak is HHS's history grown as a tree. Every part means something:
//   trunk  time itself, thickening every week like rings
//   limb   a year, and off it a branch for every project that started that year
//   leaf   one merged pull request: a glider-shaped clump at the branch tip as it was then
//   root   a meetup series, a little longer after every meetup
//   acorn  a workshop, hackathon or talk: knowledge that falls and grows elsewhere
import { hash, isHappening, isMerge, type Week } from './spacetime-sim'

export type Part = 'trunk' | 'limb' | 'leaf' | 'root' | 'acorn'
export type Ref =
  | { kind: 'time' }
  | { kind: 'year'; year: number; projects: number }
  | { kind: 'repo'; repo: string; merges: number; people: number; since: number }
  | { kind: 'merge'; repo: string; who: string }
  | { kind: 'series'; title: string; count: number; since: number }
  | { kind: 'event'; title: string; slug: string; what: 'workshop' | 'hackathon' | 'event' }

export type Voxel = { x: number; y: number; z: number; part: Part; week: number; ref: number }
export type Oak = {
  voxels: Voxel[]
  refs: Ref[]
  height: number
  reach: number
  /** Where a new leaf for this repo would grow, for work that lands while the page is open. */
  sprout: (repo: string, who: string) => { cells: number[][]; ref: number; fresh?: Ref }
}

const TRUNK = 12
// Where the trunk splits into the year limbs, like an oak's short bole.
const SPLIT = 10
const GLIDER = [[1, 0], [2, 1], [0, 2], [1, 2], [2, 2]]
const GOLDEN = Math.PI * (3 - Math.sqrt(5))
const unit = (h: number) => (h % 10007) / 10007
// A direction on the sphere from a hash, for scattering leaves around a tip.
const scatter = (h: number) => {
  const u = unit(h) * 2 - 1
  const a = unit(h >>> 7) * Math.PI * 2
  const r = Math.sqrt(1 - u * u)
  return [r * Math.cos(a), u, r * Math.sin(a)]
}

// A branch reaches the crown's surface once its project has about this many merges.
const FULL = 60
const reachOf = (merges: number) => (merges ? 0.3 + 0.7 * Math.min(1, Math.log2(1 + merges) / Math.log2(1 + FULL)) : 0)
const rootLength = (n: number) => (n ? 6 + 2.6 * Math.sqrt(n) : 0)

export function growOak(weeks: Week[]): Oak {
  const n = Math.max(1, weeks.length)
  const born = new Map<string, Voxel>()
  const refs: Ref[] = [{ kind: 'time' }]
  const put = (x: number, y: number, z: number, part: Part, week: number, ref: number) => {
    const k = `${Math.round(x)},${Math.round(y)},${Math.round(z)}`
    const v = born.get(k)
    // Leaves never replace wood, and earlier growth wins.
    if (v && (v.week <= week || part === 'leaf')) return false
    born.set(k, { x: Math.round(x), y: Math.round(y), z: Math.round(z), part, week, ref })
    return true
  }

  // Trunk: taller and thicker every week, flaring at the ground like an old oak.
  const age = (w: number) => w / (n - 1 || 1)
  const trunkTop = (w: number) => 4 + (TRUNK - 4) * age(w) ** 0.6
  const trunkR = (w: number, y: number) => (1.2 + 2.4 * age(w) ** 0.8) * (1 - (0.3 * y) / TRUNK) + 1.8 * Math.exp(-y / 1.6) * age(w)
  for (let w = 0; w < n; w++) {
    const top = trunkTop(w)
    for (let y = 0; y <= top; y++) {
      const r = trunkR(w, y)
      for (let x = -Math.ceil(r); x <= r; x++)
        for (let z = -Math.ceil(r); z <= r; z++) if (x * x + z * z <= r * r) put(x, y, z, 'trunk', w, 0)
    }
  }

  // Limbs: one scaffold limb per year, and a branch off it for every repository
  // that got its first merge that year. Leaves are glider-shaped clumps.
  type Merge = { week: number; who: string }
  type Limb = { repo: string; ref: number; a: number[]; d: number[]; L: number; lift: number; merges: Merge[]; len: (k: number) => number }
  const byRepo = new Map<string, Merge[]>()
  weeks.forEach((wk, w) =>
    wk.seeds.filter(isMerge).forEach(s => {
      const list = byRepo.get(s.repo) ?? []
      list.push({ week: w, who: s.who })
      byRepo.set(s.repo, list)
    })
  )
  const repos = [...byRepo.entries()].sort((a, b) => a[1][0].week - b[1][0].week)
  const yearOf = (w: number) => new Date(weeks[w].start).getUTCFullYear()
  const years = [...new Set(repos.map(([, m]) => yearOf(m[0].week)))]
  const limbs = new Map<string, Limb>()
  const at = (l: Limb, s: number) => [l.a[0] + l.d[0] * s, l.a[1] + l.d[1] * s + l.lift * s * s, l.a[2] + l.d[2] * s]
  const dir = (phi: number, theta: number) => [Math.cos(theta) * Math.cos(phi), Math.sin(theta), Math.cos(theta) * Math.sin(phi)]
  const wood = (l: Limb, from: number, r0: number, r1: number, bornAt: (s: number) => number, part: Part) => {
    for (let s = from; s <= l.L; s += 0.5) {
      const p = at(l, s)
      const r = Math.max(0.5, r0 + ((r1 - r0) * s) / l.L)
      const w = bornAt(s)
      for (let x = -Math.ceil(r); x <= r; x++)
        for (let y = -Math.ceil(r); y <= r; y++)
          for (let z = -Math.ceil(r); z <= r; z++) if (x * x + y * y + z * z <= r * r) put(p[0] + x, p[1] + y, p[2] + z, part, w, l.ref)
    }
  }
  // Every branch grows toward its own spot on a dome, so the crown fills out like
  // an oak's. Each year owns a wedge of the dome sized by how many projects it started.
  const crownR = 9 + 2.2 * Math.sqrt(repos.length)
  const crownH = 0.6 * crownR
  const crownC = [0, SPLIT + 5, 0]
  const share = (y: number) => Math.max(repos.filter(([, m]) => yearOf(m[0].week) === y).length, repos.length * 0.15, 1)
  const total = years.reduce((t, y) => t + share(y), 0)
  const wedge = new Map<number, [number, number]>()
  years.reduce((a0, y) => {
    const a1 = a0 + (share(y) / total) * Math.PI * 2
    wedge.set(y, [a0, a1])
    return a1
  }, 0.6)
  const scaffolds = new Map<number, { limb: Limb; count: number; used: number; a0: number; a1: number }>()
  const scaffold = (year: number) => {
    const mine = repos.filter(([, m]) => yearOf(m[0].week) === year)
    const [a0, a1] = wedge.get(year) ?? [0, Math.PI * 2]
    const phi = (a0 + a1) / 2
    const ref = refs.push({ kind: 'year', year, projects: mine.length }) - 1
    const L = Math.min(15, 0.5 * crownR)
    const limb: Limb = { repo: '', ref, a: [0, SPLIT, 0], d: dir(phi, 0.5), L, lift: 0.006, merges: [], len: () => L }
    // The limb reaches each project's branch the week that project started.
    const starts = mine.length ? mine.map(([, m]) => m[0].week) : [n - 1]
    wood(limb, 0, 2.1, 1.1, s => starts[Math.min(starts.length - 1, Math.floor((s / limb.L) * starts.length))], 'limb')
    const sc = { limb, count: Math.max(1, mine.length), used: 0, a0, a1 }
    scaffolds.set(year, sc)
    return sc
  }
  years.forEach(scaffold)
  const makeLimb = (repo: string, merges: Merge[], year: number) => {
    const sc = scaffolds.get(year) ?? scaffold(year)
    const k = sc.used++
    const h = hash(repo)
    const s0 = sc.limb.L * (0.35 + (0.65 * k) / Math.max(1, sc.count))
    const a = at(sc.limb, s0)
    const az = sc.a0 + ((k + 0.2 + 0.6 * unit(h)) / sc.count) * (sc.a1 - sc.a0)
    const tilt = 0.2 + 1.1 * unit(h >>> 5)
    const target = [crownC[0] + crownR * Math.sin(tilt) * Math.cos(az), crownC[1] + crownH * Math.cos(tilt), crownC[2] + crownR * Math.sin(tilt) * Math.sin(az)]
    const span = target.map((t, i) => t - a[i])
    const far = Math.hypot(...span)
    const ref = refs.push({ kind: 'repo', repo, merges: merges.length, people: new Set(merges.map(m => m.who.toLowerCase())).size, since: merges[0]?.week ?? 0 }) - 1
    const limb: Limb = {
      repo,
      ref,
      a,
      d: span.map(v => v / far),
      L: far * reachOf(merges.length),
      lift: 0.004,
      merges,
      len: m => far * reachOf(m)
    }
    limbs.set(repo.toLowerCase(), limb)
    return limb
  }
  repos.forEach(([repo, merges]) => {
    const limb = makeLimb(repo, merges, yearOf(merges[0].week))
    // How long the branch was each week, so every piece of wood knows when it grew.
    const lengthAt: number[] = []
    let k = 0
    for (let w = 0; w < n; w++) {
      while (k < merges.length && merges[k].week <= w) k++
      lengthAt[w] = limb.len(k)
    }
    const thick = 0.55 + 0.45 * Math.min(1, merges.length / 25)
    wood(limb, 0, 1.15 * thick, 0.5, s => {
      let w = merges[0].week
      while (w < n - 1 && lengthAt[w] < s) w++
      return w
    }, 'limb')
    merges.forEach((m, j) => leaf(limb, limb.len(j + 1) * (0.45 + 0.55 * unit(hash(`${repo}#${j}`))), j, m.who, m.week))
  })

  function leaf(limb: Limb, s: number, j: number, who: string, week: number) {
    const ref = refs.push({ kind: 'merge', repo: limb.repo, who }) - 1
    const p = at(limb, s)
    const h = hash(`${limb.repo}:${j}`)
    const off = scatter(h)
    const r = 1.2 + 2.6 * unit(h >>> 3)
    const c = [p[0] + off[0] * r, p[1] + Math.abs(off[1]) * r * 0.7 + 0.5, p[2] + off[2] * r]
    // The clump is a glider, laid in one of three planes and turned by the hash.
    const plane = (h >>> 11) % 3
    const fx = h & 1 ? -1 : 1
    const fy = h & 2 ? -1 : 1
    const cells: number[][] = []
    for (const [gx, gy] of GLIDER) {
      const u = (gx - 1) * fx
      const v = (gy - 1) * fy
      const q = plane === 0 ? [u, v, 0] : plane === 1 ? [u, 0, v] : [0, u, v]
      const cell = [c[0] + q[0], c[1] + q[1], c[2] + q[2]].map(Math.round)
      if (put(cell[0], cell[1], cell[2], 'leaf', week, ref)) cells.push(cell)
    }
    return { cells, ref }
  }

  // Roots: one per meetup series, growing a little after every meetup.
  const series = new Map<string, number[]>()
  weeks.forEach((wk, w) => wk.seeds.filter(isHappening).forEach(s => s.kind === 'meetup' && series.set(s.title, [...(series.get(s.title) ?? []), w])))
  ;[...series.entries()]
    .sort((a, b) => b[1].length - a[1].length)
    .forEach(([title, when], k) => {
      const ref = refs.push({ kind: 'series', title, count: when.length, since: when[0] }) - 1
      const phi = k * GOLDEN + 0.9
      const L = rootLength(when.length)
      for (let s = 2; s <= L; s += 0.5) {
        let i = 0
        while (i < when.length - 1 && rootLength(i + 1) < s) i++
        const a = phi + 0.25 * Math.sin(s * 0.35 + k)
        const r = Math.max(0.4, 1.3 - s / L)
        const x = Math.cos(a) * s
        const z = Math.sin(a) * s
        for (let dx = -Math.ceil(r); dx <= r; dx++)
          for (let dz = -Math.ceil(r); dz <= r; dz++) if (dx * dx + dz * dz <= r * r) put(x + dx, 0, z + dz, 'root', when[i], ref)
      }
    })

  // Acorns on the ground under the crown.
  weeks.forEach((wk, w) =>
    wk.seeds.filter(isHappening).forEach(s => {
      if (s.kind === 'meetup') return
      const ref = refs.push({ kind: 'event', title: s.title, slug: s.slug, what: s.kind }) - 1
      const h = hash(s.slug)
      const a = unit(h) * Math.PI * 2
      const r = 7 + 20 * Math.sqrt(unit(h >>> 9))
      const x = Math.cos(a) * r
      const z = Math.sin(a) * r
      put(x, 0, z, 'acorn', w, ref)
      // A hackathon leaves a bigger acorn.
      if (s.kind === 'hackathon') for (const [dx, y, dz] of [[1, 0, 0], [0, 0, 1], [1, 0, 1], [0, 1, 0]]) put(x + dx, y, z + dz, 'acorn', w, ref)
    })
  )

  const voxels = [...born.values()].sort((a, b) => a.week - b.week)
  let top = 0
  let reach = 0
  for (const v of voxels) {
    top = Math.max(top, v.y)
    reach = Math.max(reach, Math.hypot(v.x, v.z))
  }
  const live = new Map<string, number>()
  return {
    voxels,
    refs,
    height: top,
    reach,
    sprout: (repo, who) => {
      const k = repo.toLowerCase()
      let limb = limbs.get(k)
      let fresh: Ref | undefined
      if (!limb) {
        limb = makeLimb(repo, [{ week: n - 1, who }], yearOf(n - 1))
        fresh = refs[limb.ref]
      }
      const j = limb.merges.length + (live.get(k) ?? 0)
      live.set(k, (live.get(k) ?? 0) + 1)
      return { ...leaf(limb, limb.L * 0.95, j, who, n - 1), fresh }
    }
  }
}
