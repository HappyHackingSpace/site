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
import { getT } from '@/i18n/server'
import { intlOf } from '@/i18n/locales'
import { fmt } from '@/i18n/rich'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return { title: t.media.live.metaTitle, description: t.media.live.metaDescription }
}

const youtubeId = (url: string) => url.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/)?.[1]

export default async function LivePage() {
  const { t } = await getT()
  const tx = t.media.live
  return (
    <>
      <PageHeader
        path="/live"
        title={tx.title}
        lead={tx.lead}
      />
      <section className="mx-auto max-w-7xl px-5 pt-16">
        <NowBoard />
      </section>
      <section className="mx-auto grid grid-cols-1 max-w-7xl gap-10 px-5 pt-16 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-2xl font-semibold tracking-tight">{tx.onAir}</h2>
            <p className="font-pixel text-[11px]">
              <OnAirStatus />
            </p>
          </div>
          <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-black">
            <ClickToLoad
              src="https://player.kick.com/happyhackingspace?autoplay=true"
              title={tx.stream.title}
              label={tx.stream.label}
              note={tx.stream.note}
            />
          </div>
          <p className="mt-3 font-pixel text-[11px] text-ash">
            {tx.statusNote}
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">{tx.onGithub}</h2>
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
  const [videos, past, { t, lang }] = await Promise.all([getVideos(), getPast(), getT()])
  const tx = t.media.live
  const eventOf = new Map(past.flatMap(e => (e.youtube && youtubeId(e.youtube) ? [[youtubeId(e.youtube)!, e] as const] : [])))
  // The channel feed carries the latest uploads; recordings linked from older events fill in the rest.
  const older = [...eventOf.entries()].filter(([id]) => !videos.some(v => v.id === id))
  return (
    <section className="mx-auto max-w-7xl px-5 pt-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">{tx.recordings}</h2>
          <p className="mt-2 text-dust">{tx.recordingsLead}</p>
        </div>
        <a href={links.youtube} className="text-sm text-dust underline decoration-flag underline-offset-4 hover:text-white">
          {tx.subscribe}
        </a>
      </div>
      <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map(v => {
          const e = eventOf.get(v.id)
          return (
            <li key={v.id}>
              <VideoTile id={v.id} title={v.title} />
              <p className="mt-3 font-medium leading-snug">{v.title}</p>
              <p className="mt-1 font-pixel text-[11px] text-ash">
                {formatDate(new Date(v.published), { day: 'numeric', month: 'short', year: 'numeric' }, lang)}
                {v.views > 0 && `, ${fmt(v.views === 1 ? tx.viewsOne : tx.viewsOther, { n: v.views.toLocaleString(intlOf(lang)) })}`}
                {v.short && `, ${tx.short}`}
              </p>
              {e && (
                <Link href={`/events/${e.slug}`} className="mt-1 inline-block text-sm text-dust hover:text-flag">
                  {fmt(tx.from, { title: e.title })}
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
            <p className="mt-1 font-pixel text-[11px] text-ash">{formatDate(e.start, { day: 'numeric', month: 'short', year: 'numeric' }, lang)}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
