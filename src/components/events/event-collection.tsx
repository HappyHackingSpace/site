import Link from '@/i18n/link'
import { Photo } from '@/components/photo'
import { Label, Panel, Section, text } from '@/components/ui'
import { formatDate, getPast, getUpcoming, type HHSEvent } from '@/lib/events'
import { getT } from '@/i18n/server'
import { placeName } from '@/lib/places'
import type { Locale } from '@/i18n/locales'

/** A filtered view of the events archive: upcoming first, then the past ones with their photos. */
export async function EventCollection({ match, empty }: { match: RegExp; empty: string }) {
  const [upcoming, past, { t, lang, city }] = await Promise.all([getUpcoming(), getPast(), getT()])
  const next = upcoming.filter(e => match.test(e.title))
  const done = past.filter(e => match.test(e.title))
  return (
    <>
      <Section title={t.events.collection.comingUp}>
        {next.length ? (
          <ul className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2">
            {next.map(e => (
              <Card key={e.slug} e={e} lang={lang} city={city} />
            ))}
          </ul>
        ) : (
          <Panel dashed>
            <p className={`max-w-xl ${text.body}`}>{empty}</p>
          </Panel>
        )}
      </Section>
      <Section title={t.events.collection.past} count={done.length}>
        <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {done.map(e => (
            <Card key={e.slug} e={e} lang={lang} city={city} />
          ))}
        </ul>
      </Section>
    </>
  )
}

function Card({ e, lang, city }: { e: HHSEvent; lang: Locale; city: string }) {
  return (
    <li>
      <Link href={`/events/${e.slug}`} className="group block">
        {e.photo ? (
          <Photo src={e.photo} alt="" className="aspect-video w-full" sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" />
        ) : (
          <div className="aspect-video w-full rounded-lg border border-dashed border-white/15" />
        )}
        <Label className="mt-3">{formatDate(e.start, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }, lang)}</Label>
        <p className="mt-1 text-lg font-medium leading-snug group-hover:text-flag">{e.title}</p>
        <p className="text-sm text-ash">{placeName(e.location, city)}</p>
      </Link>
    </li>
  )
}
