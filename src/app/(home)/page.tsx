import Image from 'next/image'
import Link from 'next/link'
import { Suspense } from 'react'
import { ActivityGrid } from '@/components/home/activity-grid'
import { DepartureBoard, type Departure } from '@/components/home/departure-board'
import { DitherPhoto } from '@/components/home/dither-photo'
import { HomeNav } from '@/components/home/home-nav'
import { PegDrum } from '@/components/home/peg-drum'
import { ToolCard } from '@/components/home/tool-card'
import { CopyCommand } from '@/components/copy-command'
import { EasterEggs } from '@/components/easter-eggs'
import { Glider } from '@/components/glider'
import { LifeField } from '@/components/life/life-field'
import { Terminal, TerminalButton } from '@/components/terminal/terminal'
import { formatDate, TIME_ZONE } from '@/lib/events'
import { getMergeDays, relativeTime } from '@/lib/github'
import { getLabData } from '@/lib/lab-data'
import { links } from '@/lib/links'
import { org, registry } from '@/lib/organization'
import { projects, skillsInstall, skillsRepo } from '@/lib/projects'
import { rules } from '@/lib/rules'

const DAY = 24 * 3600_000
const WEEKS = 52

const h2 = 'text-[clamp(2rem,4.2vw,3.5rem)] font-semibold leading-[1] tracking-[-0.04em] text-balance'
const muted = 'text-[#a9a59d]'
const localDay = (t: number) => Date.parse(new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE }).format(t))

export default function Home() {
  return (
    <div className="bg-[#0a0a0b] text-[#efe9dc]">
      <Suspense fallback={<section className="h-[100svh] min-h-[680px]" />}>
        <Page />
      </Suspense>
    </div>
  )
}

async function Page() {
  const { upcoming, now, eventCount, firstYear, merges, stars } = await getLabData()
  const mergeDays = await getMergeDays(new Date(now - WEEKS * 7 * DAY).toISOString().slice(0, 10))
  const next = upcoming[0]
  const latest = merges.items[0]

  const status = (d: Date) => {
    const diff = Math.round((localDay(d.getTime()) - localDay(now)) / DAY)
    return diff === 0 ? 'today' : diff === 1 ? 'tomorrow' : `in ${diff} days`
  }
  const departures: Departure[] = upcoming.slice(0, 6).map(e => ({
    day: formatDate(e.start, { weekday: 'short', day: '2-digit' }),
    time: formatDate(e.start, { hour: '2-digit', minute: '2-digit' }),
    title: e.title,
    place: e.location,
    status: status(e.start),
    href: `/events/${e.slug}`
  }))

  const terminalData = {
    events: upcoming.slice(0, 6).map(e => ({
      title: e.title,
      when: formatDate(e.start, { weekday: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
      place: e.location,
      href: `/events/${e.slug}`
    })),
    tools: projects.map(p => ({ name: p.name, meaning: p.meaning, summary: p.summary, repo: p.repo, install: p.install })),
    rules: rules.map(r => ({ number: r.number, title: r.title, body: r.body })),
    join: links.join,
    github: links.github,
    eventCount,
    mergeCount: merges.total
  }

  return (
    <>
      <Terminal data={terminalData} />
      <EasterEggs />

      <section className="relative h-[100svh] min-h-[680px] overflow-hidden">
        <LifeField />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0a0a0b] via-[#0a0a0b]/60 to-transparent md:via-[#0a0a0b]/20" />
        <HomeNav />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 pb-12 md:pb-16">
          {next && (
            <Link href={`/events/${next.slug}`} className="pointer-events-auto inline-flex items-center gap-2 font-pixel text-[12px] text-[#a9a59d] hover:text-white">
              <span className="size-2 animate-pulse bg-flag motion-reduce:animate-none" />
              next: {next.title}, {formatDate(next.start, { weekday: 'short', hour: '2-digit', minute: '2-digit' }).toLowerCase()}, {next.location}
            </Link>
          )}
          <h1 className="mt-5 font-dot text-[clamp(4rem,13vw,11.5rem)] font-black leading-[0.82] tracking-[-0.02em] text-flag">
            happy
            <br />
            hacking.
          </h1>
          <p className="mt-7 max-w-xl text-[clamp(1.15rem,1.8vw,1.5rem)] leading-snug">
            We are hackers from in and around Mesopotamia who hack together. Open source, open doors, every week in Diyarbakır.
          </p>
          <div className="pointer-events-auto mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href={links.join} className="rounded-full bg-flag px-5 py-2.5 font-medium text-[#0a0a0b] hover:bg-white">
              Join us
            </a>
            <TerminalButton className="rounded-full border border-white/20 px-5 py-2.5 font-pixel text-[13px] hover:border-flag hover:text-flag" command="help">
              $ open the terminal <kbd className="ml-1 opacity-60">/</kbd>
            </TerminalButton>
          </div>
          <p className="mt-8 max-w-xl font-pixel text-[11px] leading-relaxed text-[#7d7a74]">
            The grid is Conway&rsquo;s Game of Life. Move across it to seed cells. The shapes flying off the flag are gliders, the hacker emblem.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-28 md:pt-40">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className={h2}>Something leaves every week.</h2>
            <p className={`mt-4 max-w-xl ${muted}`}>
              Meetups in Diyarbakır cafés, talks online, workshops anyone can teach. Pick one and show up. Nobody checks what you know.
            </p>
          </div>
          <Link href="/events" className={`text-sm ${muted} underline decoration-white/20 underline-offset-4 hover:text-white`}>
            All {eventCount} events since {firstYear}
          </Link>
        </div>
        <div className="mt-10">
          <DepartureBoard rows={departures} />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 pt-32 md:grid-cols-[0.9fr_1.1fr] md:items-center md:pt-48">
        <div>
          <p className="font-pixel text-[12px] text-flag">Amid, 1206</p>
          <h2 className={`mt-4 ${h2}`}>Someone in this city programmed a machine 820 years ago.</h2>
          <div className={`mt-6 space-y-4 text-[17px] leading-relaxed ${muted}`}>
            <p>
              Ismail al-Jazari served the Artuqid court of Diyar Bakr. In 1206, in Amid, the city now called Diyarbakır, he finished
              the <em>Book of Knowledge of Ingenious Mechanical Devices</em>: fifty machines, each with instructions to build it.
            </p>
            <p>
              One was a band of automaton musicians. Pegs on a turning drum lifted levers that played them, so moving the pegs changed
              the music. It is arguably one of the first programmable machines, and he wrote down how it worked for anyone to build.
            </p>
            <p className="text-[#efe9dc]">Move the pegs and turn the drum.</p>
          </div>
        </div>
        <PegDrum />
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-32 md:pt-48">
        <h2 className={`max-w-3xl ${h2}`}>We build the tools we wanted to learn with, in the open.</h2>
        <div className="mt-10 grid gap-8">
          <ActivityGrid days={mergeDays} end={now} weeks={WEEKS} />
          {latest && (
            <a href={latest.url} className="group block">
              <p className="font-pixel text-[11px] text-[#7d7a74]">latest merge, {relativeTime(latest.at, now)}</p>
              <p className="mt-1 text-lg leading-snug group-hover:text-flag">{latest.title}</p>
              <p className="font-pixel text-[11px] text-[#7d7a74]">
                {latest.repo} by @{latest.author}
              </p>
            </a>
          )}
        </div>

        <ul className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map(p => (
            <ToolCard
              key={p.name}
              name={p.name}
              meaning={p.meaning}
              summary={p.summary}
              repo={p.repo}
              stars={stars.get(p.repo.split('/').pop()!.toLowerCase()) ?? 0}
            />
          ))}
        </ul>
        <p className="mt-3 font-pixel text-[11px] text-[#7d7a74]">Each pattern is seeded from the tool&rsquo;s name. Hover to run it.</p>

        <div className="mt-14 grid gap-6 rounded-xl border border-white/10 p-6 md:grid-cols-[1fr_1.2fr] md:items-center md:p-8">
          <div>
            <h3 className="text-xl font-semibold tracking-tight">Your agent can use them too.</h3>
            <p className={`mt-2 ${muted}`}>
              Every tool ships as a skill for Claude Code, Codex and Gemini CLI. Machines also get{' '}
              <a href="/llms.txt" className="underline decoration-white/20 underline-offset-4 hover:text-white">llms.txt</a>,{' '}
              <a href="/events.ics" className="underline decoration-white/20 underline-offset-4 hover:text-white">events.ics</a> and{' '}
              <a href="/spaceapi.json" className="underline decoration-white/20 underline-offset-4 hover:text-white">spaceapi.json</a>.
            </p>
          </div>
          <div>
            <CopyCommand command={skillsInstall} />
            <a href={skillsRepo} className={`mt-3 inline-block text-sm ${muted} underline decoration-white/20 underline-offset-4 hover:text-white`}>
              How the skills work
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-32 md:pt-48">
        <h2 className={`max-w-3xl ${h2}`}>Three rules. Everything else is up to whoever shows up.</h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3">
          {rules.map(r => (
            <li key={r.number}>
              <a href={r.href} className="group block">
                <span className="font-dot text-6xl font-black text-flag">{r.number}</span>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight group-hover:text-flag">{r.title}</h3>
                <p className={`mt-2 text-[15px] leading-relaxed ${muted}`}>{r.body}</p>
              </a>
            </li>
          ))}
        </ol>
        <div className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-4">
          <DitherPhoto src="/photos/hhs16.jpg" alt="The community in a group photo after an event" className="col-span-2 aspect-[16/10]" />
          <DitherPhoto src="/photos/hhs8.jpg" alt="Two hackers working at a sticker-covered laptop" className="aspect-square md:aspect-auto" />
          <DitherPhoto src="/photos/hhs10.jpg" alt="A speaker pointing at a slide during a talk" className="aspect-square md:aspect-auto" />
          <DitherPhoto src="/photos/hhs9.jpg" alt="Hackers gathered around laptops at a long table" className="aspect-square" />
          <DitherPhoto src="/photos/hhs7.jpg" alt="A smiling participant holding a trophy" className="aspect-square" />
          <DitherPhoto src="/photos/hhs.jpg" alt="Students presenting their project on stage" className="col-span-2 aspect-[16/8]" />
        </div>
        <p className="mt-3 font-pixel text-[11px] text-[#7d7a74]">Hover a photo to see it as it was.</p>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-12 pt-32 md:pt-48">
        <div className="rounded-2xl bg-flag p-8 text-[#0a0a0b] md:p-14">
          <h2 className="font-dot text-[clamp(2.5rem,6vw,5.5rem)] font-black leading-[0.9]">Show up once.</h2>
          <p className="mt-5 max-w-xl text-lg">
            That is the whole application. Join the community on WhatsApp to hear about the next meetup, then come say hi. Beginners are
            the point.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={links.join} className="rounded-full bg-[#0a0a0b] px-5 py-2.5 font-medium text-white hover:bg-black/80">
              Join the community
            </a>
            <a href={links.github} className="rounded-full border border-black/25 px-5 py-2.5 font-medium hover:border-black">
              Start on GitHub
            </a>
          </div>
        </div>

        <footer className="mt-16 grid gap-10 text-sm text-[#7d7a74] md:grid-cols-[1.4fr_1fr_1fr_auto]">
          <div>
            <Image src="/flag.svg" alt="Happy Hacking Space" width={48} height={40} />
            <p className="mt-4 max-w-sm">
              {org.publicName} is the public name of {org.legalName}, a nonprofit association registered in Türkiye ({registry}).
            </p>
          </div>
          <address className="not-italic">
            {org.address.lines.map(l => (
              <span key={l} className="block">{l}</span>
            ))}
            <a href={`mailto:${org.email}`} className="mt-2 block hover:text-white">{org.email}</a>
          </address>
          <ul className="space-y-1.5">
            {[
              ['Events', '/events'],
              ['Projects', '/projects'],
              ['People', '/team'],
              ['Brand', '/brand'],
              ['About and legal', '/about']
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="hover:text-white">{label}</Link>
              </li>
            ))}
          </ul>
          <a href="http://www.catb.org/hacker-emblem/" className="group flex flex-col items-start gap-3 hover:text-white md:items-end" title="The hacker emblem">
            <Glider />
            <span className="font-pixel text-[11px]">Happy hacking.</span>
          </a>
        </footer>
      </section>
    </>
  )
}
