import type { Metadata } from 'next'
import { Suspense } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Markdown } from '@/components/markdown'
import { currentTime, formatDate, getEvent, getEvents, plainText } from '@/lib/events'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getEvents()).map(e => ({ slug: e.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const event = await getEvent((await params).slug)
  if (!event) return {}
  return {
    title: event.title,
    description: plainText(event.body).slice(0, 160),
    openGraph: event.photo ? { images: [event.photo] } : undefined
  }
}

// Params are URL data: reading them inside Suspense keeps one shared app shell.
export default function EventPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="mx-auto min-h-dvh max-w-6xl px-5 pt-14" />}>
      <EventDetail params={params} />
    </Suspense>
  )
}

async function EventDetail({ params }: Props) {
  const event = await getEvent((await params).slug)
  if (!event) notFound()
  const isPast = event.end.getTime() < (await currentTime())

  return (
    <article className="mx-auto max-w-6xl px-5 pt-14">
      <Link href="/events" className="text-sm text-dust hover:text-mortar">
        All events
      </Link>
      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_20rem]">
        <div>
          <h1 className="text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
            {event.title}
          </h1>
          {event.photo && (
            <Image
              src={event.photo}
              alt=""
              width={1200}
              height={630}
              className="mt-10 w-full rounded-xl border border-seam"
              priority
            />
          )}
          <div className="mt-10">
            <Markdown>{event.body}</Markdown>
          </div>
        </div>
        <aside className="h-fit space-y-6 rounded-xl border border-seam bg-wall p-6 text-sm lg:sticky lg:top-24">
          {event.isCanceled && <p className="font-medium text-flag">This event was canceled.</p>}
          <dl className="space-y-5">
            <div>
              <dt className="text-dust">When</dt>
              <dd className="mt-1 font-pixel">
                {formatDate(event.start, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                <br />
                {formatDate(event.start, { hour: '2-digit', minute: '2-digit' })} to{' '}
                {formatDate(event.end, { hour: '2-digit', minute: '2-digit' })} (UTC+3)
              </dd>
            </div>
            <div>
              <dt className="text-dust">Where</dt>
              <dd className="mt-1">{event.location}</dd>
            </div>
            {event.cadence && (
              <div>
                <dt className="text-dust">Repeats</dt>
                <dd className="mt-1">{event.cadence}</dd>
              </div>
            )}
            {event.leader && (
              <div>
                <dt className="text-dust">Hosted by</dt>
                <dd className="mt-1">
                  {event.leaderUrl ? (
                    <a href={event.leaderUrl} className="underline decoration-flag underline-offset-4">
                      {event.leader}
                    </a>
                  ) : (
                    event.leader
                  )}
                </dd>
              </div>
            )}
          </dl>
          {!isPast && !event.isCanceled && (
            <a
              href="https://join.happyhacking.space"
              className="block rounded-full bg-flag px-4 py-2.5 text-center font-medium text-basalt hover:bg-mortar"
            >
              Join the community to attend
            </a>
          )}
        </aside>
      </div>
    </article>
  )
}
