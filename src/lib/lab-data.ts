import { currentTime, getPast, getUpcoming, formatDate, plainText } from './events'
import { getRecentMerges, getOwnRepos } from './github'
import { projects } from './projects'
import { members } from './team'
import { rules } from './rules'
import { links } from './links'

export type SearchItem = {
  kind: 'Event' | 'Project' | 'Person' | 'Rule' | 'Page'
  title: string
  detail: string
  href: string
  keywords: string
  // Higher wins on ties, so upcoming events beat the archive.
  weight: number
}

const when = (d: Date) =>
  formatDate(d, { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })

export async function getLabData() {
  const [upcoming, past, merges, repos, now] = await Promise.all([
    getUpcoming(),
    getPast(),
    getRecentMerges(8),
    getOwnRepos(),
    currentTime()
  ])
  const stars = new Map(repos.map(r => [r.name.toLowerCase(), r.stars]))
  const firstYear = past.at(-1)?.start.getFullYear() ?? 2022

  const index: SearchItem[] = [
    ...upcoming.map(e => ({
      kind: 'Event' as const,
      title: e.title,
      detail: `${when(e.start)}, ${e.location}`,
      href: `/events/${e.slug}`,
      keywords: `next upcoming meetup when this week ${e.cadence ?? ''} ${e.location} ${plainText(e.body).slice(0, 300)}`,
      weight: 6
    })),
    ...past.slice(0, 120).map(e => ({
      kind: 'Event' as const,
      title: e.title,
      detail: `${formatDate(e.start, { day: 'numeric', month: 'short', year: 'numeric' })}, ${e.location}`,
      href: `/events/${e.slug}`,
      keywords: `past workshop talk ${e.location} ${plainText(e.body).slice(0, 300)}`,
      weight: 1
    })),
    ...projects.map(p => ({
      kind: 'Project' as const,
      title: p.name,
      detail: p.summary,
      href: p.repo,
      keywords: `tool project open source github ${p.meaning ?? ''} ${p.repo.split('/').pop()}`,
      weight: 2
    })),
    ...members.map(m => ({
      kind: 'Person' as const,
      title: m.name,
      detail: m.role,
      href: '/team',
      keywords: `team who runs lead people ${m.department}`,
      weight: 1
    })),
    ...rules.map(r => ({
      kind: 'Rule' as const,
      title: `Rule #${r.number}: ${r.title}`,
      detail: r.body,
      href: '/rules',
      keywords: 'rules conduct culture how',
      weight: 2
    })),
    {
      kind: 'Page',
      title: 'Join the community',
      detail: 'Get the invite to the WhatsApp community and the next meetup.',
      href: links.join,
      keywords: 'join how do i join member sign up community whatsapp discord start',
      weight: 3
    },
    {
      kind: 'Page',
      title: 'Agent skills',
      detail: 'Teach Claude Code, Codex or Gemini CLI to use our tools.',
      href: 'https://github.com/HappyHackingSpace/skills',
      keywords: 'ai agent claude codex gemini skills mcp plugin',
      weight: 2
    },
    {
      kind: 'Page',
      title: 'Legal identity',
      detail: 'Mezopotamya Teknoloji, Bilim ve Kültür Derneği, Kütük No: 21-020-179',
      href: '/about#legal',
      keywords: 'legal nonprofit dernek address donate registry contact email',
      weight: 1
    }
  ]

  return {
    now,
    upcoming,
    eventCount: upcoming.length + past.length,
    firstYear,
    merges,
    topRepos: [...repos].sort((a, b) => b.stars - a.stars).slice(0, 5),
    stars,
    index
  }
}
