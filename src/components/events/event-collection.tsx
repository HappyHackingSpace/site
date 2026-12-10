import Image from 'next/image'
import Link from '@/i18n/link'
import { formatDate, getPast, getUpcoming, type HHSEvent } from '@/lib/events'
import { getT } from '@/i18n/server'
import type { Locale } from '@/i18n/locales'

/** A filtered view of the events archive: upcoming first, then the past ones with their photos. */
export async function EventCollection({ match, empty }: { match: RegExp; empty: string }) {
  const [upcoming, past, { t, lang }] = await Promise.all([getUpcoming(), getPast(), getT()])
  const next = upcoming.filter(e => match.test(e.title))
  const done = past.filter(e => match.test(e.title))
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pt-16">
        <h2 className="text-2xl font-semibold tracking-tight">{t.events.collection.comingUp}</h2>
        {next.length ? (
          <ul className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
            {next.map(e => (
              <Card key={e.slug} e={e} lang={lang} />
            ))}
          </ul>
        ) : (
          <p className="mt-4 max-w-xl text-dust">{empty}</p>
        )}
      </section>
      <section className="mx-auto max-w-7xl px-5 pt-20">
        <h2 className="text-2xl font-semibold tracking-tight">
          {t.events.collection.past} <span className="font-pixel text-[12px] font-normal text-ash">{done.length}</span>
        </h2>
        <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {done.map(e => (
            <Card key={e.slug} e={e} lang={lang} />
          ))}
        </ul>
      </section>
    </>
  )
}

function Card({ e, lang }: { e: HHSEvent; lang: Locale }) {
  return (
    <li>
      <Link href={`/events/${e.slug}`} className="group block overflow-hidden rounded-xl border border-white/10 hover:border-flag/60">
        {e.photo ? (
          <Image src={e.photo} alt="" width={640} height={360} className="aspect-video w-full object-cover opacity-90 transition group-hover:opacity-100" />
        ) : (
          <div className="aspect-video w-full bg-white/[0.03]" />
        )}
        <div className="p-5">
          <p className="font-pixel text-[11px] text-flag">{formatDate(e.start, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }, lang)}</p>
          <p className="mt-1 text-lg font-medium leading-snug group-hover:text-flag">{e.title}</p>
          <p className="text-sm text-ash">{e.location}</p>
        </div>
      </Link>
    </li>
  )
}
