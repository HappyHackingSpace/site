import path from 'node:path'
import sharp from 'sharp'
import { ARCHIVE, photoCandidates } from '@/lib/wall'

// Serves a candidate photo for review. Development only: in production the
// archive is not there and unapproved photos must not be reachable.
export async function GET(req: Request) {
  if (process.env.NODE_ENV !== 'development') return new Response(null, { status: 404 })
  const id = new URL(req.url).searchParams.get('id') ?? ''
  if (!photoCandidates.includes(id)) return new Response(null, { status: 404 })
  const jpg = await sharp(path.resolve(process.cwd(), ARCHIVE, id)).rotate().resize(640, 640, { fit: 'inside' }).jpeg({ quality: 78 }).toBuffer()
  return new Response(new Uint8Array(jpg), { headers: { 'content-type': 'image/jpeg', 'cache-control': 'no-store' } })
}
