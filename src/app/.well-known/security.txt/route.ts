import { currentTime } from '@/lib/events'
import { org } from '@/lib/organization'

// RFC 9116. Expires is always a year out, so the file can never lapse.
export async function GET() {
  const expires = new Date((await currentTime()) + 365 * 24 * 3600_000).toISOString()
  const body = [
    `Contact: mailto:${org.email}`,
    `Expires: ${expires}`,
    'Preferred-Languages: en, tr, ku',
    'Policy: https://happyhacking.space/security',
    'Canonical: https://happyhacking.space/.well-known/security.txt'
  ].join('\n')
  return new Response(`${body}\n`, { headers: { 'content-type': 'text/plain; charset=utf-8' } })
}
