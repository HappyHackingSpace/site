import type { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'
import { ClickToLoad } from '@/components/click-to-load'
import { LiveFeed, NowBoard } from '@/components/live/live'
import { PageHeader } from '@/components/page-header'
import { formatDate, getPast } from '@/lib/events'
import { links } from '@/lib/links'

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
          <h2 className="text-2xl font-semibold tracking-tight">On air</h2>
          <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-black">
            <ClickToLoad
              src="https://player.kick.com/happyhackingspace?autoplay=true"
              title="Happy Hacking Space live stream"
              label="Load the stream"
              note="loads the Kick player, which sets its own cookies"
            />
          </div>
          <p className="mt-3 font-pixel text-[11px] text-ash">
            If the player is dark, we are not streaming. The countdown above says when the next event starts.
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
  const recorded = (await getPast()).filter(e => e.youtube && youtubeId(e.youtube))
  return (
    <section className="mx-auto max-w-7xl px-5 pt-20">
      <h2 className="text-2xl font-semibold tracking-tight">Recordings</h2>
      <ul className="mt-6 grid gap-6 md:grid-cols-2">
        {recorded.map(e => (
          <li key={e.slug}>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${youtubeId(e.youtube!)}`}
              title={e.title}
              allowFullScreen
              loading="lazy"
              className="aspect-video w-full rounded-xl border border-white/10"
            />
            <Link href={`/events/${e.slug}`} className="mt-3 block font-medium hover:text-flag">
              {e.title}
            </Link>
            <p className="font-pixel text-[11px] text-ash">
              {formatDate(e.start, {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
              })}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-8 max-w-xl text-dust">
        More talks are on the community&rsquo;s channel.{' '}
        <a href={links.youtube} className="text-white underline decoration-flag underline-offset-4">
          Subscribe on YouTube
        </a>{' '}
        to hear when the next one goes up.
      </p>
    </section>
  )
}
