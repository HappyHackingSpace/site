import type { Metadata } from 'next'
import Link from '@/i18n/link'
import { fmt } from '@/i18n/rich'
import { getT } from '@/i18n/server'
import { Suspense } from 'react'
import { CopyCommand } from '@/components/copy-command'
import { ActivityGrid } from '@/components/home/activity-grid'
import { ToolCard } from '@/components/home/tool-card'
import { PageHeader } from '@/components/page-header'
import { LiveFeed } from '@/components/live/live'
import { currentTime } from '@/lib/events'
import { getMergeDays, getOpenIssues, getOwnRepos, getRecentMerges, relativeTime } from '@/lib/github'
import { links } from '@/lib/links'
import { mcpInstall } from '@/lib/links'
import { intlOf } from '@/i18n/locales'
import { projects, projectSlug, skillsInstall, skillsRepo } from '@/lib/projects'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return t.projects.meta
}

const WEEKS = 52

export default async function ProjectsPage() {
  const { t } = await getT()
  return (
    <>
      <PageHeader path="/projects" title={t.projects.meta.title} lead={t.projects.index.lead} />
      <Suspense fallback={<div className="min-h-dvh" />}>
        <Projects />
      </Suspense>
    </>
  )
}

async function Projects() {
  const [now, { t, lang }] = await Promise.all([currentTime(), getT()])
  const c = t.projects.index
  const [own, merges, days, issues] = await Promise.all([
    getOwnRepos(),
    getRecentMerges(12),
    getMergeDays(new Date(now - WEEKS * 7 * 24 * 3600_000).toISOString().slice(0, 10)),
    getOpenIssues(8)
  ])
  const repos = own.filter(r => !r.archived)
  const archived = own.filter(r => r.archived)
  const stars = new Map(own.map(r => [r.name.toLowerCase(), r.stars]))
  const authors = new Set(merges.items.map(m => m.author))

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pt-16">
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map(p => {
            const copy: { summary: string; meaning?: string } = t.projects.tools[projectSlug(p)]
            return (
              <ToolCard
                key={p.name}
                name={p.name}
                meaning={copy.meaning}
                summary={copy.summary}
                repo={p.repo}
                stars={stars.get(projectSlug(p).toLowerCase()) ?? 0}
              />
            )
          })}
        </ul>
        <p className="mt-3 font-pixel text-[11px] text-ash">{c.patternHint}</p>
      </section>

      {issues.items.length > 0 && (
        <section id="issues" className="mx-auto max-w-7xl scroll-mt-20 px-5 pt-24">
          <h2 className="text-2xl font-semibold tracking-tight">{c.issues.title}</h2>
          <p className="mt-2 max-w-xl text-dust">{fmt(c.issues.lead, { count: issues.total.toLocaleString(intlOf(lang)) })}</p>
          <ul className="mt-6 grid grid-cols-1 border-t border-white/[0.08] md:grid-cols-2 md:gap-x-10">
            {issues.items.map(i => (
              <li key={i.url} className="border-b border-white/[0.08]">
                <a href={i.url} className="group grid grid-cols-[1fr_auto] items-baseline gap-x-4 py-3">
                  <span>
                    <span className="group-hover:text-flag">{i.title}</span>
                    <span className="mt-0.5 block font-pixel text-[11px] text-ash">
                      {i.repo} #{i.number}
                      {i.labels
                        .filter(l => /good first|help wanted/i.test(l))
                        .map(l => (
                          <span key={l} className="ms-2 text-flag">
                            {l}
                          </span>
                        ))}
                    </span>
                  </span>
                  <span className="font-pixel text-[11px] text-ash">{relativeTime(i.at, now, lang)}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-5 pt-24">
        <h2 className="text-2xl font-semibold tracking-tight">{c.repos.title}</h2>
        <p className="mt-2 text-dust">{fmt(c.repos.lead, { count: repos.length })}</p>
        <ul className="mt-6 grid grid-cols-1 border-t border-white/[0.08] md:grid-cols-2 md:gap-x-10 lg:grid-cols-3">
          {repos.map(r => (
            <li key={r.name} className="border-b border-white/[0.08]">
              <Link href={`/projects/${r.name}`} className="group grid grid-cols-[1fr_auto] gap-x-3 py-3">
                <span className="truncate font-medium group-hover:text-flag">{r.name}</span>
                <span className="font-pixel text-[11px] text-ash">{r.stars}★</span>
                <span className="col-span-2 truncate text-sm text-ash">
                  {r.language ? `${r.language}, ` : ''}{fmt(c.repos.pushed, { time: relativeTime(r.pushedAt, now, lang) })}
                  {r.description ? `. ${r.description}` : ''}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {archived.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pt-16">
          <h2 className="text-xl font-semibold tracking-tight">{c.archived.title}</h2>
          <p className="mt-2 text-dust">{c.archived.lead}</p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {archived.map(r => (
              <li key={r.name}>
                <Link href={`/projects/${r.name}`} className="text-dust hover:text-flag">
                  {r.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-5 pt-24">
        <h2 className="text-2xl font-semibold tracking-tight">{c.merges.title}</h2>
        <div className="mt-6">
          <ActivityGrid days={days} end={now} weeks={WEEKS} />
        </div>
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-14">
            <LiveFeed limit={12} />
            <div>
            <h3 className="font-pixel text-[12px] text-ash">{fmt(c.merges.recent, { count: authors.size })}</h3>
            <ul className="mt-3 border-t border-white/[0.08]">
              {merges.items.map(m => (
                <li key={m.url}>
                  <a href={m.url} className="group grid grid-cols-[1fr_auto] gap-x-4 border-b border-white/[0.08] py-3">
                    <span className="truncate group-hover:text-flag">{m.title}</span>
                    <span className="font-pixel text-[11px] text-ash">{relativeTime(m.at, now, lang)}</span>
                    <span className="font-pixel text-[11px] text-ash">
                      {fmt(c.merges.byline, { repo: m.repo, author: m.author })}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            </div>
          </div>
          <aside className="h-fit rounded-xl border border-white/10 p-6">
            <h3 className="text-xl font-semibold tracking-tight">{c.agents.title}</h3>
            <p className="mt-2 text-dust">{c.agents.lead}</p>
            <div className="mt-5">
              <CopyCommand command={skillsInstall} />
              <p className="mt-4 text-sm text-ash">{c.agents.mcp}</p>
              <div className="mt-2">
                <CopyCommand command={mcpInstall} />
              </div>
            </div>
            <div className="mt-4 flex gap-5 text-sm text-dust">
              <Link href={skillsRepo} className="underline decoration-white/20 underline-offset-4 hover:text-white">{c.agents.skills}</Link>
              <a href={links.github} className="underline decoration-white/20 underline-offset-4 hover:text-white">{c.agents.all}</a>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
