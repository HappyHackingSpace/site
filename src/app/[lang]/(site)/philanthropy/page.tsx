import type { Metadata } from 'next'
import { Suspense } from 'react'
import Link from '@/i18n/link'
import { intlOf } from '@/i18n/locales'
import { fmt, rich } from '@/i18n/rich'
import { getT } from '@/i18n/server'
import { PageHeader } from '@/components/page-header'
import { formatDate, getPast } from '@/lib/events'
import { getContributors, getOwnRepos } from '@/lib/github'
import { getLabData } from '@/lib/lab-data'
import { org, registry } from '@/lib/organization'
import { projects } from '@/lib/projects'
import { members } from '@/lib/team'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return t.give.meta
}

const h2 = 'text-[clamp(2rem,4vw,3rem)] font-semibold leading-none tracking-[-0.04em]'
const linkClass = 'text-white underline decoration-flag underline-offset-4'
const asks = ['host', 'hardware', 'events', 'people', 'partner'] as const
// Dicle and Şırnak; the high school division is not a club, so it is named in the copy instead.
const universityClubs = 2

export default async function PhilanthropyPage() {
  const { t, city } = await getT()
  const c = t.give
  const mail = `mailto:${org.email}`
  return (
    <>
      <PageHeader path="/philanthropy" title={c.title} lead={fmt(c.lead, { city })} />

      <section className="mx-auto max-w-7xl px-5 pt-16">
        <div className="rounded-2xl bg-flag p-8 text-basalt md:p-12">
          <p className="font-pixel text-[12px] text-basalt/70">{c.noMoney.label}</p>
          <h2 className="mt-4 max-w-3xl font-dot text-[clamp(2rem,5vw,4rem)] font-black leading-[0.9]">{c.noMoney.title}</h2>
          <p className="mt-5 max-w-2xl text-lg">{c.noMoney.body}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-28">
        <h2 className={h2}>{c.impact.title}</h2>
        <p className="mt-3 max-w-xl text-dust">{c.impact.lead}</p>
        <Suspense fallback={<div className="mt-10 min-h-[32rem] rounded-xl border border-white/10" />}>
          <Impact />
        </Suspense>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-28">
        <h2 className={h2}>{c.ask.title}</h2>
        <p className="mt-3 max-w-xl text-dust">{c.ask.lead}</p>
        <ol className="mt-10 border-t border-white/[0.08]">
          {asks.map((key, i) => (
            <li key={key} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-white/[0.08] py-6 md:grid-cols-[4rem_1fr_1.4fr] md:gap-8">
              <span className="font-pixel text-[12px] text-flag">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="text-xl font-semibold tracking-tight">{c.ask.items[key].title}</h3>
              <p className="col-start-2 text-dust md:col-start-auto">{c.ask.items[key].body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto grid grid-cols-1 max-w-7xl gap-12 px-5 pt-28 md:grid-cols-2">
        <div>
          <h2 className={h2}>{c.where.title}</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-dust">{c.where.body}</p>
        </div>
        <div>
          <h2 className={h2}>{c.thanks.title}</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-dust">{c.thanks.body}</p>
        </div>
      </section>

      <section className="mx-auto grid grid-cols-1 max-w-7xl gap-12 px-5 pt-28 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className={h2}>{c.contact.title}</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-dust">{c.contact.body}</p>
          <a href={mail} className="mt-6 block break-all font-dot text-[clamp(1.25rem,3.4vw,2.8rem)] font-black leading-none text-flag hover:text-white">
            {org.email}
          </a>
          <p className="mt-8 text-dust">
            {rich(c.contact.individuals, { a: chunk => <Link href="/support" className={linkClass}>{chunk}</Link> })}
          </p>
        </div>
        <aside className="h-fit rounded-xl border border-white/10 p-6 text-sm text-dust">
          <h2 className="font-pixel text-[12px] text-flag">{c.transparency.title}</h2>
          <p className="mt-3">
            {rich(
              c.transparency.body,
              { a: chunk => <Link href="/about#legal" className={linkClass}>{chunk}</Link> },
              { identity: fmt(t.common.footer.identity, { publicName: org.publicName, legalName: org.legalName, registry }) }
            )}
          </p>
          <p className="mt-3">{c.transparency.open}</p>
        </aside>
      </section>
    </>
  )
}

async function Impact() {
  const [{ t, lang }, { eventCount, merges }, repos, contributors, past] = await Promise.all([
    getT(),
    getLabData(),
    getOwnRepos(),
    getContributors(),
    getPast()
  ])
  const c = t.give.impact
  const first = past.at(-1)?.start
  const stats = [
    { key: 'events', n: eventCount, note: first && fmt(c.since, { date: formatDate(first, { month: 'long', year: 'numeric' }, lang) }) },
    { key: 'merges', n: merges.total },
    { key: 'contributors', n: contributors.length },
    { key: 'repos', n: repos.length },
    { key: 'projects', n: projects.length },
    { key: 'volunteers', n: members.length },
    { key: 'clubs', n: universityClubs }
  ] as const
  // GitHub answers zero when rate limited; a zero would undersell the work, so it is left out.
  const shown = stats.filter(s => s.n > 0)
  return (
    <ul className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
      {shown.map((s, i) => (
        <li key={s.key} className={`bg-basalt p-6 md:p-8 ${i === 0 ? 'sm:col-span-2' : ''}`}>
          <span className={`block font-dot font-black leading-none text-flag ${i === 0 ? 'text-[clamp(4.5rem,10vw,8rem)]' : 'text-6xl'}`}>
            {s.n.toLocaleString(intlOf(lang))}
          </span>
          <span className="mt-4 block font-pixel text-[12px] text-chalk">
            {c[s.key].label}
            {'note' in s && s.note && <span className="text-ash"> {s.note}</span>}
          </span>
          <span className="mt-2 block text-[15px] text-dust">{c[s.key].body}</span>
        </li>
      ))}
    </ul>
  )
}
