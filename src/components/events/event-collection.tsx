import Image from 'next/image'
import Link from 'next/link'
import { formatDate, getPast, getUpcoming, type HHSEvent } from '@/lib/events'

/** A filtered view of the events archive: upcoming first, then the past ones with their photos. */
export async function EventCollection({ match, empty }: { match: RegExp; empty: string }) {
  const [upcoming, past] = await Promise.all([getUpcoming(), getPast()])
  const next = upcoming.filter(e => match.test(e.title))
  const done = past.filter(e => match.test(e.title))
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pt-16">
        <h2 className="text-2xl font-semibold tracking-tight">Coming up</h2>
        {next.length ? (
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {next.map(e => (
              <Card key={e.slug} e={e} />
            ))}
          </ul>
        ) : (
          <p className="mt-4 max-w-xl text-[#a9a59d]">{empty}</p>
        )}
      </section>
      <section className="mx-auto max-w-7xl px-5 pt-20">
        <h2 className="text-2xl font-semibold tracking-tight">
          Past <span className="font-pixel text-[12px] font-normal text-[#7d7a74]">{done.length}</span>
        </h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {done.map(e => (
            <Card key={e.slug} e={e} />
          ))}
        </ul>
      </section>
    </>
  )
}

function Card({ e }: { e: HHSEvent }) {
  return (
    <li>
      <Link href={`/events/${e.slug}`} className="group block overflow-hidden rounded-xl border border-white/10 hover:border-flag/60">
        {e.photo ? (
          <Image src={e.photo} alt="" width={640} height={360} className="aspect-video w-full object-cover opacity-90 transition group-hover:opacity-100" />
        ) : (
          <div className="aspect-video w-full bg-white/[0.03]" />
        )}
        <div className="p-5">
          <p className="font-pixel text-[11px] text-flag">{formatDate(e.start, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</p>
          <p className="mt-1 text-lg font-medium leading-snug group-hover:text-flag">{e.title}</p>
          <p className="text-sm text-[#7d7a74]">{e.location}</p>
        </div>
      </Link>
    </li>
  )
}
