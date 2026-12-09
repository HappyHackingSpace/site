import Image from 'next/image'
import Link from 'next/link'
import { LabNav } from '@/components/lab/lab-nav'
import { Key } from '@/components/lab/shortcuts'
import { Circuit, type Chip } from '@/components/lab/circuit'
import { getLabData } from '@/lib/lab-data'
import { formatDate } from '@/lib/events'
import { relativeTime } from '@/lib/github'
import { projects } from '@/lib/projects'
import { links } from '@/lib/links'

export const metadata = { title: 'Concept: Circuit' }

export default async function CircuitConcept() {
  const d = await getLabData()
  const weekly = d.upcoming.find(e => e.slug === 'hhs-weekly') ?? d.upcoming[0]
  const workshop = d.upcoming.find(e => !e.cadence)
  const latest = d.merges.items[0]
  const top = d.topRepos[0]

  // The loop, in order: show up, do it, build, ship, teach, welcome.
  const chips: Chip[] = [
    {
      id: 'weekly',
      ref: 'U1  SHOW UP',
      title: 'HHS Weekly',
      live: weekly
        ? formatDate(weekly.start, { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
        : 'Every Tuesday, 19:00',
      href: weekly ? `/events/${weekly.slug}` : '/events',
      x: 60,
      y: 70
    },
    {
      id: 'doocracy',
      ref: 'U2  RULE #2',
      title: 'Do-ocracy',
      live: 'want it done? do it',
      href: '/rules',
      x: 490,
      y: 70
    },
    {
      id: 'build',
      ref: 'U3  BUILD',
      title: `${projects.length} open tools`,
      live: top ? `${top.name.slice(0, 18)} ${top.stars} ★` : 'vt, sindoq, gakido',
      href: '/projects',
      x: 920,
      y: 70
    },
    {
      id: 'ship',
      ref: 'U4  SHIP',
      title: `${d.merges.total} merged PRs`,
      live: latest ? `last ${relativeTime(latest.at, d.now)}, @${latest.author}`.slice(0, 28) : 'on GitHub',
      href: links.github,
      x: 920,
      y: 330
    },
    {
      id: 'teach',
      ref: 'U5  RULE #3',
      title: 'Knowing is owing',
      live: workshop ? workshop.title.slice(0, 26) : `${d.eventCount} events so far`,
      href: workshop ? `/events/${workshop.slug}` : '/events',
      x: 490,
      y: 330
    },
    {
      id: 'join',
      ref: 'U6  WELCOME',
      title: 'Newcomers',
      live: 'no experience needed',
      href: links.join,
      x: 60,
      y: 330
    }
  ]

  return (
    <>
      <LabNav />
      <main>
        <section className="mx-auto max-w-6xl px-5 pt-14">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h1 className="max-w-3xl font-serif text-[clamp(2.75rem,6.5vw,5.5rem)] leading-[0.95] tracking-[-0.02em]">
              How a hackerspace in Diyarbakır runs.
            </h1>
            <p className="max-w-xs pb-2 text-graphite">
              Six blocks, one loop, powered by rule #1. Every label is live. Hover a block, then
              follow it.
            </p>
          </div>
          <div className="mt-10 rounded-2xl border border-rule bg-white p-3 sm:p-6">
            <Circuit chips={chips} rail={{ title: 'Rule #1, be excellent to each other', href: '/rules' }} />
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
            <a href={links.join} className="rounded-full bg-ink px-5 py-2.5 font-medium text-paper">
              Join the community
              <Key>J</Key>
            </a>
            <Link href="/events" className="text-graphite hover:text-ink">
              See every event
              <Key>E</Key>
            </Link>
            <Link href="/projects" className="text-graphite hover:text-ink">
              Browse the tools
              <Key>P</Key>
            </Link>
          </div>
        </section>

        <section className="mx-auto mt-28 grid max-w-6xl gap-4 px-5 md:grid-cols-[2fr_1fr_1fr]">
          <figure className="md:row-span-2">
            <Image
              src="/photos/hhs16.jpg"
              alt="The community together for a group photo at a hackathon"
              width={1200}
              height={900}
              className="h-full w-full rounded-2xl object-cover"
            />
          </figure>
          {['/photos/hhs7.jpg', '/photos/hhs10.jpg', '/photos/hhs9.jpg', '/photos/hhs.jpg'].map(src => (
            <Image
              key={src}
              src={src}
              alt=""
              width={600}
              height={450}
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
          ))}
        </section>
      </main>
    </>
  )
}
