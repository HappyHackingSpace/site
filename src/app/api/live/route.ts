import { getDoor } from '@/lib/door'
import { getUpcoming } from '@/lib/events'
import { getActivity, getOwnRepos } from '@/lib/github'

export type LiveSnapshot = {
  door: Awaited<ReturnType<typeof getDoor>>
  activity: Awaited<ReturnType<typeof getActivity>>
  stars: number
  events: { slug: string; title: string; location: string; start: number; end: number }[]
}

// Polled by the page every 30 seconds. Each source has its own short cache,
// so visitors never hit GitHub or the lock directly.
export async function GET() {
  const [door, activity, repos, upcoming] = await Promise.all([getDoor(), getActivity(20), getOwnRepos(), getUpcoming()])
  const body: LiveSnapshot = {
    door,
    activity,
    stars: repos.reduce((a, r) => a + r.stars, 0),
    events: upcoming.slice(0, 3).map(e => ({ slug: e.slug, title: e.title, location: e.location, start: e.start.getTime(), end: e.end.getTime() }))
  }
  return Response.json(body, { headers: { 'cache-control': 'no-store' } })
}
