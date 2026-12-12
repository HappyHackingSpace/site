import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from '@/i18n/link'
import { fmt, rich } from '@/i18n/rich'
import { getT } from '@/i18n/server'
import { RulesList } from '@/components/care/rules-list'
import { media } from '@/lib/links'
import { PageHeader } from '@/components/page-header'
import { Voices } from '@/components/voices'
import { Bullets, Label, Num, Panel, Section, Statement, button, text } from '@/components/ui'
import { eventKinds, formatDate, getPast, getUpcoming, TIME_ZONE } from '@/lib/events'
import { getContributors } from '@/lib/github'
import { placeName } from '@/lib/places'
import { org, registry } from '@/lib/organization'

const MIN = 60_000

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return t.care.parents.meta
}

export default async function ParentsPage() {
  const [{ t, city, lang }, past, upcoming, contributors] = await Promise.all([getT(), getPast(), getUpcoming(), getContributors().catch(() => [])])
  const p = t.care.parents
  const since = String(Math.min(...past.map(e => e.start.getFullYear())))
  const taught = past.filter(e => eventKinds.workshops.test(e.title) || eventKinds.amas.test(e.title)).length
  const proof = [
    [past.length, fmt(p.proof.events, { year: since })],
    [taught, p.proof.workshops],
    [contributors.length, p.proof.people],
    [0, p.proof.cost]
  ] as const
  // The evening is laid out on the real weekly meetup, so the times are the ones a parent will see on the door.
  const weekly = upcoming.find(e => /weekly/i.test(e.title))
  const at = (ms: number) => formatDate(new Date(ms), { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: TIME_ZONE }, lang)
  const start = weekly?.start.getTime() ?? 0
  const end = weekly?.end.getTime() ?? 0
  const steps = (['arrive', 'hello', 'work', 'share', 'home'] as const).map((key, i) => ({
    key,
    time: weekly ? at(start + Math.round(((end - start) * [0, 0.1, 0.2, 0.8, 1][i]) / (5 * MIN)) * 5 * MIN) : null,
    ...p.evening.steps[key]
  }))
  const day = weekly ? formatDate(weekly.start, { weekday: 'long', timeZone: TIME_ZONE }, lang) : ''
  const next = upcoming[0]
  const identity = fmt(t.common.footer.identity, { publicName: org.publicName, legalName: org.legalName, registry })
  const mail = (c: ReactNode) => <a href={`mailto:${org.email}`} className={text.link}>{c}</a>
  return (
    <>
      <PageHeader path="/parents" title={p.title} lead={p.lead} image={{ src: '/photos/weekly.jpg', video: media('weekly.mp4'), alt: '', focus: [0.5, 0.5] }} />

      <Section kicker={p.proof.label}>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {proof.map(([n, label]) => (
            <div key={label} className="min-w-0">
              <dt className="sr-only">{label}</dt>
              <dd>
                <Num className="text-[clamp(3.5rem,8vw,6.5rem)]">{n}</Num>
                <p className={`mt-3 ${text.body}`}>{label}</p>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title={p.what.title} kicker={p.what.label}>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          <div className="min-w-0">
            <p className={text.lead}>{fmt(p.what.body, { city, identity })}</p>
            <Panel className="mt-6">
              <p className="leading-relaxed text-chalk">{p.what.hacking}</p>
            </Panel>
          </div>
          <div className="min-w-0">
            <Label>{p.do.label}</Label>
            <h3 className={`mt-2 ${text.h3}`}>{p.do.title}</h3>
            <Bullets className="mt-6" items={Object.values(p.do.items)} />
          </div>
        </div>
      </Section>

      <Section title={p.evening.title} kicker={p.evening.label} lead={weekly ? fmt(p.evening.lead, { day }) : undefined}>
        <ol className="relative grid grid-cols-1 gap-8 md:grid-cols-5 md:gap-4">
          {/* The line the evening runs along, behind the steps. */}
          <span aria-hidden className="absolute inset-x-0 top-[1.1rem] hidden h-px bg-white/15 md:block" />
          {steps.map(st => (
            <li key={st.key} className="relative min-w-0">
              <span className="relative inline-block bg-basalt pe-3 font-pixel text-[13px] text-flag">{st.time ?? '\u00a0'}</span>
              <h3 className={`mt-4 ${text.h3}`}>{st.title}</h3>
              <p className={`mt-2 ${text.body}`}>{st.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title={p.gain.title} kicker={p.gain.label}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {Object.entries(p.gain.items).map(([key, g]) => (
            <Panel key={key}>
              <h3 className={text.h3}>{g.title}</h3>
              <p className={`mt-3 ${text.body}`}>{g.body}</p>
            </Panel>
          ))}
        </div>
      </Section>

      <Section title={t.common.voices}>
        <Voices city={city} />
      </Section>

      <Section>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {(['cost', 'where', 'who'] as const).map(key => {
            const f = p.facts[key]
            return (
              <Panel key={key}>
                <Label>{f.label}</Label>
                <h3 className={`mt-3 ${text.h3}`}>{f.value}</h3>
                <p className={`mt-3 ${text.body}`}>
                  {rich(
                    f.body,
                    {
                      events: c => <Link href="/events" className={text.link}>{c}</Link>,
                      clubs: c => <Link href="/clubs" className={text.link}>{c}</Link>
                    },
                    { city }
                  )}
                </p>
              </Panel>
            )
          })}
        </div>
      </Section>

      <Section title={p.people.title} kicker={p.people.label}>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          <p className={`min-w-0 ${text.lead}`}>{rich(p.people.body, { team: c => <Link href="/team" className={text.link}>{c}</Link> })}</p>
          <div className="min-w-0">
            <Label>{p.safety.label}</Label>
            <h3 className={`mt-2 ${text.h3}`}>{p.safety.title}</h3>
            <p className={`mt-4 ${text.body}`}>{p.safety.rules}</p>
            <div className="mt-4">
              <RulesList />
            </div>
            <p className={`mt-5 ${text.body}`}>
              {rich(p.safety.conduct, { conduct: c => <Link href="/conduct" className={text.link}>{c}</Link> })}
            </p>
            <p className={`mt-3 ${text.body}`}>
              {rich(p.safety.more, { safety: c => <Link href="/safety" className={text.link}>{c}</Link> })}
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <Statement title={p.visit.title}>
          <p>{p.visit.body}</p>
          <p className="mt-4 font-pixel text-[13px]">
            {next ? fmt(p.visit.next, { when: formatDate(next.start, { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', hour12: false, timeZone: TIME_ZONE }, lang), place: placeName(next.location, city) }) : p.visit.none}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/visit" className={button.onFlag}>
              {p.visit.cta}
            </Link>
            <a href={`mailto:${org.email}`} className={button.onFlagSecondary}>
              {p.visit.write}
            </a>
          </div>
        </Statement>
      </Section>

      <Section title={p.faq.title}>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div className="min-w-0 border-t border-white/[0.08]">
            {Object.values(p.faq.items).map(({ q, a }) => (
              <details key={q} className="group border-b border-white/[0.08] py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium">
                  {q}
                  <span aria-hidden className="font-pixel text-flag transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className={`mt-3 max-w-2xl ${text.body}`}>{fmt(a, { email: org.email })}</p>
              </details>
            ))}
          </div>
          <Panel as="aside" className="h-fit">
            <h3 className={text.h3}>{p.contact.title}</h3>
            <p className={`mt-3 ${text.body}`}>{rich(p.contact.body, { a: mail }, { email: org.email })}</p>
          </Panel>
        </div>
      </Section>
    </>
  )
}
