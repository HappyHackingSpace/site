import { formatDate, getEvent } from '@/lib/events'
import { og, ogSize } from '@/lib/og'
import { placeName } from '@/lib/places'

export const size = ogSize
export const contentType = 'image/png'
export const alt = 'Happy Hacking Space event'

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const e = await getEvent((await params).slug)
  if (!e) return og({ kicker: '~/events', title: 'Events' })
  return og({
    kicker: formatDate(e.start, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
    title: e.title,
    // Share images are not per language; Amed is the city's name everywhere but Turkish.
    sub: placeName(e.location, 'Amed')
  })
}
