import type { Metadata } from 'next'
import Link from '@/i18n/link'
import { getT } from '@/i18n/server'
import { fmt } from '@/i18n/rich'
import { EventSearch } from '@/components/events/event-search'
import { Suspense } from 'react'
import { ArchiveMap, type ArchiveEvent } from '@/components/events/archive-map'
import { DepartureBoard } from '@/components/home/departure-board'
import { PageHeader } from '@/components/page-header'
import type { Dict } from '@/i18n/dict/en'
import type { Locale } from '@/i18n/locales'
import { currentTime, formatDate, getPast, getUpcoming, TIME_ZONE, type HHSEvent } from '@/lib/events'

export async function generateMetadata(): Promise<Metadata> {
  const { t, city } = await getT()
  return { title: t.events.index.title, description: fmt(t.events.index.metaDescription, { city }) }
}

const DAY = 24 * 3600_000
const localDay = (t: number) => Date.parse(new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE }).format(t))

// Week of the year in local event time, 0 to 52.
function week(d: Date) {
  const day = localDay(d.getTime())
  const jan1 = Date.UTC(new Date(day).getUTCFullYear(), 0, 1)
  return Math.min(52, Math.floor((day - jan1) / (7 * DAY)))
}

export default function EventsPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <Events />
    </Suspense>
  )
}

async function Events() {
  const [upcoming, past, now, { t, lang, city }] = await Promise.all([getUpcoming(), getPast(), currentTime(), getT()])
  const tx = t.events.index
  const first = past.at(-1)
  const status = (d: Date) => {
    const diff = Math.round((localDay(d.getTime()) - localDay(now)) / DAY)
    return diff === 0 ? tx.status.today : diff === 1 ? tx.status.tomorrow : fmt(tx.status.inDays, { n: diff })
  }
  const archive: ArchiveEvent[] = past.map(e => ({
    slug: e.slug,
    title: e.title,
    date: formatDate(e.start, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }, lang),
    place: e.location,
    // Parsed back into a number, so it stays in Latin digits whatever the language.
    year: Number(formatDate(e.start, { year: 'numeric' })),
    week: week(e.start),
    photo: e.photo
  }))
  const years = [...new Set(archive.map(e => e.year))]

  return (
    <>
      <PageHeader
        path="/events"
        title={tx.title}
        lead={fmt(tx.lead, {
          count: past.length + upcoming.length,
          since: first ? formatDate(first.start, { month: 'long', year: 'numeric' }, lang) : '2022',
          city
        })}
      >
        <a href="/events.ics" className="rounded-full border border-white/20 px-4 py-2 font-pixel text-[12px] hover:border-flag hover:text-flag">
          {tx.subscribe}
        </a>
      </PageHeader>

      <section className="mx-auto max-w-7xl px-5 pt-16">
        <h2 className="text-2xl font-semibold tracking-tight">{tx.departing}</h2>
        <div className="mt-6">
          <DepartureBoard
            rows={upcoming.slice(0, 8).map(e => ({
              day: formatDate(e.start, { weekday: 'short', day: '2-digit' }, lang),
              time: formatDate(e.start, { hour: '2-digit', minute: '2-digit' }, lang),
              title: e.title,
              place: e.location,
              status: status(e.start),
              soon: Math.round((localDay(e.start.getTime()) - localDay(now)) / DAY) <= 1,
              href: `/events/${e.slug}`
            }))}
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-24">
        <h2 className="text-2xl font-semibold tracking-tight">{tx.archiveTitle}</h2>
        <p className="mt-2 max-w-xl text-dust">{tx.archiveLead}</p>
        <div className="mt-8">
          <ArchiveMap events={archive} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-24">
        <EventSearch />
        <nav aria-label={tx.years} className="mt-10 flex flex-wrap gap-2 font-pixel text-[12px]">
          {years.map(y => (
            <a key={y} href={`#y${y}`} className="rounded-full border border-white/15 px-3 py-1 hover:border-flag hover:text-flag">
              {y}
            </a>
          ))}
        </nav>
        {years.map(y => (
          <YearList key={y} year={y} events={past.filter(e => Number(formatDate(e.start, { year: 'numeric' })) === y)} t={tx.year} lang={lang} />
        ))}
      </section>
    </>
  )
}

// Series titles carry an issue number ("Kod Buluşması #12"); without it they group.
const seriesKey = (title: string) => title.replace(/\s*[#№]\s*\d+\s*$/u, '').replace(/\s*\|\s*\d+\s*$/, '').trim().toLowerCase()

function YearList({ year, events, t, lang }: { year: number; events: HHSEvent[]; t: Dict['events']['index']['year']; lang: Locale }) {
  const groups = new Map<string, HHSEvent[]>()
  for (const e of events) groups.set(seriesKey(e.title), [...(groups.get(seriesKey(e.title)) ?? []), e])
  const series = [...groups.values()].filter(g => g.length >= 3).sort((a, b) => b.length - a.length)
  const inSeries = new Set(series.flat().map(e => e.slug))
  const oneOffs = events.filter(e => !inSeries.has(e.slug))
  return (
    <div id={`y${year}`} className="mt-14 scroll-mt-24">
      <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
        <h3 className="font-dot text-5xl font-black text-flag">{year}</h3>
        <p className="font-pixel text-[12px] text-ash">
          {fmt(series.length > 0 ? t.summaryWithSeries : t.summary, {
            events: fmt(events.length === 1 ? t.eventsOne : t.eventsOther, { n: events.length }),
            oneOffs: fmt(t.oneOffs, { n: oneOffs.length }),
            series: fmt(t.series, { n: series.length })
          })}
        </p>
      </div>
      {series.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {series.map(g => (
            <li key={g[0].slug}>
              <details className="group rounded-lg border border-white/10 open:w-full open:border-flag/40">
                <summary className="flex cursor-pointer list-none items-baseline gap-3 px-3 py-2 [&::-webkit-details-marker]:hidden">
                  <span className="font-dot text-xl font-black text-flag">{g.length}×</span>
                  <span className="group-open:text-flag">{g[0].title.replace(/\s*[#№]\s*\d+\s*$/u, '')}</span>
                </summary>
                <ul className="flex flex-wrap gap-x-4 gap-y-1 px-3 pb-3 font-pixel text-[12px] text-ash">
                  {g.map(e => (
                    <li key={e.slug}>
                      <Link href={`/events/${e.slug}`} className="hover:text-flag">
                        {formatDate(e.start, { day: '2-digit', month: 'short' }, lang)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            </li>
          ))}
        </ul>
      )}
      <ul className="mt-6 grid grid-cols-1 border-t border-white/[0.08] md:grid-cols-2 md:gap-x-10">
        {oneOffs.map(e => (
          <li key={e.slug} className="border-b border-white/[0.08]">
            <Link href={`/events/${e.slug}`} className="group grid grid-cols-[5.5rem_1fr] items-baseline gap-4 py-3">
              <span className="font-pixel text-[12px] text-ash">{formatDate(e.start, { day: '2-digit', month: 'short' }, lang)}</span>
              <span>
                <span className="group-hover:text-flag">{e.title}</span>
                <span className="block text-sm text-ash">{e.location}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
