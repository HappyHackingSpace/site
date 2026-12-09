import { getUpcoming, plainText } from '@/lib/events'

const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
// RFC 5545 text escaping and 75-octet line folding.
const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n')
const fold = (line: string) => line.match(/.{1,74}/g)!.join('\r\n ')

// `?event=<slug>` narrows the feed to one event, for an "add to calendar" link.
export async function GET(req: Request) {
  const only = new URL(req.url).searchParams.get('event')
  const events = (await getUpcoming()).filter(e => !only || e.slug === only)
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Happy Hacking Space//Events//EN',
    'X-WR-CALNAME:Happy Hacking Space',
    ...events.flatMap(e => [
      'BEGIN:VEVENT',
      `UID:${e.slug}-${stamp(e.start)}@happyhacking.space`,
      `DTSTAMP:${stamp(e.start)}`,
      `DTSTART:${stamp(e.start)}`,
      `DTEND:${stamp(e.end)}`,
      `SUMMARY:${esc(e.title)}`,
      `LOCATION:${esc(e.location)}`,
      `DESCRIPTION:${esc(plainText(e.body).slice(0, 500))}`,
      `URL:https://happyhacking.space/events/${e.slug}`,
      'END:VEVENT'
    ]),
    'END:VCALENDAR'
  ]
  return new Response(lines.map(fold).join('\r\n'), { headers: { 'content-type': 'text/calendar; charset=utf-8' } })
}
