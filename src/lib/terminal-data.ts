import type { TerminalData } from '@/components/terminal/terminal'
import { getT } from '@/i18n/server'
import { formatDate } from './events'
import { getLabData } from './lab-data'
import { links } from './links'
import { placeName } from './places'
import { localProjects } from './projects'
import { localRules } from './rules'

export async function getTerminalData(): Promise<TerminalData> {
  const [{ upcoming, eventCount, merges }, { t, lang, city }] = await Promise.all([getLabData(), getT()])
  return {
    events: upcoming.slice(0, 6).map(e => ({
      title: e.title,
      when: formatDate(e.start, { weekday: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }, lang),
      place: placeName(e.location, city),
      href: `/events/${e.slug}`
    })),
    tools: localProjects(t).map(p => ({ name: p.name, meaning: p.meaning, summary: p.summary, repo: p.repo, install: p.install })),
    rules: localRules(t).map(r => ({ number: r.number, title: r.title, body: r.body })),
    join: links.join,
    github: links.github,
    eventCount,
    mergeCount: merges.total
  }
}
