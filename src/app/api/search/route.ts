import { getPosts } from '@/lib/content'
import { formatDate, getEvents, plainText } from '@/lib/events'
import { getOwnRepos } from '@/lib/github'
import { members } from '@/lib/team'

// Folds case and diacritics so "ingilizce" finds "İngilizce" and "sohbet" finds "SOHBET".
const fold = (s: string) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/ı/g, 'i')

type Hit = { kind: string; title: string; detail: string; href: string; score: number }

// One small index over everything the site holds, for the terminal's `grep`.
export async function GET(req: Request) {
  const params = new URL(req.url).searchParams
  const q = fold((params.get('q') ?? '').trim().slice(0, 80))
  const kind = params.get('kind')
  if (q.length < 2) return Response.json({ hits: [] })
  const words = q.split(/\s+/)
  const score = (title: string, body = '') => {
    const t = fold(title)
    const b = fold(body)
    if (!words.every(w => t.includes(w) || b.includes(w))) return 0
    return words.reduce((n, w) => n + (t.includes(w) ? 3 : 1), 0)
  }
  const [events, posts, repos] = await Promise.all([getEvents(), getPosts(), getOwnRepos()])
  const hits: Hit[] = [
    ...events.map(e => ({
      kind: 'event',
      title: e.title,
      detail: formatDate(e.start, { day: 'numeric', month: 'short', year: 'numeric' }),
      href: `/events/${e.slug}`,
      score: score(e.title, plainText(e.body))
    })),
    ...posts.map(p => ({ kind: 'post', title: p.title, detail: p.author, href: `/blog/${p.slug}`, score: score(p.title, `${p.summary} ${p.body}`) })),
    ...repos.map(r => ({ kind: 'project', title: r.name, detail: r.description ?? '', href: `/projects/${r.name}`, score: score(r.name, r.description ?? '') })),
    ...members.map(m => ({ kind: 'person', title: m.name, detail: m.role, href: '/team', score: score(m.name, m.role) }))
  ]
  return Response.json({ hits: hits.filter(h => h.score > 0 && (!kind || h.kind === kind)).sort((a, b) => b.score - a.score).slice(0, 12) })
}
