import { flag } from '@/lib/flags'

// The BBS asks for its note only when someone pages the sysop, so it is never in the page.
export function GET() {
  return new Response(flag(5), { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } })
}
