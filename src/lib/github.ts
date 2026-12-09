import { cacheLife } from 'next/cache'

const ORG = 'HappyHackingSpace'
const API = 'https://api.github.com'

export type Repo = {
  name: string
  description: string | null
  stars: number
  pushedAt: string
  url: string
  language: string | null
}

async function gh<T>(path: string): Promise<T | null> {
  const headers: HeadersInit = { accept: 'application/vnd.github+json' }
  // Optional: lifts the unauthenticated limit of 60 requests an hour.
  if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  const res = await fetch(`${API}${path}`, { headers }).catch(() => null)
  return res?.ok ? ((await res.json()) as T) : null
}

type ApiRepo = {
  name: string
  description: string | null
  stargazers_count: number
  pushed_at: string
  html_url: string
  language: string | null
  archived: boolean
  fork: boolean
}

export async function getRepos(): Promise<Repo[]> {
  'use cache'
  cacheLife('hours')
  const data = await gh<ApiRepo[]>(`/orgs/${ORG}/repos?per_page=100&sort=pushed`)
  return (data ?? [])
    .filter(r => !r.archived && !r.fork)
    .map(r => ({
      name: r.name,
      description: r.description,
      stars: r.stargazers_count,
      pushedAt: r.pushed_at,
      url: r.html_url,
      language: r.language
    }))
}

type SearchResult = {
  total_count: number
  items: {
    title: string
    html_url: string
    closed_at: string
    repository_url: string
    user: { login: string }
  }[]
}

export type Merge = { repo: string; title: string; author: string; at: string; url: string }

// Merged pull requests by people (bots excluded) across the whole org.
export async function getRecentMerges(limit = 8): Promise<{ total: number; items: Merge[] }> {
  'use cache'
  cacheLife('hours')
  const q = `org:${ORG} is:pr is:merged -author:app/dependabot -author:app/github-actions`
  const data = await gh<SearchResult>(
    `/search/issues?q=${encodeURIComponent(q)}&sort=updated&order=desc&per_page=${limit}`
  )
  return {
    total: data?.total_count ?? 0,
    items: (data?.items ?? []).map(i => ({
      repo: i.repository_url.split('/').pop() ?? '',
      title: i.title,
      author: i.user.login,
      at: i.closed_at,
      url: i.html_url
    }))
  }
}

export function relativeTime(iso: string, now: number) {
  const mins = Math.round((now - new Date(iso).getTime()) / 60_000)
  if (mins < 60) return `${Math.max(mins, 1)}m ago`
  const hours = Math.round(mins / 60)
  if (hours < 24) return `${hours}h ago`
  return `${Math.round(hours / 24)}d ago`
}

// Merged pull requests per day (Diyarbakır date) for the activity grid.
export async function getMergeDays(since: string): Promise<Record<string, number>> {
  'use cache'
  cacheLife('hours')
  const q = `org:${ORG} is:pr is:merged merged:>=${since} -author:app/dependabot -author:app/github-actions`
  const days: Record<string, number> = {}
  // The search API caps at 1000 results, which is ten pages of 100.
  for (let page = 1; page <= 10; page++) {
    const data = await gh<SearchResult>(
      `/search/issues?q=${encodeURIComponent(q)}&sort=created&order=desc&per_page=100&page=${page}`
    )
    for (const i of data?.items ?? []) {
      const day = new Date(new Date(i.closed_at).getTime() + 3 * 3600_000).toISOString().slice(0, 10)
      days[day] = (days[day] ?? 0) + 1
    }
    if (!data || data.items.length < 100) break
  }
  return days
}
