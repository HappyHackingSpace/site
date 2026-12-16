import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const ogSize = { width: 1200, height: 630 }

const FONTS = join(process.cwd(), 'node_modules/geist/dist/fonts')
const COLS = 40
const ROWS = 21

// A field of gliders seeded from the title, so every page gets its own
// pattern and the same page always gets the same one.
function field(seed: string) {
  let h = 2166136261
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  const rand = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 2 ** 32
  const on = new Set<number>()
  const glider = [[1, 0], [2, 1], [0, 2], [1, 2], [2, 2]]
  for (let i = 0; i < 9; i++) {
    const x = 27 + Math.floor(rand() * (COLS - 30))
    const y = Math.floor(rand() * (ROWS - 3))
    for (const [dx, dy] of glider) on.add((y + dy) * COLS + x + dx)
  }
  return on
}

const clip = (s: string, n: number) => (s.length <= n ? s : `${s.slice(0, s.lastIndexOf(' ', n))}…`)

export async function og({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  const [sans, mono, flag] = await Promise.all([
    readFile(join(FONTS, 'geist-sans/Geist-SemiBold.ttf')),
    readFile(join(FONTS, 'geist-mono/GeistMono-Regular.ttf')),
    readFile(join(process.cwd(), 'public/flag.svg'), 'utf8')
  ])
  const on = field(title)
  const cell = ogSize.width / COLS
  return new ImageResponse(
    (
      <div style={{ display: 'flex', width: '100%', height: '100%', background: '#0a0a0b', color: '#efe9dc', position: 'relative', fontFamily: 'Geist' }}>
        {Array.from(on, i => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: (i % COLS) * cell,
              top: Math.floor(i / COLS) * cell,
              width: cell - 3,
              height: cell - 3,
              background: '#ffd82b',
              opacity: 0.18 + ((i * 7) % 10) / 30
            }}
          />
        ))}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`data:image/svg+xml;utf8,${encodeURIComponent(flag)}`} width={84} height={70} alt="" />
            <span style={{ fontFamily: 'GeistMono', fontSize: 26, color: '#ffd82b' }}>{kicker}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 780 }}>
            <span style={{ fontSize: title.length > 40 ? 64 : 84, lineHeight: 1, letterSpacing: -3 }}>{title}</span>
            {sub && <span style={{ marginTop: 24, fontSize: 30, color: '#a9a59d', lineHeight: 1.3 }}>{clip(sub, 110)}</span>}
          </div>
          <span style={{ fontFamily: 'GeistMono', fontSize: 22, color: '#7d7a74' }}>happyhacking.space</span>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: 'Geist', data: sans, weight: 600 },
        { name: 'GeistMono', data: mono, weight: 400 }
      ],
      // Drawing a card is the costliest thing the site does, and crawlers fetch one per page per language. Let the CDN keep it.
      headers: { 'cache-control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800' }
    }
  )
}
