import { rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'
import { ARCHIVE, photoCandidates, type WallState } from '@/lib/wall'

const TILE = 112
const COLS = 16

// Saves the approvals and rebuilds the photo sprite from approved photos only,
// so the public folder never holds a photo nobody approved. Development only.
export async function POST(req: Request) {
  if (process.env.NODE_ENV !== 'development') return new Response(null, { status: 404 })
  const body = (await req.json()) as { approved?: unknown }
  if (!Array.isArray(body.approved) || !body.approved.every(a => typeof a === 'string')) return new Response('approved must be a list of ids', { status: 400 })
  const approved = [...new Set(body.approved as string[])].sort()
  const photos = photoCandidates.filter(p => approved.includes(`photo:${p}`))

  const sprite = path.resolve(process.cwd(), 'public/photos/mosaic.webp')
  if (photos.length) {
    const tiles = await Promise.all(
      photos.map(p => sharp(path.resolve(process.cwd(), ARCHIVE, p)).rotate().resize(TILE, TILE, { fit: 'cover' }).toBuffer())
    )
    const rows = Math.ceil(photos.length / COLS)
    // sharp writes no EXIF unless asked, so the archive's GPS data stays behind.
    await sharp({ create: { width: COLS * TILE, height: rows * TILE, channels: 3, background: '#1b1a18' } })
      .composite(tiles.map((input, i) => ({ input, left: (i % COLS) * TILE, top: Math.floor(i / COLS) * TILE })))
      .webp({ quality: 68 })
      .toFile(sprite)
  } else await rm(sprite, { force: true })
  const state: WallState = { approved, photos, version: String(Date.now()) }
  await writeFile(path.resolve(process.cwd(), 'content/wall.json'), JSON.stringify(state, null, 2) + '\n')
  return Response.json({ photos: photos.length, approved: approved.length })
}
