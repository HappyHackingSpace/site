import Link from 'next/link'
import { Suspense } from 'react'
import { ActivityGrid } from '@/components/home/activity-grid'
import { DepartureBoard, type Departure } from '@/components/home/departure-board'
import { DitherPhoto } from '@/components/home/dither-photo'
import { PegDrum } from '@/components/home/peg-drum'
import { ToolCard } from '@/components/home/tool-card'
import { RuleScene } from '@/components/fox/rule-scenes'
import { CopyCommand } from '@/components/copy-command'
import { Spacetime } from '@/components/spacetime/spacetime-lazy'
import { PATTERNS } from '@/lib/spacetime-sim'
import { getSpacetime } from '@/lib/spacetime'
import { LiveFeed, LiveLine, StarCount } from '@/components/live/live'
import { TerminalButton } from '@/components/terminal/terminal'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteNav } from '@/components/site/site-nav'
import { getPosts } from '@/lib/content'
import { eventKinds, formatDate, getPast, TIME_ZONE } from '@/lib/events'
import { getMergeDays } from '@/lib/github'
import { getLabData } from '@/lib/lab-data'
import { links, mcpInstall } from '@/lib/links'
import { projects, skillsInstall, skillsRepo } from '@/lib/projects'
import { rules } from '@/lib/rules'

const DAY = 24 * 3600_000
const WEEKS = 52

const h2 = 'text-[clamp(2rem,4.2vw,3.5rem)] font-semibold leading-[1] tracking-[-0.04em] text-balance'
const muted = 'text-dust'
const localDay = (t: number) => Date.parse(new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE }).format(t))

export default function Home() {
  return (
    <>
      <main id="main" className="bg-basalt text-mortar">
        <Suspense fallback={<section className="h-[100svh] min-h-[680px]" />}>
          <Page />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  )
}

async function Page() {
  const [{ upcoming, now, eventCount, firstYear, stars }, weeks] = await Promise.all([getLabData(), getSpacetime()])
  const mergeTotal = weeks.reduce((a, w) => a + w.seeds.filter(s => s.kind === 'merge').length, 0)
  const mergeDays = await getMergeDays(new Date(now - WEEKS * 7 * DAY).toISOString().slice(0, 10))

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

  return (
    <>
      <section className="relative h-[100svh] min-h-[680px] overflow-hidden">
        <Spacetime weeks={weeks} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-basalt from-45% via-basalt/50 to-transparent md:bg-gradient-to-r md:from-basalt md:from-0% md:via-basalt/10 md:to-transparent" />
        <SiteNav variant="overlay" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 pb-12 md:pb-16">
          <div className="pointer-events-auto min-h-5">
            <LiveLine />
          </div>
          <h1 className="mt-5 font-dot text-[clamp(4rem,min(13vw,15svh),11.5rem)] font-black leading-[0.82] tracking-[-0.02em] text-flag">
            happy
            <br />
            hacking.
          </h1>
          <p className="mt-7 max-w-xl text-[clamp(1.15rem,1.8vw,1.5rem)] leading-snug">
            We are hackers from in and around Mesopotamia who hack together. Open source, open doors, every week in Diyarbakır.
          </p>
          <div className="pointer-events-auto mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href={links.join} className="rounded-full bg-flag px-5 py-2.5 font-medium text-basalt hover:bg-white">
              Join us
            </a>
            <TerminalButton
              className="rounded-full border border-white/20 px-5 py-2.5 font-pixel text-[13px] hover:border-flag hover:text-flag"
              command="help"
            >
              $ open the terminal <kbd className="ml-1 opacity-60">/</kbd>
            </TerminalButton>
          </div>
          <p className="mt-8 max-w-lg text-[13px] leading-relaxed text-ash">
            The tower is {weeks.length} weeks of HHS, one layer a week. Each of {mergeTotal} merged pull requests dropped a{' '}
            <Pattern p="merge" /> into Conway&rsquo;s Game of Life, each weekly meetup a <Pattern p="meetup" />, each workshop a{' '}
            <Pattern p="workshop" />, each hackathon an <Pattern p="hackathon" /> and each talk a <Pattern p="event" />, and the
            universe ran on. Hover a week to see what happened. New work lands on top while you watch.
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
              Ismail al-Jazari served the Artuqid court of Diyar Bakr. In 1206, in Amid, the city now called Diyarbakır, he finished the{' '}
              <em>Book of Knowledge of Ingenious Mechanical Devices</em>: fifty machines, each with instructions to build it.
            </p>
            <p>
              One was a band of automaton musicians. Pegs on a turning drum lifted levers that played them, so moving the pegs changed the
              music. It is arguably one of the first programmable machines, and he wrote down how it worked for anyone to build.
            </p>
            <p className="text-mortar">Move the pegs and turn the drum.</p>
          </div>
        </div>
        <PegDrum />
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-32 md:pt-48">
        <h2 className={`max-w-3xl ${h2}`}>We build the tools we wanted to learn with, in the open.</h2>
        <p className="mt-4 font-pixel text-[12px] text-ash">
          <StarCount /> stars across our repositories, counted live.
        </p>
        <div className="mt-10">
          <ActivityGrid days={mergeDays} end={now} weeks={WEEKS} />
        </div>
        <div className="mt-12">
          <LiveFeed limit={8} />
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
        <p className="mt-3 font-pixel text-[11px] text-ash">Each pattern is seeded from the tool&rsquo;s name. Hover to run it.</p>

        <div className="mt-14 grid gap-6 rounded-xl border border-white/10 p-6 md:grid-cols-[1fr_1.2fr] md:items-center md:p-8">
          <div>
            <h3 className="text-xl font-semibold tracking-tight">Your agent can use them too.</h3>
            <p className={`mt-2 ${muted}`}>
              Every tool ships as a skill for Claude Code, Codex and Gemini CLI. Machines also get{' '}
              <a href="/llms.txt" className="underline decoration-white/20 underline-offset-4 hover:text-white">
                llms.txt
              </a>
              ,{' '}
              <a href="/events.ics" className="underline decoration-white/20 underline-offset-4 hover:text-white">
                events.ics
              </a>{' '}
              and{' '}
              <a href="/spaceapi.json" className="underline decoration-white/20 underline-offset-4 hover:text-white">
                spaceapi.json
              </a>
              .
            </p>
          </div>
          <div className="space-y-3">
            <CopyCommand command={skillsInstall} />
            <CopyCommand command={mcpInstall} />
            <p className="text-sm text-ash">The second line connects your agent to this site: ask it what is on this week, or whether the space is open.</p>
            <a
              href={skillsRepo}
              className={`inline-block text-sm ${muted} underline decoration-white/20 underline-offset-4 hover:text-white`}
            >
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
              <Link href={r.href} className="group block">
                <RuleScene n={r.number} />
                <span className="mt-6 block font-dot text-6xl font-black text-flag">{r.number}</span>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight group-hover:text-flag">{r.title}</h3>
                <p className={`mt-2 text-[15px] leading-relaxed ${muted}`}>{r.body}</p>
              </Link>
            </li>
          ))}
        </ol>
        <div className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-4">
          <DitherPhoto src="/photos/hhs16.jpg" alt="The community in a group photo after an event" className="col-span-2 aspect-[16/10]" />
          <DitherPhoto
            src="/photos/hhs8.jpg"
            alt="Two hackers working at a sticker-covered laptop"
            className="aspect-square md:aspect-auto"
          />
          <DitherPhoto src="/photos/hhs10.jpg" alt="A speaker pointing at a slide during a talk" className="aspect-square md:aspect-auto" />
          <DitherPhoto src="/photos/hhs9.jpg" alt="Hackers gathered around laptops at a long table" className="aspect-square" />
          <DitherPhoto src="/photos/hhs7.jpg" alt="A smiling participant holding a trophy" className="aspect-square" />
          <DitherPhoto src="/photos/hhs.jpg" alt="Students presenting their project on stage" className="col-span-2 aspect-[16/8]" />
        </div>
        <p className="mt-3 font-pixel text-[11px] text-ash">Hover a photo to see it as it was.</p>
      </section>

      <Suspense fallback={null}>
        <Kinds />
      </Suspense>

      <section className="mx-auto max-w-7xl px-5 pt-32 md:pt-48">
        <div className="rounded-2xl bg-flag p-8 text-basalt md:p-14">
          <h2 className="font-dot text-[clamp(2.5rem,6vw,5.5rem)] font-black leading-[0.9]">Show up once.</h2>
          <p className="mt-5 max-w-xl text-lg">
            That is the whole application. Join the community on WhatsApp to hear about the next meetup, then come say hi. Beginners are the
            point.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={links.join} className="rounded-full bg-basalt px-5 py-2.5 font-medium text-white hover:bg-black/80">
              Join the community
            </a>
            <a href={links.github} className="rounded-full border border-black/25 px-5 py-2.5 font-medium hover:border-black">
              Start on GitHub
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

async function Kinds() {
  const [past, posts] = await Promise.all([getPast(), getPosts()])
  const count = (re: RegExp) => past.filter(e => re.test(e.title)).length
  const kinds = [
    { href: '/hackathons', n: count(eventKinds.hackathons), label: 'hackathons', body: 'A weekend and a problem from this city.' },
    {
      href: '/workshops',
      n: count(eventKinds.workshops),
      label: 'workshops',
      body: 'AI, Git, 3D printing, electronics, taught by members.'
    },
    { href: '/amas', n: count(eventKinds.amas), label: 'AMAs', body: 'People we wanted to ask, answering live.' },
    { href: '/blog', n: posts.length, label: 'posts', body: 'What members built and learned, written up.' }
  ]
  return (
    <section className="mx-auto max-w-7xl px-5 pt-32 md:pt-48">
      <h2 className={`max-w-3xl ${h2}`}>Besides the weekly meetups.</h2>
      <ul className="mt-12 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
        {kinds.map(k => (
          <li key={k.href} className="bg-basalt">
            <Link href={k.href} className="group block h-full p-6">
              <span className="font-dot text-6xl font-black leading-none text-flag">{k.n}</span>
              <span className="mt-3 block text-xl font-semibold tracking-tight group-hover:text-flag">{k.label}</span>
              <span className={`mt-1 block text-[15px] ${muted}`}>{k.body}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

// A pattern drawn inline, named for screen readers and on hover.
function Pattern({ p }: { p: keyof typeof PATTERNS }) {
  const { name, meaning, cells } = PATTERNS[p]
  const w = Math.max(...cells.map(c => c[0])) + 1
  const h = Math.max(...cells.map(c => c[1])) + 1
  return (
    <span className="whitespace-nowrap text-mortar" title={`${name}: ${meaning}`}>
      {name.toLowerCase()}{' '}
      <svg viewBox={`0 0 ${w} ${h}`} className="inline-block h-[0.9em] fill-flag align-[-0.08em]" style={{ width: `${(w / h) * 0.9}em` }} aria-hidden>
        {cells.map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x + 0.08} y={y + 0.08} width={0.84} height={0.84} />
        ))}
      </svg>
    </span>
  )
}
