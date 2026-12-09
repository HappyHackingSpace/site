import type { TerminalData } from '@/components/terminal/terminal'
import { formatDate } from './events'
import { getLabData } from './lab-data'
import { links } from './links'
import { projects } from './projects'
import { rules } from './rules'

export async function getTerminalData(): Promise<TerminalData> {
  const { upcoming, eventCount, merges } = await getLabData()
  return {
    events: upcoming.slice(0, 6).map(e => ({
      title: e.title,
      when: formatDate(e.start, { weekday: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
      place: e.location,
      href: `/events/${e.slug}`
    })),
    tools: projects.map(p => ({ name: p.name, meaning: p.meaning, summary: p.summary, repo: p.repo, install: p.install })),
    rules: rules.map(r => ({ number: r.number, title: r.title, body: r.body })),
    join: links.join,
    github: links.github,
    eventCount,
    mergeCount: merges.total
  }
}
