import { bannedGithubUsers, scrubBanned } from '@/lib/banned'
import { intlOf } from '@/i18n/locales'
import { cacheLife } from 'next/cache'
import { projects } from './projects'

const ORG = 'HappyHackingSpace'
const API = 'https://api.github.com'

export type Repo = {
  name: string
  description: string | null
  stars: number
  pushedAt: string
  url: string
  language: string | null
  fork: boolean
  archived: boolean
}

// GitHub could not answer right now (offline, rate limited, erroring). Thrown
// inside cached functions so the last good answer stays cached instead of an
// empty one; the exported readers turn it into an empty result that is not cached.
// The marker is in the message because errors lose their class crossing a cache boundary.
const DOWN = 'GitHubDown'
export class GitHubDown extends Error {
  constructor(path: string) {
    // The path only: queries carry the ban list, which stays out of logs.
    super(`${DOWN}: ${path.split('?')[0]}`)
  }
}
const isDown = (e: unknown) => e instanceof GitHubDown || String((e as Error)?.message).startsWith(DOWN)
// Read at call time: build workers get the phase after modules may have loaded.
const building = () => process.env.NEXT_PHASE === 'phase-production-build'
const sleep = (ms: number) => new Promise(r => setTimeout(r, ms))

const authHeaders = (accept: string): HeadersInit => ({
  accept,
  // Optional: lifts the unauthenticated limit of 60 requests an hour.
  ...(process.env.GITHUB_TOKEN ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {})
})

// One run of a cached function: whether any GitHub call in it failed.
type Pass = { failed: boolean }

// On the live site a failure throws, so the cache keeps the last good answer.
// A build cannot prerender a page whose cached data threw, so there it waits out
// rate limits and, failing that, marks the pass so its result is kept only briefly.
async function request(path: string, pass: Pass, accept = 'application/vnd.github+json') {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(`${API}${path}`, { headers: authHeaders(accept) }).catch(() => null)
    if (res && res.status !== 401 && res.status !== 403 && res.status !== 429 && res.status < 500) return res
    if (!building()) throw new GitHubDown(path)
    const reset = Number(res?.headers.get('x-ratelimit-reset')) * 1000 - Date.now()
    const wait = Number(res?.headers.get('retry-after')) * 1000 || reset + 1000
    if (attempt >= 3 || !(wait > 0 && wait <= 65_000)) {
      pass.failed = true
      return null
    }
    await sleep(wait)
  }
}

// Ends a cached function: a failed pass revalidates within minutes, a good one hourly.
function settle(pass: Pass, life: 'github' | 'githubLive' = 'github') {
  if (pass.failed) cacheLife('minutes')
  else if (life === 'githubLive') cacheLife('githubLive')
  else cacheLife('github')
}

async function gh<T>(path: string, pass: Pass): Promise<T | null> {
  const res = await request(path, pass)
  if (!res) return null
  // 204 (an empty repository, for one) is ok but has no body; 404 means there is nothing.
  if (!res.ok || res.status === 204 || res.status === 202) return null
  return (await res.json().catch(() => null)) as T | null
}

export const orEmpty = <T>(p: Promise<T>, empty: T): Promise<T> =>
  p.catch(e => {
    if (isDown(e)) return empty
    throw e
  })

type ApiRepo = {
  name: string
  description: string | null
  stargazers_count: number
  pushed_at: string
  html_url: string
  language: string | null
  archived: boolean
  fork: boolean
  private: boolean
}

// Most forks in the org are templates the site was built from. Featured tools
// that happen to be forks are the exception.
const featured = new Set(projects.map(p => p.repo.split('/').pop()!.toLowerCase()))

/** Repositories the community actually builds: not template forks. Archived ones included. */
// Dot repos (.github) hold org settings, not projects, and their URLs read as files.
const own = (repos: Repo[]) => repos.filter(r => !r.name.startsWith('.') && (!r.fork || featured.has(r.name.toLowerCase())))

export const getOwnRepos = async (): Promise<Repo[]> => own(await getRepos())

export const getRepos = () => orEmpty(repos(), [] as Repo[])

async function repos(): Promise<Repo[]> {
  'use cache: remote'
  const pass: Pass = { failed: false }
  const all: ApiRepo[] = []
  for (let page = 1; page <= 5; page++) {
    const data = await gh<ApiRepo[]>(`/orgs/${ORG}/repos?type=public&per_page=100&sort=pushed&page=${page}`, pass)
    all.push(...(data ?? []))
    if (!data || data.length < 100) break
  }
  // A token can see private repositories; the site must never list them.
  // Forks and archived repositories still get pages; lists decide what to show.
  settle(pass)
  return all
    .filter(r => !r.private)
    .map(r => ({
      name: r.name,
      description: r.description,
      stars: r.stargazers_count,
      pushedAt: r.pushed_at,
      url: r.html_url,
      language: r.language,
      fork: r.fork,
      archived: r.archived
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

// Search terms that leave out people banned from the community.
const notBanned = () => [...bannedGithubUsers()].map(u => ` -author:${u}`).join('')

// Merged pull requests by people (bots excluded) across the whole org.
export const getRecentMerges = (limit = 8) => orEmpty(recentMerges(limit), { total: 0, items: [] as Merge[] })

async function recentMerges(limit: number): Promise<{ total: number; items: Merge[] }> {
  'use cache: remote'
  const pass: Pass = { failed: false }
  const q = `org:${ORG} is:public is:pr is:merged -author:app/dependabot -author:app/github-actions${notBanned()}`
  const data = await gh<SearchResult>(
    `/search/issues?q=${encodeURIComponent(q)}&sort=updated&order=desc&per_page=${limit}`, pass
  )
  settle(pass)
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

// Intl knows how every language says "3 days ago", so no dictionary entry is needed.
export function relativeTime(iso: string, now: number, lang = 'en') {
  const f = new Intl.RelativeTimeFormat(intlOf(lang), { style: 'narrow' })
  const mins = Math.round((now - new Date(iso).getTime()) / 60_000)
  if (mins < 60) return f.format(-Math.max(mins, 1), 'minute')
  const hours = Math.round(mins / 60)
  if (hours < 24) return f.format(-hours, 'hour')
  return f.format(-Math.round(hours / 24), 'day')
}

// Merged pull requests per day (Diyarbakır date) for the activity grid.
type Merged = { at: string; author: string; repo: string }

const DAY_MS = 24 * 3600_000
const ymd = (t: number) => new Date(t).toISOString().slice(0, 10)

// Every pull request merged by a person since `since`. Search returns at most
// 1000 results per query, so the range is split into yearly windows; search
// also allows only 30 requests a minute, so fewer windows matter more.
export const mergedSince = (since: string) => orEmpty(merged(since), [] as Merged[])

async function merged(since: string): Promise<Merged[]> {
  'use cache: remote'
  const pass: Pass = { failed: false }
  const out: Merged[] = []
  const end = Date.now()
  for (let from = Date.parse(since); from <= end; from += 365 * DAY_MS) {
    const to = Math.min(from + 364 * DAY_MS, end)
    const q = `org:${ORG} is:public is:pr is:merged merged:${ymd(from)}..${ymd(to)} -author:app/dependabot -author:app/github-actions${notBanned()}`
    for (let page = 1; page <= 10; page++) {
      const data = await gh<SearchResult>(`/search/issues?q=${encodeURIComponent(q)}&sort=created&order=desc&per_page=100&page=${page}`, pass)
      for (const i of data?.items ?? [])
        if (!i.user.login.endsWith('[bot]')) out.push({ at: i.closed_at, author: i.user.login, repo: i.repository_url.split('/').pop()! })
      if (!data || data.items.length < 100) break
    }
  }
  settle(pass)
  return out
}

export async function getMergeDays(since: string): Promise<Record<string, number>> {
  const days: Record<string, number> = {}
  for (const m of await mergedSince(since)) {
    const day = new Date(new Date(m.at).getTime() + 3 * 3600_000).toISOString().slice(0, 10)
    days[day] = (days[day] ?? 0) + 1
  }
  return days
}

// Automation accounts that GitHub reports as ordinary users.
const AUTOMATION = new Set(['actions-user', 'claude', 'copilot', 'gitbutler-client', 'web-flow', 'dependabot', 'renovate'])

export type Contributor = { login: string; avatar: string; commits: number; repos: number }

// Everyone with a commit in any public repository, all time, bots and people
// banned from the community excluded.
export const getContributors = () => orEmpty(contributors(), [] as Contributor[])

async function contributors(): Promise<Contributor[]> {
  'use cache: remote'
  const pass: Pass = { failed: false }
  const list = own(await repos())
  const lists = await Promise.all(
    list.map(r => gh<{ login: string; type: string; avatar_url: string; contributions: number }[]>(`/repos/${ORG}/${r.name}/contributors?per_page=100`, pass))
  )
  const banned = bannedGithubUsers()
  const by = new Map<string, Contributor>()
  for (const list of lists)
    for (const c of Array.isArray(list) ? list : []) {
      if (c.type !== 'User' || c.login.endsWith('[bot]') || AUTOMATION.has(c.login.toLowerCase()) || banned.has(c.login.toLowerCase())) continue
      const cur = by.get(c.login) ?? { login: c.login, avatar: c.avatar_url, commits: 0, repos: 0 }
      cur.commits += c.contributions
      cur.repos += 1
      by.set(c.login, cur)
    }
  settle(pass)
  return [...by.values()].sort((a, b) => b.commits - a.commits)
}

export type ActivityKind = 'pushed' | 'mergedPr' | 'openedPr' | 'reviewedPr' | 'openedIssue' | 'closedIssue' | 'commented' | 'starred' | 'forked' | 'released' | 'created'
export type Activity = { id: string; who: string; avatar: string; what: ActivityKind; repo: string; detail: string | null; at: string }

type OrgEvent = {
  id: string
  type: string
  actor: { login: string; avatar_url: string }
  repo: { name: string }
  created_at: string
  public?: boolean
  payload: {
    action?: string
    ref_type?: string
    pull_request?: { title?: string; merged?: boolean; number?: number }
    issue?: { title?: string }
    release?: { tag_name?: string; name?: string }
  }
}

function describe(e: OrgEvent): Pick<Activity, 'what' | 'detail'> | null {
  const p = e.payload
  switch (e.type) {
    case 'PushEvent':
      return { what: 'pushed', detail: null }
    case 'PullRequestEvent':
      if (p.action === 'closed' && p.pull_request?.merged) return { what: 'mergedPr', detail: p.pull_request.title ?? null }
      if (p.action === 'opened') return { what: 'openedPr', detail: p.pull_request?.title ?? null }
      return null
    case 'PullRequestReviewEvent':
      return { what: 'reviewedPr', detail: p.pull_request?.title ?? null }
    case 'IssuesEvent':
      return p.action === 'opened' || p.action === 'closed' ? { what: p.action === 'opened' ? 'openedIssue' : 'closedIssue', detail: p.issue?.title ?? null } : null
    case 'IssueCommentEvent':
      return { what: 'commented', detail: p.issue?.title ?? null }
    case 'WatchEvent':
      return { what: 'starred', detail: null }
    case 'ForkEvent':
      return { what: 'forked', detail: null }
    case 'ReleaseEvent':
      return { what: 'released', detail: p.release?.name || p.release?.tag_name || null }
    case 'CreateEvent':
      return p.ref_type === 'repository' ? { what: 'created', detail: null } : null
    default:
      return null
  }
}

// Everything happening across the org, people only, newest first.
export const getActivity = (limit = 20) => orEmpty(activity(limit), [] as Activity[])

async function activity(limit: number): Promise<Activity[]> {
  'use cache: remote'
  const pass: Pass = { failed: false }
  const events = (await gh<OrgEvent[]>(`/orgs/${ORG}/events?per_page=100`, pass)) ?? []
  const banned = bannedGithubUsers()
  settle(pass, 'githubLive')
  return events
    // A member's token can be shown private activity; only public work belongs on the site.
    .filter(e => e.public !== false && !e.actor.login.endsWith('[bot]') && !banned.has(e.actor.login.toLowerCase()))
    .flatMap(e => {
      const d = describe(e)
      return d
        ? [{ id: e.id, who: e.actor.login, avatar: e.actor.avatar_url, repo: e.repo.name.split('/')[1], at: e.created_at, ...d }]
        : []
    })
    .sort((a, b) => b.at.localeCompare(a.at))
    .slice(0, limit)
}

export const getReadme = (repo: string) => orEmpty(readme(repo), null)

async function readme(repo: string): Promise<string | null> {
  'use cache: remote'
  const pass: Pass = { failed: false }
  const res = await request(`/repos/${ORG}/${repo}/readme`, pass, 'application/vnd.github.raw+json')
  const text = res?.ok ? scrubBanned(await res.text()) : null
  settle(pass)
  return text
}

// Activity for one repository, newest first: merged pull requests by people.
export const getRepoMerges = (repo: string, limit = 8) => orEmpty(repoMerges(repo, limit), [] as Merge[])

async function repoMerges(repo: string, limit: number): Promise<Merge[]> {
  'use cache: remote'
  const pass: Pass = { failed: false }
  const q = `repo:${ORG}/${repo} is:public is:pr is:merged -author:app/dependabot -author:app/github-actions${notBanned()}`
  const data = await gh<SearchResult>(`/search/issues?q=${encodeURIComponent(q)}&sort=updated&order=desc&per_page=${limit}`, pass)
  settle(pass)
  return (data?.items ?? []).map(i => ({ repo, title: i.title, author: i.user.login, at: i.closed_at, url: i.html_url }))
}

export const repoUrl = (repo: string) => `https://github.com/${ORG}/${repo}`

// A Markdown file from a repository, read through the API so it stays current.
export const getRepoFile = (repo: string, path: string) => orEmpty(repoFile(repo, path), null)

async function repoFile(repo: string, path: string): Promise<string | null> {
  'use cache: remote'
  const pass: Pass = { failed: false }
  const res = await request(`/repos/${ORG}/${repo}/contents/${path}`, pass, 'application/vnd.github.raw+json')
  const text = res?.ok ? scrubBanned(await res.text()) : null
  settle(pass)
  return text
}

// Commits per week for the last 52 weeks. GitHub answers 202 while it computes
// the stats, which can take a while the first time; an empty answer revalidates
// after a minute so the chart appears on a later visit. (A lifetime under five
// minutes would keep the page out of the prerender.)
export async function getCommitWeeks(repo: string): Promise<number[] | null> {
  'use cache'
  const headers: HeadersInit = process.env.GITHUB_TOKEN ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}
  const res = await fetch(`${API}/repos/${ORG}/${repo}/stats/commit_activity`, { headers }).catch(() => null)
  const data = res?.status === 200 ? ((await res.json().catch(() => null)) as { total: number }[] | null) : null
  const weeks = Array.isArray(data) && data.length ? data.map(w => w.total) : null
  if (weeks) cacheLife('hours')
  else cacheLife('minutes')
  return weeks
}

export type OpenIssue = { repo: string; number: number; title: string; url: string; labels: string[]; comments: number; at: string }
type IssueSearch = {
  total_count: number
  items: { title: string; number: number; html_url: string; repository_url: string; comments: number; created_at: string; labels: { name: string }[] }[]
}

/**
 * Work anyone can pick up: issues labelled for newcomers first, then the
 * newest unassigned ones. Rule #2 in practice.
 */
export const getOpenIssues = (limit = 8) => orEmpty(openIssues(limit), { total: 0, items: [] as OpenIssue[] })

async function openIssues(limit: number): Promise<{ total: number; items: OpenIssue[] }> {
  'use cache: remote'
  const pass: Pass = { failed: false }
  const base = `org:${ORG} is:public is:issue is:open no:assignee`
  const search = (q: string, n: number) => gh<IssueSearch>(`/search/issues?q=${encodeURIComponent(q)}&sort=created&order=desc&per_page=${n}`, pass)
  const [first, help, rest] = await Promise.all([
    search(`${base} label:"good first issue"`, limit),
    search(`${base} label:"help wanted"`, limit),
    search(base, limit * 2)
  ])
  const seen = new Set<string>()
  const items = [...(first?.items ?? []), ...(help?.items ?? []), ...(rest?.items ?? [])]
    .filter(i => !seen.has(i.html_url) && seen.add(i.html_url))
    .slice(0, limit)
    .map(i => ({
      repo: i.repository_url.split('/').pop() ?? '',
      number: i.number,
      title: i.title,
      url: i.html_url,
      labels: i.labels.map(l => l.name),
      comments: i.comments,
      at: i.created_at
    }))
  settle(pass, 'githubLive')
  return { total: rest?.total_count ?? 0, items }
}
