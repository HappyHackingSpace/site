import Link from 'next/link'
import { formatDate, type HHSEvent } from '@/lib/events'

export function EventRow({ event }: { event: HHSEvent }) {
  return (
    <li>
      <Link
        href={`/events/${event.slug}`}
        className="group grid grid-cols-[4.5rem_1fr] items-baseline gap-x-6 gap-y-1 border-t border-seam py-5 sm:grid-cols-[7rem_1fr_auto]"
      >
        <time
          dateTime={event.start.toISOString()}
          className="row-span-2 font-pixel text-sm leading-tight text-dust sm:row-span-1"
        >
          <span className="block text-2xl text-mortar">
            {formatDate(event.start, { day: '2-digit' })}
          </span>
          {formatDate(event.start, { month: 'short', weekday: 'short' })}
        </time>
        <span className="text-lg font-medium tracking-tight transition-colors group-hover:text-flag">
          {event.title}
        </span>
        <span className="text-sm text-dust sm:text-right">
          {formatDate(event.start, { hour: '2-digit', minute: '2-digit' })}
          {', '}
          {event.location}
          {event.cadence && <span className="block text-xs">{event.cadence}</span>}
        </span>
      </Link>
    </li>
  )
}
