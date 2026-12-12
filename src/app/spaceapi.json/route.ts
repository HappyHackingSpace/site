import { flag } from '@/lib/flags'
import { getDoor } from '@/lib/door'
import { links } from '@/lib/links'
import { org } from '@/lib/organization'

// SpaceAPI v15 (https://spaceapi.io). A state without `open` means "unknown for
// now", which is what an old door report is; claiming open or closed from it
// would mislead directories and maps.
export async function GET() {
  const door = await getDoor()
  const lastchange = door.since ? { lastchange: Math.floor(door.since / 1000) } : {}
  const state =
    door.state !== 'unknown' && !door.stale
      ? { open: door.state === 'open', ...lastchange }
      : { message: 'No recent report from the door.', ...lastchange }
  return Response.json(
    {
      api_compatibility: ['15'],
      state,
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
        { name: 'Join (WhatsApp community)', url: links.join },
        { name: 'Discord', url: links.discord },
        { name: 'Instagram', url: links.instagram },
        { name: 'YouTube', url: links.youtube },
        { name: 'Blog', url: 'https://happyhacking.space/blog' }
      ]
    },
    // x-hhs-flag is part of the site's capture-the-flag.
    { headers: { 'access-control-allow-origin': '*', 'x-hhs-flag': flag(3) } }
  )
}
