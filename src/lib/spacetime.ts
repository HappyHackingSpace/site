import { eventKinds, getPast, getUpcoming, currentTime, formatDate } from './events'
import { mergedSince } from './github'

import type { Seed, Week } from './spacetime-sim'

const WEEK = 7 * 24 * 3600_000
// Monday 00:00 in Diyarbakır (UTC+3).
const weekStart = (t: number) => {
  const local = t + 3 * 3600_000
  const day = (new Date(local).getUTCDay() + 6) % 7
  return Math.floor(local / 86_400_000) * 86_400_000 - day * 86_400_000 - 3 * 3600_000
}

export async function getSpacetime(): Promise<Week[]> {
  const [past, upcoming, now] = await Promise.all([getPast(), getUpcoming(), currentTime()])
  const happened = [...past, ...upcoming.filter(e => e.start.getTime() <= now)].filter(e => !e.isCanceled)
  const first = weekStart(Math.min(...happened.map(e => e.start.getTime())))
  const merges = await mergedSince(new Date(first).toISOString().slice(0, 10))

  const weeks: Week[] = []
  for (let t = first; t <= now; t += WEEK)
    weeks.push({ start: t, label: formatDate(new Date(t), { day: 'numeric', month: 'short', year: 'numeric' }), seeds: [] })
  const at = (t: number) => weeks[Math.min(weeks.length - 1, Math.max(0, Math.floor((t - first) / WEEK)))]

  for (const e of happened) {
    const kind = eventKinds.hackathons.test(e.title)
      ? 'hackathon'
      : eventKinds.workshops.test(e.title)
        ? 'workshop'
        : e.recurringId || e.cadence
          ? 'meetup'
          : 'event'
    at(e.start.getTime()).seeds.push({ kind, title: e.title, slug: e.slug })
  }
  for (const m of merges) at(Date.parse(m.at)).seeds.push({ kind: 'merge', repo: m.repo, who: m.author })
  return weeks
}
