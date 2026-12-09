import { cacheLife } from 'next/cache'

export type Door = {
  state: 'open' | 'closed' | 'unknown'
  // When the state last changed, if the source says.
  since: number | null
  // A report older than a week is shown as history, not as the current state.
  stale: boolean
  source: 'lock' | 'door-status' | 'none'
}

const STALE_MS = 7 * 24 * 3600_000
const FILE = 'scripts/.door_status_cache/last_status.json'
const REPO = 'HappyHackingSpace/.github'

// The door is a Seam smart lock: unlocked means someone is in the space.
// With the lock's credentials we ask it directly; otherwise we read the file
// the hourly door-status job commits, and date it by its last commit.
export async function getDoor(): Promise<Door> {
  'use cache'
  cacheLife({ stale: 30, revalidate: 60, expire: 600 })
  const key = process.env.SEAM_API_KEY
  const device = process.env.LOCK_DEVICE_ID
  if (key && device) {
    const res = await fetch('https://connect.getseam.com/devices/get', {
      method: 'POST',
      headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
      body: JSON.stringify({ device_id: device })
    }).catch(() => null)
    const p = res?.ok ? ((await res.json()) as { device?: { properties?: { locked?: boolean; online?: boolean } } }).device?.properties : null
    if (p && p.online !== false && typeof p.locked === 'boolean') return { state: p.locked ? 'closed' : 'open', since: null, stale: false, source: 'lock' }
  }

  const headers: HeadersInit = process.env.GITHUB_TOKEN ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}
  const [file, commits] = await Promise.all([
    fetch(`https://raw.githubusercontent.com/${REPO}/refs/heads/main/${FILE}`).then(r => (r.ok ? r.json() : null)).catch(() => null),
    fetch(`https://api.github.com/repos/${REPO}/commits?path=${encodeURIComponent(FILE)}&per_page=1`, { headers })
      .then(r => (r.ok ? r.json() : null))
      .catch(() => null)
  ])
  if (typeof file?.locked !== 'boolean') return { state: 'unknown', since: null, stale: false, source: 'none' }
  const since = commits?.[0]?.commit?.committer?.date ? Date.parse(commits[0].commit.committer.date) : null
  return {
    state: file.locked ? 'closed' : 'open',
    since,
    stale: since === null || Date.now() - since > STALE_MS,
    source: 'door-status'
  }
}
