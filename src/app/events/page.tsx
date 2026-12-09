import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { EventRow } from '@/components/event-row'
import { formatDate, getPast, getUpcoming, type HHSEvent } from '@/lib/events'

export const metadata: Metadata = {
  title: 'Events',
  description: 'Meetups, workshops and talks at Happy Hacking Space in Diyarbakır and online.'
}

function byYear(events: HHSEvent[]) {
  const groups = new Map<string, HHSEvent[]>()
  for (const e of events) {
    const y = formatDate(e.start, { year: 'numeric' })
    groups.set(y, [...(groups.get(y) ?? []), e])
  }
  return [...groups]
}

export default async function EventsPage() {
  const [upcoming, past] = await Promise.all([getUpcoming(), getPast()])
  return (
    <>
      <PageHeader
        title="Events"
        lead="Every Tuesday at 19:00 since 2022, plus workshops, talks and screenings. All free, all open. Times are Diyarbakır time (UTC+3)."
      />
      <section className="mx-auto max-w-6xl px-5 pt-16">
        <h2 className="mb-6 text-xl font-semibold">Upcoming</h2>
        <ul className="border-b border-seam">
          {upcoming.map(e => (
            <EventRow key={e.slug} event={e} />
          ))}
        </ul>
      </section>
      <section className="mx-auto max-w-6xl px-5 pt-24">
        <h2 className="text-xl font-semibold">Archive</h2>
        <p className="mt-2 text-dust">{past.length} events and counting.</p>
        {byYear(past).map(([year, events]) => (
          <div key={year} className="mt-12">
            <h3 className="mb-2 font-pixel text-sm text-flag">{year}</h3>
            <ul className="border-b border-seam">
              {events.map(e => (
                <EventRow key={e.slug} event={e} />
              ))}
            </ul>
          </div>
        ))}
      </section>
    </>
  )
}
