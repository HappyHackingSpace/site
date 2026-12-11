// Packs the photo wall around the HHS face, the way a collage is built round a
// shape: tiles shrink as they near the face's lines, which stay as bands of
// bare wall. Run after the face or its size changes:
//   node scripts/wall-layout.mjs
import sharp from 'sharp'
import { readFile, writeFile } from 'node:fs/promises'

const W = 1920
const H = 768
const BASE = 192 // the largest tile; halving keeps whole pixels down to MIN
const MIN = 24
const LOGO_H = 720
const R = 14 // half the extra width of the bands, so the face reads from across the room

const svg = await readFile(new URL('../public/flag-face.svg', import.meta.url))
const lw = Math.round((LOGO_H * 255.12) / 210.64)
const raw = await sharp(svg, { density: 600 }).resize(lw, LOGO_H).ensureAlpha().extractChannel('alpha').raw().toBuffer()
const lx = Math.round((W - lw) / 2), ly = Math.round((H - LOGO_H) / 2)

// Distance from every pixel to the nearest line (two-pass chamfer), then thicken by R.
const INF = 1e9
const dist = new Float32Array(W * H).fill(INF)
for (let y = 0; y < LOGO_H; y++) for (let x = 0; x < lw; x++) if (raw[y * lw + x] > 96) dist[(y + ly) * W + x + lx] = 0
const D = Math.SQRT2
for (let y = 0; y < H; y++)
  for (let x = 0; x < W; x++) {
    let d = dist[y * W + x]
    if (x > 0) d = Math.min(d, dist[y * W + x - 1] + 1)
    if (y > 0) d = Math.min(d, dist[(y - 1) * W + x] + 1)
    if (x > 0 && y > 0) d = Math.min(d, dist[(y - 1) * W + x - 1] + D)
    if (x < W - 1 && y > 0) d = Math.min(d, dist[(y - 1) * W + x + 1] + D)
    dist[y * W + x] = d
  }
for (let y = H - 1; y >= 0; y--)
  for (let x = W - 1; x >= 0; x--) {
    let d = dist[y * W + x]
    if (x < W - 1) d = Math.min(d, dist[y * W + x + 1] + 1)
    if (y < H - 1) d = Math.min(d, dist[(y + 1) * W + x] + 1)
    if (x < W - 1 && y < H - 1) d = Math.min(d, dist[(y + 1) * W + x + 1] + D)
    if (x > 0 && y < H - 1) d = Math.min(d, dist[(y + 1) * W + x - 1] + D)
    dist[y * W + x] = d
  }
// The nearest any part of a square comes to a band.
const gap = (x, y, s) => {
  let m = INF
  for (let yy = y; yy < y + s; yy += Math.max(1, s >> 3)) for (let xx = x; xx < x + s; xx += Math.max(1, s >> 3)) m = Math.min(m, dist[yy * W + xx])
  for (let i = 0; i < s; i++) m = Math.min(m, dist[(y + s - 1) * W + x + i], dist[(y + i) * W + x + s - 1])
  return m - R
}

let seed = 5
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647

const tiles = []
const place = (x, y, s) => {
  const g = gap(x, y, s)
  // A tile may be about as big as its distance from the face, so sizes fall off
  // towards it; away from the face some split anyway, so sizes mix everywhere.
  const chance = s >= BASE ? 0.45 : s >= BASE / 2 ? 0.3 : 0
  if (s > MIN && (g < s * 0.15 || rand() < chance)) {
    const h = s / 2
    return [[x, y], [x + h, y], [x, y + h], [x + h, y + h]].forEach(([a, b]) => place(a, b, h))
  }
  if (g < 0) return
  tiles.push([x, y, s])
}

// A few double-size tiles first, at odd offsets, so the big tiles do not all
// sit on one grid.
const cols = W / BASE, rows = H / BASE
const taken = new Set()
for (let tries = 0; tries < 400 && taken.size < 16; tries++) {
  const cx = Math.floor(rand() * (cols - 1)), cy = Math.floor(rand() * (rows - 1))
  const cells = [[cx, cy], [cx + 1, cy], [cx, cy + 1], [cx + 1, cy + 1]].map(([a, b]) => `${a},${b}`)
  if (cells.some(c => taken.has(c)) || gap(cx * BASE, cy * BASE, BASE * 2) < BASE * 0.3) continue
  cells.forEach(c => taken.add(c))
  tiles.push([cx * BASE, cy * BASE, BASE * 2])
}
for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) if (!taken.has(`${x},${y}`)) place(x * BASE, y * BASE, BASE)

await writeFile(new URL('../src/lib/wall-layout.json', import.meta.url), JSON.stringify({ w: W, h: H, tiles }))
const sizes = {}
for (const [, , s] of tiles) sizes[s] = (sizes[s] ?? 0) + 1
console.log(tiles.length, 'tiles', sizes)
