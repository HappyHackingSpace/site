import type { Metadata } from 'next'
import { Suspense } from 'react'
import Link from '@/i18n/link'
import { ClickToLoad } from '@/components/click-to-load'
import { notFound } from 'next/navigation'
import { Countdown } from '@/components/live/live'
import { Markdown } from '@/components/markdown'
import { Photo } from '@/components/photo'
import { button, Label, Num, text } from '@/components/ui'
import { currentTime, formatDate, getEvent, getEvents, getPast, langOf, plainText } from '@/lib/events'
import { intlOf } from '@/i18n/locales'
import { directionsUrl, placeName } from '@/lib/places'
import { links } from '@/lib/links'
import { getT, prebuild } from '@/i18n/server'
import { fmt } from '@/i18n/rich'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return prebuild((await getEvents()).map(e => ({ slug: e.slug })))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const event = await getEvent(slug)
  if (!event) return {}
  return {
    title: event.title,
    description: plainText(event.body).slice(0, 160),
    openGraph: event.photo ? { images: [event.photo] } : undefined
  }
}

const youtubeId = (url: string) => url.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/)?.[1]

// Params are URL data: reading them inside Suspense keeps one shared app shell.
export default function EventPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <EventDetail params={params} />
    </Suspense>
  )
}

async function EventDetail({ params }: Props) {
  const { slug } = await params
  const event = await getEvent(slug)
  if (!event) notFound()
  const [now, { t, lang, city }] = await Promise.all([currentTime(), getT()])
  const tx = t.events.detail
  const isPast = event.end.getTime() < now
  const video = event.youtube ? youtubeId(event.youtube) : undefined
  // Which time this series has met: counted from the archive, this one included.
  const same = (await getPast()).filter(e => e.title === event.title && e.start <= event.start).length + (isPast ? 0 : 1)

  return (
    <article className="mx-auto max-w-7xl px-5 pt-12">
      <Link href="/events" dir="ltr" className="font-pixel text-[12px] text-ash hover:text-white">
        guest@hhs:<span className="text-flag">~/events/{event.slug.slice(0, 32)}</span>$ cd ..
      </Link>

      <header className="mt-10 grid grid-cols-1 gap-10 border-b border-white/[0.08] pb-12 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <Label>
            {fmt(isPast ? tx.departed : event.isCanceled ? tx.canceled : tx.departing, {
              day: formatDate(event.start, { weekday: 'long' }, lang).toLocaleLowerCase(intlOf(lang))
            })}
          </Label>
          <h1 className="mt-3 max-w-4xl text-[clamp(2.25rem,5.5vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
            {event.title}
            {same > 1 && (
              <Num className="ms-3 align-top text-[0.45em]">
                <span title={fmt(tx.seriesNumber, { n: same })}>#{same}</span>
              </Num>
            )}
          </h1>
        </div>
        <div className="lg:text-end">
          <Num className="block text-[clamp(3rem,8vw,6rem)]">
            {formatDate(event.start, { day: '2-digit', month: '2-digit' }, lang).replace('/', '.')}
          </Num>
          <Label className="mt-2">
            {fmt(tx.time, {
              year: formatDate(event.start, { year: 'numeric' }, lang),
              start: formatDate(event.start, { hour: '2-digit', minute: '2-digit' }, lang),
              end: formatDate(event.end, { hour: '2-digit', minute: '2-digit' }, lang),
              city
            })}
          </Label>
        </div>
      </header>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_20rem]">
        <div className="min-w-0">
          {video ? (
            <div className="overflow-hidden rounded-xl border border-white/10">
              <ClickToLoad
                src={`https://www.youtube-nocookie.com/embed/${video}?autoplay=1`}
                title={event.title}
                label={tx.recording.label}
                note={tx.recording.note}
              />
            </div>
          ) : (
            event.photo && <Photo src={event.photo} alt="" className="aspect-[1200/630] w-full" sizes="(min-width: 1024px) 60vw, 100vw" priority />
          )}
          <div className="mt-10 text-lg" lang={langOf(event.body)}>
            <Markdown>{placeName(event.body, city)}</Markdown>
          </div>
        </div>

        <aside className="h-fit space-y-6 lg:sticky lg:top-24">
          {!isPast && !event.isCanceled && <Countdown start={event.start.getTime()} end={event.end.getTime()} />}
          {event.isCanceled && <p className="font-medium text-flag">{tx.canceledNote}</p>}
          <dl className="divide-y divide-white/[0.08] border-y border-white/[0.08] text-[15px]">
            <Row label={tx.where}>
              {placeName(event.location, city)}
              {directionsUrl(event.location) && (
                <a href={directionsUrl(event.location)!} className={`ms-2 text-sm text-dust ${text.link}`}>
                  {tx.directions}
                </a>
              )}
            </Row>
            {event.cadence && <Row label={tx.repeats}>{event.cadence}</Row>}
            {event.leader && <Row label={tx.hostedBy}>{event.leader}</Row>}
          </dl>
          {!isPast && !event.isCanceled && (
            <div className="space-y-3">
              <a href={links.join} className={`${button.primary} w-full justify-center text-center`}>
                {tx.attend}
              </a>
              <a
                href={`/events.ics?event=${encodeURIComponent(event.slug)}`}
                className={`${button.secondary} w-full justify-center text-center`}
              >
                {tx.addToCalendar}
              </a>
            </div>
          )}
          {isPast && (
            <Link href="/events" className={`${button.secondary} w-full justify-center text-center`}>
              {tx.next}
            </Link>
          )}
        </aside>
      </div>
    </article>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[6rem_1fr] gap-3 py-3">
      <dt className={text.label}>{label}</dt>
      <dd className="min-w-0">{children}</dd>
    </div>
  )
}
