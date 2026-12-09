import type { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'
import { PageHeader } from '@/components/page-header'
import { formatDate, getPast } from '@/lib/events'
import { links } from '@/lib/links'

export const metadata: Metadata = { title: 'Live', description: 'The Happy Hacking Space live stream and recordings.' }

const youtubeId = (url: string) => url.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/)?.[1]

export default function LivePage() {
  return (
    <>
      <PageHeader path="/live" title="On air" lead="When something happens in the space, we stream it. When it is over, it stays here." />
      <section className="mx-auto max-w-7xl px-5 pt-16">
        <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
          <iframe
            src="https://player.kick.com/happyhackingspace?muted=true"
            title="Happy Hacking Space live stream"
            allowFullScreen
            className="aspect-video w-full"
          />
        </div>
        <p className="mt-3 font-pixel text-[11px] text-[#7d7a74]">If the player is dark, we are not live. The next event is on the departure board.</p>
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
            <Link href={`/events/${e.slug}`} className="mt-3 block font-medium hover:text-flag">{e.title}</Link>
            <p className="font-pixel text-[11px] text-[#7d7a74]">{formatDate(e.start, { day: 'numeric', month: 'long', year: 'numeric' })}</p>
          </li>
        ))}
      </ul>
      <p className="mt-8 max-w-xl text-[#a9a59d]">
        More talks are on the community&rsquo;s channel. <a href={links.youtube} className="text-white underline decoration-flag underline-offset-4">Subscribe on YouTube</a> to
        hear when the next one goes up.
      </p>
    </section>
  )
}
