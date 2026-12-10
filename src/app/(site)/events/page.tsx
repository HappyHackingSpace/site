import type { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'
import { ArchiveMap, type ArchiveEvent } from '@/components/events/archive-map'
import { DepartureBoard } from '@/components/home/departure-board'
import { PageHeader } from '@/components/page-header'
import { currentTime, formatDate, getPast, getUpcoming, TIME_ZONE, type HHSEvent } from '@/lib/events'

export const metadata: Metadata = {
  title: 'Events',
  description: 'Meetups, workshops and talks at Happy Hacking Space in Diyarbakır and online.'
}

const DAY = 24 * 3600_000
const localDay = (t: number) => Date.parse(new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE }).format(t))

// Week of the year in Diyarbakır time, 0 to 52.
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
  const [upcoming, past, now] = await Promise.all([getUpcoming(), getPast(), currentTime()])
  const first = past.at(-1)
  const status = (d: Date) => {
    const diff = Math.round((localDay(d.getTime()) - localDay(now)) / DAY)
    return diff === 0 ? 'today' : diff === 1 ? 'tomorrow' : `in ${diff} days`
  }
  const archive: ArchiveEvent[] = past.map(e => ({
    slug: e.slug,
    title: e.title,
    date: formatDate(e.start, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }),
    place: e.location,
    year: Number(formatDate(e.start, { year: 'numeric' })),
    week: week(e.start),
    photo: e.photo
  }))
  const years = [...new Set(archive.map(e => e.year))]

  return (
    <>
      <PageHeader
        path="/events"
        title="Events"
        lead={`${past.length + upcoming.length} events since ${first ? formatDate(first.start, { month: 'long', year: 'numeric' }) : '2022'}. All free, all open. Times are Diyarbakır time, UTC+3.`}
      >
        <a href="/events.ics" className="rounded-full border border-white/20 px-4 py-2 font-pixel text-[12px] hover:border-flag hover:text-flag">
          + subscribe in your calendar
        </a>
      </PageHeader>

      <section className="mx-auto max-w-7xl px-5 pt-16">
        <h2 className="text-2xl font-semibold tracking-tight">Departing soon</h2>
        <div className="mt-6">
          <DepartureBoard
            rows={upcoming.slice(0, 8).map(e => ({
              day: formatDate(e.start, { weekday: 'short', day: '2-digit' }),
              time: formatDate(e.start, { hour: '2-digit', minute: '2-digit' }),
              title: e.title,
              place: e.location,
              status: status(e.start),
              href: `/events/${e.slug}`
            }))}
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-24">
        <h2 className="text-2xl font-semibold tracking-tight">Every event we have run</h2>
        <p className="mt-2 max-w-xl text-[#a9a59d]">One row per year, one cell per week. Brighter cells had more than one event.</p>
        <div className="mt-8">
          <ArchiveMap events={archive} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-24">
        <nav aria-label="Years" className="flex flex-wrap gap-2 font-pixel text-[12px]">
          {years.map(y => (
            <a key={y} href={`#y${y}`} className="rounded-full border border-white/15 px-3 py-1 hover:border-flag hover:text-flag">
              {y}
            </a>
          ))}
        </nav>
        {years.map(y => (
          <YearList key={y} year={y} events={past.filter(e => Number(formatDate(e.start, { year: 'numeric' })) === y)} />
        ))}
      </section>
    </>
  )
}

function YearList({ year, events }: { year: number; events: HHSEvent[] }) {
  return (
    <div id={`y${year}`} className="mt-14 scroll-mt-24">
      <h3 className="font-dot text-5xl font-black text-flag">{year}</h3>
      <ul className="mt-4 grid border-t border-white/[0.08] md:grid-cols-2 md:gap-x-10">
        {events.map(e => (
          <li key={e.slug} className="border-b border-white/[0.08]">
            <Link href={`/events/${e.slug}`} className="group grid grid-cols-[5.5rem_1fr] items-baseline gap-4 py-3">
              <span className="font-pixel text-[12px] text-[#7d7a74]">{formatDate(e.start, { day: '2-digit', month: 'short' })}</span>
              <span>
                <span className="group-hover:text-flag">{e.title}</span>
                <span className="block text-sm text-[#7d7a74]">{e.location}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
