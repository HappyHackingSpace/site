import { links } from '@/lib/links'
import { org } from '@/lib/organization'

// SpaceAPI v15 (https://spaceapi.io). `state` is left out until the door sensor
// publishes to the web; an absent state is valid, a guessed one would not be.
export function GET() {
  return Response.json(
    {
      api_compatibility: ['15'],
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
    { headers: { 'access-control-allow-origin': '*' } }
  )
}
