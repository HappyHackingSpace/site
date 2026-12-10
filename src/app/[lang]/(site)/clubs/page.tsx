import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from '@/i18n/link'
import { fmt, rich } from '@/i18n/rich'
import { getT } from '@/i18n/server'
import { PageHeader } from '@/components/page-header'
import { Photo } from '@/components/photo'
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
  <a href={`mailto:${org.email}`} className="text-white underline decoration-flag underline-offset-4">
    {chunk}
  </a>
)

export default async function ClubsPage() {
  const [{ t, city }, events] = await Promise.all([getT(), getEvents()])
  const c = t.clubs
  return (
    <>
      <PageHeader path="/clubs" title={c.title} lead={fmt(c.lead, { city })}>
        <a href="#start" className="inline-block rounded-full bg-flag px-5 py-2.5 font-pixel text-[12px] text-basalt hover:bg-white">
          {c.startCta}
        </a>
      </PageHeader>

      {clubs.map(club => (
        <ClubSection key={club.id} club={club} events={clubEvents(club, events)} />
      ))}

      <HighSchools />

      <section id="start" className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-24">
        <h2 className="text-2xl font-semibold tracking-tight">{c.start.title}</h2>
        <p className="mt-2 max-w-xl text-dust">{c.start.lead}</p>
        <ol className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 md:grid-cols-4">
          {steps.map((key, i) => (
            <li key={key} className="bg-basalt p-6">
              <span className="font-dot text-5xl font-black text-flag">{i + 1}</span>
              <h3 className="mt-4 text-xl font-semibold tracking-tight">{c.start.steps[key].title}</h3>
              <p className="mt-2 text-dust">{rich(c.start.steps[key].body, { a: mail }, { email: org.email })}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 pt-20 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">{c.rules.title}</h2>
          <p className="mt-2 max-w-xl text-dust">{c.rules.lead}</p>
          <ol className="mt-6 space-y-4">
            {localRules(t).map(r => (
              <li key={r.number}>
                <Link href={r.href} className="group flex gap-4">
                  <span className="font-dot text-3xl font-black leading-none text-flag">{r.number}</span>
                  <span className="text-lg font-medium group-hover:text-flag">{r.title}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">{c.offer.title}</h2>
          <ul className="mt-6 space-y-3 text-lg leading-snug">
            {offers.map(key => (
              <li key={key} className="flex gap-3">
                <span className="font-pixel text-flag" aria-hidden>
                  +
                </span>
                <span>
                  {rich(c.offer.items[key], {
                    a: chunk => (
                      <Link href="/stickers" className="underline decoration-flag underline-offset-4 hover:text-flag">
                        {chunk}
                      </Link>
                    )
                  })}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-md text-sm text-ash">{c.offer.not}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-24">
        <h2 className="font-dot text-4xl font-black text-flag">{c.close.title}</h2>
        <p className="mt-3 max-w-xl text-lg text-dust">{rich(c.close.body, { a: mail }, { email: org.email })}</p>
      </section>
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
    <section id={club.id} className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-20">
      <div className="grid grid-cols-1 gap-10 border-t border-white/10 pt-10 md:grid-cols-[18rem_1fr]">
        <div>
          <p className="font-pixel text-[12px] text-ash">~/clubs/{club.id}</p>
          <h2 className="mt-3 font-dot text-5xl font-black leading-none text-flag">{club.name}</h2>
          <dl className="mt-6 space-y-2">
            {meta.map(([label, value]) => (
              <div key={label} className="flex gap-3">
                <dt className="w-24 shrink-0 font-pixel text-[11px] leading-6 text-ash">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="space-y-10">
          {people.length > 0 ? (
            <div>
              <h3 className="flex items-baseline gap-3 font-pixel text-[12px] text-ash">
                {c.labels.people}
                <span className="text-flag">{people.length}</span>
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
                {people.map(m => (
                  <li key={m.name}>
                    <Photo src={m.avatar} alt={m.name} sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 50vw" className="aspect-[4/5]" />
                    <p className="mt-3 font-medium leading-tight">{m.name}</p>
                    <p className="mt-0.5 text-sm leading-snug text-flag/80">{m.role}</p>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="flex items-center gap-5 rounded-xl border border-dashed border-white/15 p-6">
              {/* No leads yet: the same glider that marks an empty seat on the team page. */}
              <svg viewBox="0 0 3 3" className="size-16 shrink-0 rounded-full border border-dashed border-white/15 p-4 text-shade" aria-hidden>
                {[[1, 0], [2, 1], [0, 2], [1, 2], [2, 2]].map(([x, y]) => (
                  <rect key={`${x}${y}`} x={x} y={y} width="0.86" height="0.86" fill="currentColor" />
                ))}
              </svg>
              <div>
                <p className="text-lg font-medium">{c.soon.title}</p>
                <p className="mt-1 text-dust">{rich(c.soon.body, { a: mail })}</p>
              </div>
            </div>
          )}

          <div>
            <h3 className="flex items-baseline gap-3 font-pixel text-[12px] text-ash">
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
              <p className="mt-4 text-dust">{c.noEvents}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

async function HighSchools() {
  const { t } = await getT()
  const c = t.clubs.highSchool
  const lead = highSchoolLeads[0]
  return (
    <section className="mx-auto max-w-7xl px-5 pt-20">
      <div className="flex flex-col gap-6 rounded-xl border border-white/10 p-6 sm:flex-row sm:items-center">
        {lead && <Photo src={lead.avatar} alt={lead.name} sizes="96px" className="size-20 shrink-0 rounded-full" />}
        <div>
          <h2 className="text-xl font-semibold tracking-tight">{c.title}</h2>
          <p className="mt-2 max-w-2xl text-dust">
            {c.body} {lead && fmt(c.ledBy, { name: lead.name })}
          </p>
        </div>
      </div>
    </section>
  )
}
