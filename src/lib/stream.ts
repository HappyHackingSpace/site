import { cacheLife } from 'next/cache'

export const KICK_CHANNEL = 'happyhackingspace'

export type Stream = { live: boolean; title: string | null; viewers: number; startedAt: number | null }

/** Whether the community is streaming on Kick right now. Only the public fields leave this function. */
export async function getStream(): Promise<Stream> {
  'use cache'
  cacheLife({ stale: 30, revalidate: 30, expire: 120 })
  const res = await fetch(`https://kick.com/api/v2/channels/${KICK_CHANNEL}`, { headers: { accept: 'application/json' } }).catch(() => null)
  const data = res?.ok ? ((await res.json().catch(() => null)) as { livestream?: Record<string, unknown> | null } | null) : null
  const s = data?.livestream
  if (!s) return { live: false, title: null, viewers: 0, startedAt: null }
  const started = typeof s.start_time === 'string' ? Date.parse(`${s.start_time.replace(' ', 'T')}Z`) : NaN
  return {
    live: true,
    title: typeof s.session_title === 'string' ? s.session_title : null,
    viewers: typeof s.viewer_count === 'number' ? s.viewer_count : 0,
    startedAt: Number.isFinite(started) ? started : null
  }
}
