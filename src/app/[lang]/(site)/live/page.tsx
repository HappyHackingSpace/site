import type { Metadata } from 'next'
import Link from '@/i18n/link'
import { Suspense } from 'react'
import { ClickToLoad } from '@/components/click-to-load'
import { LiveFeed, NowBoard, OnAirStatus } from '@/components/live/live'
import { PageHeader } from '@/components/page-header'
import { formatDate, getPast } from '@/lib/events'
import { links } from '@/lib/links'
import { getVideos } from '@/lib/youtube'
import { VideoTile } from '@/components/video-tile'

export const metadata: Metadata = {
  title: 'Live',
  description: 'The Happy Hacking Space live stream and recordings.'
}

const youtubeId = (url: string) => url.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/)?.[1]

export default function LivePage() {
  return (
    <>
      <PageHeader
        path="/live"
        title="Right now"
        lead="Everything on this page updates on its own: the door, the clock, the next event, and every push, review and merge as it lands."
      />
      <section className="mx-auto max-w-7xl px-5 pt-16">
        <NowBoard />
      </section>
      <section className="mx-auto grid max-w-7xl gap-10 px-5 pt-16 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-2xl font-semibold tracking-tight">On air</h2>
            <p className="font-pixel text-[11px]">
              <OnAirStatus />
            </p>
          </div>
          <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-black">
            <ClickToLoad
              src="https://player.kick.com/happyhackingspace?autoplay=true"
              title="Happy Hacking Space live stream"
              label="Load the stream"
              note="loads the Kick player, which sets its own cookies"
            />
          </div>
          <p className="mt-3 font-pixel text-[11px] text-ash">
            The status above is checked against Kick every 30 seconds. Off air, the countdown says when the next event starts.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">On GitHub</h2>
          <div className="mt-6">
            <LiveFeed limit={10} />
          </div>
        </div>
      </section>
      <Suspense fallback={null}>
        <Recordings />
      </Suspense>
    </>
  )
}

async function Recordings() {
  const [videos, past] = await Promise.all([getVideos(), getPast()])
  const eventOf = new Map(past.flatMap(e => (e.youtube && youtubeId(e.youtube) ? [[youtubeId(e.youtube)!, e] as const] : [])))
  // The channel feed carries the latest uploads; recordings linked from older events fill in the rest.
  const older = [...eventOf.entries()].filter(([id]) => !videos.some(v => v.id === id))
  return (
    <section className="mx-auto max-w-7xl px-5 pt-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Recordings</h2>
          <p className="mt-2 text-dust">The newest uploads from the community&rsquo;s channel, straight from its feed.</p>
        </div>
        <a href={links.youtube} className="text-sm text-dust underline decoration-flag underline-offset-4 hover:text-white">
          Subscribe on YouTube
        </a>
      </div>
      <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map(v => {
          const e = eventOf.get(v.id)
          return (
            <li key={v.id}>
              <VideoTile id={v.id} title={v.title} />
              <p className="mt-3 font-medium leading-snug">{v.title}</p>
              <p className="mt-1 font-pixel text-[11px] text-ash">
                {formatDate(new Date(v.published), { day: 'numeric', month: 'short', year: 'numeric' })}
                {v.views > 0 && `, ${v.views} views`}
                {v.short && ', short'}
              </p>
              {e && (
                <Link href={`/events/${e.slug}`} className="mt-1 inline-block text-sm text-dust hover:text-flag">
                  From {e.title}
                </Link>
              )}
            </li>
          )
        })}
        {older.map(([id, e]) => (
          <li key={id}>
            <VideoTile id={id} title={e.title} />
            <Link href={`/events/${e.slug}`} className="mt-3 block font-medium leading-snug hover:text-flag">
              {e.title}
            </Link>
            <p className="mt-1 font-pixel text-[11px] text-ash">{formatDate(e.start, { day: 'numeric', month: 'short', year: 'numeric' })}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
