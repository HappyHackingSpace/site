import type { Metadata } from 'next'
import { Suspense } from 'react'
import Link from '@/i18n/link'
import { intlOf } from '@/i18n/locales'
import { fmt, rich } from '@/i18n/rich'
import { getT } from '@/i18n/server'
import { LedgerSection } from '@/components/give/ledger-section'
import { PageHeader } from '@/components/page-header'
import { Voices } from '@/components/voices'
import { Label, Num, Panel, Section, Statement, text } from '@/components/ui'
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

      <Section>
        <Statement label={c.noMoney.label} title={c.noMoney.title}>
          {c.noMoney.body}
        </Statement>
      </Section>

      <Section title={c.impact.title} lead={c.impact.lead}>
        <Suspense fallback={<div className="min-h-[32rem]" />}>
          <Impact />
        </Suspense>
      </Section>

      <LedgerSection />

      <Section title={t.common.voices}>
        <Voices city={city} />
      </Section>

      <Section title={c.ask.title} lead={c.ask.lead}>
        <ul className="border-t border-white/[0.08]">
          {asks.map(key => (
            <li key={key} className="grid grid-cols-1 gap-2 border-b border-white/[0.08] py-6 md:grid-cols-[1fr_1.4fr] md:gap-8">
              <h3 className={text.h3}>{c.ask.items[key].title}</h3>
              <p className={text.body}>{c.ask.items[key].body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={c.where.title} lead={c.where.body} />
      <Section title={c.thanks.title} lead={c.thanks.body} />

      <Section title={c.contact.title} lead={c.contact.body}>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div className="min-w-0">
            <a href={mail} className={`block break-all ${text.h3} md:text-3xl hover:text-flag`}>
              {org.email}
            </a>
            <p className={`mt-8 ${text.body}`}>
              {rich(c.contact.individuals, { a: chunk => <Link href="/support" className={text.link}>{chunk}</Link> })}
            </p>
          </div>
          <Panel as="aside" className="h-fit text-sm text-dust">
            <Label>{c.transparency.title}</Label>
            <p className="mt-3">
              {rich(
                c.transparency.body,
                { a: chunk => <Link href="/about#legal" className={text.link}>{chunk}</Link> },
                { identity: fmt(t.common.footer.identity, { publicName: org.publicName, legalName: org.legalName, registry }) }
              )}
            </p>
            <p className="mt-3">{c.transparency.open}</p>
          </Panel>
        </div>
      </Section>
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
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {shown.map((s, i) => (
        <Panel key={s.key} as="li" className={i === 0 ? 'sm:col-span-2' : ''}>
          <Num className={`block ${i === 0 ? 'text-[clamp(4.5rem,10vw,8rem)]' : 'text-6xl'}`}>{s.n.toLocaleString(intlOf(lang))}</Num>
          <Label className="mt-4">
            {c[s.key].label}
            {'note' in s && s.note && <span> {s.note}</span>}
          </Label>
          <p className={`mt-2 text-[15px] ${text.body}`}>{c[s.key].body}</p>
        </Panel>
      ))}
    </ul>
  )
}
