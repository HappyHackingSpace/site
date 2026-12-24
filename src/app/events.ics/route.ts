import { currentTime, getUpcoming, plainText } from '@/lib/events'
import { escapeText, fold, stamp, weeklyRRule } from '@/lib/ical'

// `?event=<slug>` narrows the feed to one event, for an "add to calendar" link.
export async function GET(req: Request) {
  const only = new URL(req.url).searchParams.get('event')
  const [events, now] = await Promise.all([getUpcoming(), currentTime()])
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Happy Hacking Space//Events//EN',
    'X-WR-CALNAME:Happy Hacking Space',
    ...events
      .filter(e => !only || e.slug === only)
      .flatMap(e => {
        // A weekly series is one repeating event, so subscribers see every week
        // ahead. Monthly ones move around, so only their next date is listed.
        const weekly = e.cadence === 'Weekly'
        const url = `https://happyhacking.space/events/${e.slug}`
        return [
          'BEGIN:VEVENT',
          `UID:${weekly ? e.slug : `${e.slug}-${stamp(e.start)}`}@happyhacking.space`,
          `DTSTAMP:${stamp(new Date(now))}`,
          `DTSTART:${stamp(e.start)}`,
          `DTEND:${stamp(e.end)}`,
          ...(weekly ? [weeklyRRule(e.until)] : []),
          `SUMMARY:${escapeText(e.title)}`,
          `LOCATION:${escapeText(e.location)}`,
          `DESCRIPTION:${escapeText(`${plainText(e.body)}\n\n${url}`)}`,
          `URL:${url}`,
          'END:VEVENT'
        ]
      }),
    'END:VCALENDAR'
  ]
  return new Response(lines.map(fold).join('\r\n'), { headers: { 'content-type': 'text/calendar; charset=utf-8' } })
}
