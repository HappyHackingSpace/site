import type { Metadata } from 'next'
import Link from '@/i18n/link'
import type { Dict } from '@/i18n/dict/en'
import { fmt } from '@/i18n/rich'
import { getT, prebuild } from '@/i18n/server'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { CopyCommand } from '@/components/copy-command'
import { Markdown } from '@/components/markdown'
import { PageHeader } from '@/components/page-header'
import { currentTime } from '@/lib/events'
import { getCommitWeeks, getReadme, getRepoMerges, getRepos, relativeTime, repoUrl } from '@/lib/github'
import { projects, projectSlug } from '@/lib/projects'

type Props = { params: Promise<{ repo: string }> }

// The curated list keeps the build working when GitHub is rate limited.
export async function generateStaticParams() {
  const names = (await getRepos()).map(r => r.name)
  return prebuild((names.length ? names : projects.map(projectSlug)).map(repo => ({ repo })))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { repo } = await params
  const r = (await getRepos()).find(x => x.name.toLowerCase() === repo.toLowerCase())
  return r ? { title: r.name, description: r.description ?? undefined } : {}
}

export default function RepoPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <Repo params={params} />
    </Suspense>
  )
}

async function Repo({ params }: Props) {
  const { repo } = await params
  const r = (await getRepos()).find(x => x.name.toLowerCase() === repo.toLowerCase())
  if (!r) notFound()
  const [readme, merges, weeks, now, { t, lang }] = await Promise.all([getReadme(r.name), getRepoMerges(r.name), getCommitWeeks(r.name), currentTime(), getT()])
  const curated = projects.find(p => projectSlug(p).toLowerCase() === r.name.toLowerCase())
  const copy: { summary: string; meaning?: string } | undefined = curated && t.projects.tools[projectSlug(curated)]
  const c = t.projects.repo

  return (
    <>
      <PageHeader path={`/projects/${r.name}`} title={curated?.name ?? r.name} lead={copy?.summary ?? r.description ?? undefined}>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 font-pixel text-[12px] text-dust">
          {r.archived && <span className="rounded-full border border-white/20 px-2.5 py-0.5 text-dust">{c.archived}</span>}
          <span>{r.stars}★</span>
          {r.language && <span>{r.language}</span>}
          <span>{fmt(c.pushed, { time: relativeTime(r.pushedAt, now, lang) })}</span>
          {copy?.meaning && <span>{fmt(c.kurdishFor, { meaning: copy.meaning })}</span>}
          <Link href={`/?repo=${encodeURIComponent(r.name)}`} className="text-mortar underline decoration-white/20 underline-offset-4 hover:text-flag">
            {c.oak}
          </Link>
          <a href={repoUrl(r.name)} className="rounded-full border border-white/20 px-4 py-2 text-mortar hover:border-flag hover:text-flag">
            {c.contribute}
          </a>
        </div>
      </PageHeader>
      <div className="mx-auto grid grid-cols-1 max-w-7xl gap-12 px-5 pt-14 lg:grid-cols-[1fr_20rem]">
        <article className="min-w-0">
          {readme ? <Markdown repo={r.name}>{readme}</Markdown> : <p className="text-dust">{c.noReadme}</p>}
        </article>
        <aside className="h-fit space-y-8 lg:sticky lg:top-24">
          {curated?.install && (
            <div>
              <h2 className="font-pixel text-[12px] text-ash">{c.install}</h2>
              <div className="mt-3">
                <CopyCommand command={curated.install} />
              </div>
            </div>
          )}
          {weeks && <CommitWeeks weeks={weeks} copy={c.commits} />}
          <div>
            <h2 className="font-pixel text-[12px] text-ash">{c.merged}</h2>
            {merges.length ? (
              <ul className="mt-3 border-t border-white/[0.08] text-sm">
                {merges.map(m => (
                  <li key={m.url} className="border-b border-white/[0.08] py-2.5">
                    <a href={m.url} className="hover:text-flag">{m.title}</a>
                    <span className="block font-pixel text-[11px] text-ash">
                      @{m.author}, {relativeTime(m.at, now, lang)}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-dust">{c.noMerges}</p>
            )}
          </div>
          <Link href="/projects" className="block font-pixel text-[12px] text-ash hover:text-white">
            {c.all}
          </Link>
        </aside>
      </div>
    </>
  )
}

// One column per week, stacked cells like the Game of Life grid: a year at a glance.
function CommitWeeks({ weeks, copy }: { weeks: number[]; copy: Dict['projects']['repo']['commits'] }) {
  const max = Math.max(1, ...weeks)
  const total = weeks.reduce((a, b) => a + b, 0)
  return (
    <div>
      <h2 className="font-pixel text-[12px] text-ash">{fmt(copy.title, { count: total })}</h2>
      <div className="mt-3 flex h-16 items-end gap-[2px]" role="img" aria-label={fmt(copy.label, { count: total })}>
        {weeks.map((n, i) => (
          <span
            key={i}
            className={`flex-1 rounded-[1px] ${n ? 'bg-flag' : 'bg-white/[0.06]'}`}
            style={{ height: n ? `${Math.max(8, (n / max) * 100)}%` : '8%', opacity: n ? 0.45 + (n / max) * 0.55 : 1 }}
            title={fmt(copy.week, { count: n })}
          />
        ))}
      </div>
      <div className="mt-1 flex justify-between font-pixel text-[10px] text-ash">
        <span>{copy.start}</span>
        <span>{copy.end}</span>
      </div>
    </div>
  )
}
