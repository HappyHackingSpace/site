// Packs the photo wall: squares of many sizes around the logo, so the logo's
// lines show as the gaps between them. Run after the logo changes:
//   node scripts/wall-layout.mjs
// It writes src/lib/wall-layout.json, which the wall renders as is.
import sharp from 'sharp'
import { readFile, writeFile } from 'node:fs/promises'

const W = 2048
const H = 768
const BASE = 128 // the largest tile, in mask pixels; halves stay whole down to MIN
const MIN = BASE / 16
const LOGO_H = 704
const GROW = 4 // widen the lines a little so even the lettering stays readable

const svg = await readFile(new URL('../public/flag-lines.svg', import.meta.url))
const logoW = Math.round((LOGO_H * 255.12) / 210.64)
const logo = await sharp(svg, { density: 600 }).resize(logoW, LOGO_H).ensureAlpha().extractChannel('alpha').raw().toBuffer()
const raw = new Uint8Array(W * H)
const ox = Math.round((W - logoW) / 2)
const oy = Math.round((H - LOGO_H) / 2)
for (let y = 0; y < LOGO_H; y++) for (let x = 0; x < logoW; x++) if (logo[y * logoW + x] > 96) raw[(y + oy) * W + x + ox] = 1
const mask = new Uint8Array(W * H)
for (let y = 0; y < H; y++)
  for (let x = 0; x < W; x++) {
    if (!raw[y * W + x]) continue
    for (let dy = -GROW; dy <= GROW; dy++)
      for (let dx = -GROW; dx <= GROW; dx++) {
        const yy = y + dy, xx = x + dx
        if (yy >= 0 && yy < H && xx >= 0 && xx < W) mask[yy * W + xx] = 1
      }
  }
// A summed-area table answers "how much logo is in this square" in constant time.
const sum = new Uint32Array((W + 1) * (H + 1))
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) sum[(y + 1) * (W + 1) + x + 1] = mask[y * W + x] + sum[y * (W + 1) + x + 1] + sum[(y + 1) * (W + 1) + x] - sum[y * (W + 1) + x]
const ink = (x, y, s) => sum[(y + s) * (W + 1) + x + s] - sum[y * (W + 1) + x + s] - sum[(y + s) * (W + 1) + x] + sum[y * (W + 1) + x]

let seed = 7
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
const tiles = []
const place = (x, y, s) => {
  const n = ink(x, y, s)
  if (n === 0) {
    // Away from the logo, still mix sizes, the way a wall of avatars grows.
    if (s > MIN * 2 && rand() < (s === BASE ? 0.55 : 0.3)) return split(x, y, s)
    return tiles.push([x, y, s])
  }
  if (n === s * s) return
  if (s <= MIN) return n < (s * s) / 2 ? tiles.push([x, y, s]) : undefined
  split(x, y, s)
}
const split = (x, y, s) => {
  const h = s / 2
  place(x, y, h); place(x + h, y, h); place(x, y + h, h); place(x + h, y + h, h)
}
for (let y = 0; y < H; y += BASE) for (let x = 0; x < W; x += BASE) place(x, y, BASE)

// Whole mask pixels, so neighbouring tiles share exact edges; the wall scales them.
const out = { w: W, h: H, tiles }
await writeFile(new URL('../src/lib/wall-layout.json', import.meta.url), JSON.stringify(out))
console.log(tiles.length, 'tiles')
