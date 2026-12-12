import { flag } from '@/lib/flags'
import { getDoor } from '@/lib/door'
import { links } from '@/lib/links'
import { org } from '@/lib/organization'

// SpaceAPI v15 (https://spaceapi.io). `state` is only sent when the door report
// is fresh; an absent state is valid, a stale one would mislead.
export async function GET() {
  const door = await getDoor()
  const state =
    door.state !== 'unknown' && !door.stale
      ? { open: door.state === 'open', ...(door.since ? { lastchange: Math.floor(door.since / 1000) } : {}) }
      : undefined
  return Response.json(
    {
      api_compatibility: ['15'],
      ...(state ? { state } : {}),
      space: org.publicName,
      logo: 'https://happyhacking.space/flag.svg',
      url: org.url,
      location: {
        address: org.address.lines.join(', '),
        lat: 37.9144,
        lon: 40.2306,
        timezone: 'Europe/Istanbul',
        country_code: org.address.countryCode
      },
      contact: {
        email: org.email,
        twitter: '@happyhackings'
      },
      feeds: {
        calendar: { type: 'ical', url: 'https://happyhacking.space/events.ics' }
      },
      links: [
        { name: 'GitHub', url: links.github },
        { name: 'Join', url: links.join }
      ]
    },
    // x-hhs-flag is part of the site's capture-the-flag.
    { headers: { 'access-control-allow-origin': '*', 'x-hhs-flag': flag(3) } }
  )
}
