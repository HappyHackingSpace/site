import type { MetadataRoute } from 'next'
import { getPosts } from '@/lib/content'
import { getEvents } from '@/lib/events'
import { getOwnRepos } from '@/lib/github'
import { rules } from '@/lib/rules'
import { sitemap as groups } from '@/lib/sitemap'
import { locales, localize } from '@/i18n/locales'

const site = 'https://happyhacking.space'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [events, posts, repos] = await Promise.all([getEvents(), getPosts(), getOwnRepos()])
  const pages: MetadataRoute.Sitemap = [
    { url: site, changeFrequency: 'daily', priority: 1 },
    ...groups.flatMap(([, list]) => list.map(([, href]) => ({ url: `${site}${href}`, changeFrequency: 'weekly' as const, priority: 0.8 }))),
    ...rules.map(r => ({ url: `${site}/rules/${r.number}`, priority: 0.5 })),
    ...posts.map(p => ({ url: `${site}/blog/${p.slug}`, lastModified: p.date, priority: 0.6 })),
    ...events.map(e => ({ url: `${site}/events/${e.slug}`, lastModified: e.start, priority: 0.5 })),
    ...repos.map(r => ({ url: `${site}/projects/${r.name}`, lastModified: r.pushedAt, priority: 0.5 }))
  ]
  // Every page exists in every language; search engines learn that from these alternates.
  return pages.map(p => {
    const path = p.url.slice(site.length) || '/'
    return { ...p, alternates: { languages: Object.fromEntries(locales.map(l => [l.code, site + localize(l.code, path).replace(/\/$/, '')])) } }
  })
}
