import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from '@/i18n/link'
import { fmt, rich } from '@/i18n/rich'
import { getT } from '@/i18n/server'
import { PageHeader } from '@/components/page-header'
import { Photo } from '@/components/photo'
import { Bullets, Label, Num, Panel, Section, button, text } from '@/components/ui'
import { clubEvents, clubPeople, clubs, highSchoolLeads, type Club } from '@/lib/clubs'
import { formatDate, getEvents, type HHSEvent } from '@/lib/events'
import { org } from '@/lib/organization'
import { localRules } from '@/lib/rules'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return t.clubs.meta
}

const steps = ['friends', 'write', 'first', 'weekly'] as const
const offers = ['firstEvent', 'speakers', 'playbook', 'stickers'] as const

const mail = (chunk: ReactNode) => (
  <a href={`mailto:${org.email}`} className={text.link}>
    {chunk}
  </a>
)

export default async function ClubsPage() {
  const [{ t, city }, events] = await Promise.all([getT(), getEvents()])
  const c = t.clubs
  return (
    <>
      <PageHeader path="/clubs" title={c.title} lead={fmt(c.lead, { city })}>
        <a href="#start" className={button.primary}>
          {c.startCta}
        </a>
      </PageHeader>

      {clubs.map(club => (
        <ClubSection key={club.id} club={club} events={clubEvents(club, events)} />
      ))}

      <HighSchools />

      <Section id="start" title={c.start.title} lead={c.start.lead}>
        <ol className="grid grid-cols-1 gap-4 md:grid-cols-4">
          {steps.map((key, i) => (
            <Panel key={key} as="li">
              <Num>{i + 1}</Num>
              <h3 className={`mt-4 ${text.h3}`}>{c.start.steps[key].title}</h3>
              <p className={`mt-2 ${text.body}`}>{rich(c.start.steps[key].body, { a: mail }, { email: org.email })}</p>
            </Panel>
          ))}
        </ol>
      </Section>

      <Section title={c.rules.title} lead={c.rules.lead}>
        <ol className="space-y-4">
          {localRules(t).map(r => (
            <li key={r.number}>
              <Link href={r.href} className="group flex items-baseline gap-4">
                <Num className="text-3xl">{r.number}</Num>
                <span className="text-lg font-medium group-hover:text-flag">{r.title}</span>
              </Link>
            </li>
          ))}
        </ol>
      </Section>

      <Section title={c.offer.title}>
        <Bullets
          className="max-w-2xl"
          items={offers.map(key =>
            rich(c.offer.items[key], {
              a: chunk => (
                <Link href="/stickers" className={text.link}>
                  {chunk}
                </Link>
              )
            })
          )}
        />
        <p className="mt-6 max-w-md text-sm text-ash">{c.offer.not}</p>
      </Section>

      <Section title={c.close.title} lead={rich(c.close.body, { a: mail }, { email: org.email })} />
    </>
  )
}

async function ClubSection({ club, events }: { club: Club; events: HHSEvent[] }) {
  const { t, city, lang } = await getT()
  const c = t.clubs
  const info = c.list[club.id]
  const people = clubPeople(club)
  const meta = [
    [c.labels.university, info.university],
    [c.labels.city, fmt(info.city, { city })]
  ] as const
  return (
    <Section id={club.id} title={club.name}>
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[18rem_1fr]">
        <div>
          <Label>~/clubs/{club.id}</Label>
          <dl className="mt-4 space-y-2">
            {meta.map(([label, value]) => (
              <div key={label} className="flex gap-3">
                <dt className={`w-24 shrink-0 leading-6 ${text.label}`}>{label}</dt>
                <dd className="min-w-0">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="min-w-0 space-y-10">
          {people.length > 0 ? (
            <div>
              <h3 className={`flex items-baseline gap-3 ${text.label}`}>
                {c.labels.people}
                <span className="text-flag">{people.length}</span>
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
                {people.map(m => (
                  <li key={m.name}>
                    <Photo src={m.avatar} alt={m.name} sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 50vw" className="aspect-[4/5]" />
                    <p className="mt-3 font-medium leading-tight">{m.name}</p>
                    <p className="mt-0.5 text-sm leading-snug text-dust">{m.role}</p>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <Panel dashed className="flex items-center gap-5">
              {/* No leads yet: the same glider that marks an empty seat on the team page. */}
              <svg viewBox="0 0 3 3" className="size-16 shrink-0 rounded-full border border-dashed border-white/15 p-4 text-shade" aria-hidden>
                {[[1, 0], [2, 1], [0, 2], [1, 2], [2, 2]].map(([x, y]) => (
                  <rect key={`${x}${y}`} x={x} y={y} width="0.86" height="0.86" fill="currentColor" />
                ))}
              </svg>
              <div className="min-w-0">
                <h3 className={text.h3}>{c.soon.title}</h3>
                <p className={`mt-1 ${text.body}`}>{rich(c.soon.body, { a: mail })}</p>
              </div>
            </Panel>
          )}

          <div>
            <h3 className={`flex items-baseline gap-3 ${text.label}`}>
              {c.labels.events}
              {events.length > 0 && <span className="text-flag">{events.length}</span>}
            </h3>
            {events.length > 0 ? (
              <ul className="mt-4 divide-y divide-white/10 border-y border-white/10">
                {events.map(e => (
                  <li key={e.slug}>
                    <Link href={`/events/${e.slug}`} className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6">
                      <time dateTime={e.start.toISOString()} className="w-32 shrink-0 font-pixel text-[12px] text-flag">
                        {formatDate(e.start, { day: 'numeric', month: 'short', year: 'numeric' }, lang)}
                      </time>
                      <span className="min-w-0">
                        <span className="block font-medium group-hover:text-flag">{e.title}</span>
                        <span className="block text-sm text-ash">{e.location}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={`mt-4 ${text.body}`}>{c.noEvents}</p>
            )}
          </div>
        </div>
      </div>
    </Section>
  )
}

async function HighSchools() {
  const { t } = await getT()
  const c = t.clubs.highSchool
  const lead = highSchoolLeads[0]
  return (
    <Section>
      <Panel className="flex flex-col gap-6 sm:flex-row sm:items-center">
        {lead && <Photo src={lead.avatar} alt={lead.name} sizes="96px" className="size-20 shrink-0 rounded-full" />}
        <div className="min-w-0">
          <h2 className={text.h3}>{c.title}</h2>
          <p className={`mt-2 max-w-2xl ${text.body}`}>
            {c.body} {lead && fmt(c.ledBy, { name: lead.name })}
          </p>
        </div>
      </Panel>
    </Section>
  )
}
