import Link from 'next/link'
import { Suspense } from 'react'
import { Terrain, type TerrainLabel } from '@/components/home/terrain'
import { HomeNav } from '@/components/home/home-nav'
import { Sections } from '@/components/home/sections'
import { formatDate } from '@/lib/events'
import { getLabData } from '@/lib/lab-data'
import { relativeTime } from '@/lib/github'
import { links } from '@/lib/links'
import meta from '../../../public/geo/terrain.json'

export default function Home() {
  return (
    <div className="bg-[#08090b] text-[#ece8e0]">
      <section className="relative h-[100svh] min-h-[640px] overflow-hidden">
        <Suspense fallback={null}>
          <LiveTerrain />
        </Suspense>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#08090b] via-[#08090b]/70 to-transparent" />
        <HomeNav />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 pb-10 md:pb-14">
          <h1 className="max-w-4xl text-balance text-[clamp(2.5rem,6.2vw,5.75rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
            We are hackers from in and around Mesopotamia who hack together.
          </h1>
          <div className="pointer-events-auto mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={links.join} className="rounded-full bg-flag px-5 py-2.5 font-medium text-[#08090b] hover:bg-white">
              Join us
            </a>
            <Link href="/events" className="font-medium text-[#ece8e0] underline decoration-[#ece8e0]/30 underline-offset-4 hover:decoration-flag">
              See what is on this week
            </Link>
          </div>
          <p className="mt-10 max-w-xl font-pixel text-[11px] leading-[1.7] text-[#7d7a74]">
            Upper Mesopotamia, {meta.bounds.se[1].toFixed(2)}°N to {meta.bounds.nw[1].toFixed(2)}°N. Real elevation, drawn as
            ridgelines. Point anywhere to read the ground.
          </p>
        </div>
      </section>
      <Suspense fallback={null}>
        <Sections />
      </Suspense>
    </div>
  )
}

async function LiveTerrain() {
  const { upcoming, merges, now } = await getLabData()
  const next = upcoming[0]
  const merge = merges.items[0]
  const lines = [
    '37.91°N 40.23°E, Diyarbakır',
    next &&
      `next: ${next.title}, ${formatDate(next.start, { weekday: 'short', hour: '2-digit', minute: '2-digit' })}`,
    merge && `last merge ${relativeTime(merge.at, now)} by @${merge.author}`
  ].filter(Boolean) as string[]
  const labels: TerrainLabel[] = [
    { id: 'hhs', u: meta.hhs[0], v: meta.hhs[1], title: 'Happy Hacking Space', lines, primary: true }
  ]
  return <Terrain labels={labels} />
}
