import type { Metadata } from 'next'
import Link from '@/i18n/link'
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
import { projects, skillsInstall, skillsRepo } from '@/lib/projects'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Open-source security, OSINT and AI tools built by the Happy Hacking Space community.'
}

const WEEKS = 52

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        path="/projects"
        title="Projects"
        lead="Everything we build is open source. Pick one, read the issues, open a pull request. That is the whole onboarding."
      />
      <Suspense fallback={<div className="min-h-dvh" />}>
        <Projects />
      </Suspense>
    </>
  )
}

async function Projects() {
  const now = await currentTime()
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
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map(p => (
            <ToolCard
              key={p.name}
              name={p.name}
              meaning={p.meaning}
              summary={p.summary}
              repo={p.repo}
              stars={stars.get(p.repo.split('/').pop()!.toLowerCase()) ?? 0}
            />
          ))}
        </ul>
        <p className="mt-3 font-pixel text-[11px] text-ash">Each pattern is seeded from the tool&rsquo;s name. Hover to run it.</p>
      </section>

      {issues.items.length > 0 && (
        <section id="issues" className="mx-auto max-w-7xl scroll-mt-20 px-5 pt-24">
          <h2 className="text-2xl font-semibold tracking-tight">Pick something up</h2>
          <p className="mt-2 max-w-xl text-dust">
            {issues.total} open issues nobody has claimed yet. Newcomer-friendly ones come first. Comment that you are on it, then open a pull request.
          </p>
          <ul className="mt-6 grid border-t border-white/[0.08] md:grid-cols-2 md:gap-x-10">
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
                          <span key={l} className="ml-2 text-flag">
                            {l}
                          </span>
                        ))}
                    </span>
                  </span>
                  <span className="font-pixel text-[11px] text-ash">{relativeTime(i.at, now)}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-5 pt-24">
        <h2 className="text-2xl font-semibold tracking-tight">Every repository</h2>
        <p className="mt-2 text-dust">{repos.length} active, newest push first. Each one has a page here with its README.</p>
        <ul className="mt-6 grid border-t border-white/[0.08] md:grid-cols-2 md:gap-x-10 lg:grid-cols-3">
          {repos.map(r => (
            <li key={r.name} className="border-b border-white/[0.08]">
              <Link href={`/projects/${r.name}`} className="group grid grid-cols-[1fr_auto] gap-x-3 py-3">
                <span className="truncate font-medium group-hover:text-flag">{r.name}</span>
                <span className="font-pixel text-[11px] text-ash">{r.stars}★</span>
                <span className="col-span-2 truncate text-sm text-ash">
                  {r.language ? `${r.language}, ` : ''}pushed {relativeTime(r.pushedAt, now)}
                  {r.description ? `. ${r.description}` : ''}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {archived.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pt-16">
          <h2 className="text-xl font-semibold tracking-tight">Archived</h2>
          <p className="mt-2 text-dust">Finished or set aside. Still readable, still forkable.</p>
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
        <h2 className="text-2xl font-semibold tracking-tight">A year of merges</h2>
        <div className="mt-6">
          <ActivityGrid days={days} end={now} weeks={WEEKS} />
        </div>
        <div className="mt-14 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-14">
            <LiveFeed limit={12} />
            <div>
            <h3 className="font-pixel text-[12px] text-ash">merged recently, by {authors.size} people</h3>
            <ul className="mt-3 border-t border-white/[0.08]">
              {merges.items.map(m => (
                <li key={m.url}>
                  <a href={m.url} className="group grid grid-cols-[1fr_auto] gap-x-4 border-b border-white/[0.08] py-3">
                    <span className="truncate group-hover:text-flag">{m.title}</span>
                    <span className="font-pixel text-[11px] text-ash">{relativeTime(m.at, now)}</span>
                    <span className="font-pixel text-[11px] text-ash">
                      {m.repo} by @{m.author}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            </div>
          </div>
          <aside className="h-fit rounded-xl border border-white/10 p-6">
            <h3 className="text-xl font-semibold tracking-tight">Use them from your agent</h3>
            <p className="mt-2 text-dust">Every tool ships as a skill for Claude Code, Codex and Gemini CLI.</p>
            <div className="mt-5">
              <CopyCommand command={skillsInstall} />
              <p className="mt-4 text-sm text-ash">Or connect your agent to this site:</p>
              <div className="mt-2">
                <CopyCommand command={mcpInstall} />
              </div>
            </div>
            <div className="mt-4 flex gap-5 text-sm text-dust">
              <a href={skillsRepo} className="underline decoration-white/20 underline-offset-4 hover:text-white">How the skills work</a>
              <a href={links.github} className="underline decoration-white/20 underline-offset-4 hover:text-white">All repositories</a>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
