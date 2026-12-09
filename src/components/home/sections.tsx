import Image from 'next/image'
import Link from 'next/link'
import { CopyCommand } from '@/components/copy-command'
import { formatDate, type HHSEvent } from '@/lib/events'
import { relativeTime } from '@/lib/github'
import { getLabData } from '@/lib/lab-data'
import { links } from '@/lib/links'
import { org, registry } from '@/lib/organization'
import { projects, skillsInstall, skillsRepo } from '@/lib/projects'
import { rules } from '@/lib/rules'

const DAY = 24 * 60 * 60_000
const dayKey = (d: Date) => formatDate(d, { year: 'numeric', month: '2-digit', day: '2-digit' })

// A callout in the same voice as the map labels in the hero.
function Callout({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2 font-pixel text-[11px] text-[#a9a59d]">
      <span className="size-1.5 bg-flag" />
      {children}
    </p>
  )
}

function Week({ upcoming, now }: { upcoming: HHSEvent[]; now: number }) {
  const days = Array.from({ length: 7 }, (_, i) => new Date(now + i * DAY))
  const byDay = new Map<string, HHSEvent[]>()
  for (const e of upcoming) {
    if (e.start.getTime() > now + 7 * DAY) break
    byDay.set(dayKey(e.start), [...(byDay.get(dayKey(e.start)) ?? []), e])
  }
  return (
    <ol className="grid grid-cols-1 border-t border-white/10 sm:grid-cols-7">
      {days.map((d, i) => {
        const events = byDay.get(dayKey(d)) ?? []
        return (
          <li key={i} className="min-h-28 border-b border-white/10 py-4 sm:border-b-0 sm:border-l sm:px-3 sm:first:border-l-0 sm:first:pl-0">
            <p className={`font-pixel text-[11px] ${i === 0 ? 'text-flag' : 'text-[#7d7a74]'}`}>
              {i === 0 ? 'today' : formatDate(d, { weekday: 'short' }).toLowerCase()}{' '}
              {formatDate(d, { day: 'numeric' })}
            </p>
            {events.map(e => (
              <Link key={e.slug} href={`/events/${e.slug}`} className="group mt-3 block">
                <span className="block font-pixel text-[11px] text-flag">
                  {formatDate(e.start, { hour: '2-digit', minute: '2-digit' })}
                </span>
                <span className="block text-[15px] font-medium leading-snug group-hover:text-flag">{e.title}</span>
                <span className="block text-[13px] text-[#7d7a74]">{e.location}</span>
              </Link>
            ))}
          </li>
        )
      })}
    </ol>
  )
}

const showcase = [
  {
    name: 'vt',
    media: '/showcase/vt.gif',
    line: 'Spin up DVWA, Juice Shop or WebGoat with one command, then break them.'
  },
  {
    name: 'Community Hub',
    repo: 'https://github.com/HappyHackingSpace/CommunityHub',
    media: '/showcase/community-hub.mp4',
    line: 'How we run the space: clubs, tasks and who is doing what.'
  }
]

const photos = [
  { src: '/photos/hhs8.jpg', alt: 'Two hackers working side by side at a sticker-covered laptop' },
  { src: '/photos/hhs16.jpg', alt: 'The community in a group photo after an event' },
  { src: '/photos/hhs10.jpg', alt: 'A speaker pointing at a slide during a frontend talk' },
  { src: '/photos/hhs7.jpg', alt: 'A smiling participant with a trophy' },
  { src: '/photos/hhs9.jpg', alt: 'Hackers gathered around laptops at a long table' },
  { src: '/photos/hhs.jpg', alt: 'Students presenting their project on stage' }
]

export async function Sections() {
  const { upcoming, now, eventCount, firstYear, merges, stars } = await getLabData()
  const tools = projects.filter(p => !showcase.some(s => s.name === p.name))

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pt-24 md:pt-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-2xl text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1] tracking-[-0.04em]">
            Something happens here every week.
          </h2>
          <Link href="/events" className="text-sm text-[#a9a59d] underline decoration-white/20 underline-offset-4 hover:text-white">
            All {eventCount} events since {firstYear}
          </Link>
        </div>
        <p className="mt-4 max-w-xl text-[#a9a59d]">
          Meetups in Diyarbakır cafés, talks online, workshops anyone can teach. Come to one. Nobody checks what you know.
        </p>
        <div className="mt-10">
          <Week upcoming={upcoming} now={now} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-32 md:pt-44">
        <Callout>
          {merges.total.toLocaleString('en')} pull requests merged by people, not bots
        </Callout>
        <h2 className="mt-5 max-w-3xl text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1] tracking-[-0.04em]">
          We build the tools we wanted to learn with, in the open.
        </h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {showcase.map(s => {
            const project = projects.find(p => p.name === s.name)
            const repo = project?.repo ?? s.repo!
            const count = stars.get(repo.split('/').pop()!.toLowerCase())
            return (
              <a key={s.name} href={repo} className="group block overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] hover:border-flag/60">
                {s.media.endsWith('.gif') ? (
                  // eslint-disable-next-line @next/next/no-img-element -- animated GIF, the optimizer would freeze it
                  <img src={s.media} alt="" className="aspect-[16/9] w-full bg-black object-contain" />
                ) : (
                  <video src={s.media} autoPlay muted loop playsInline preload="metadata" className="aspect-[16/9] w-full object-cover" />
                )}
                <div className="flex items-start justify-between gap-6 p-5">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight group-hover:text-flag">{s.name}</h3>
                    <p className="mt-1 text-[15px] text-[#a9a59d]">{s.line}</p>
                  </div>
                  {count !== undefined && <span className="whitespace-nowrap font-pixel text-[11px] text-[#a9a59d]">{count} stars</span>}
                </div>
              </a>
            )
          })}
        </div>

        <div className="mt-5 grid gap-x-10 border-t border-white/10 md:grid-cols-2">
          {tools.map(p => (
            <a key={p.name} href={p.repo} className="group flex items-baseline gap-4 border-b border-white/10 py-4">
              <span className="w-40 shrink-0">
                <span className="font-semibold group-hover:text-flag">{p.name}</span>
                {p.meaning && <span className="block font-pixel text-[11px] text-[#7d7a74]">Kurdish for {p.meaning}</span>}
              </span>
              <span className="flex-1 text-[15px] leading-snug text-[#a9a59d]">{p.summary}</span>
              <span className="w-16 shrink-0 text-right font-pixel text-[11px] text-[#7d7a74]">
                {stars.get(p.repo.split('/').pop()!.toLowerCase()) ?? ''}
              </span>
            </a>
          ))}
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-[1fr_1.1fr]">
          <div>
            <h3 className="text-xl font-semibold tracking-tight">Your agent can use them too.</h3>
            <p className="mt-2 max-w-md text-[#a9a59d]">
              Every tool ships as a skill for Claude Code, Codex and Gemini CLI. One line and your agent knows how to run them.
            </p>
            <div className="mt-5 max-w-md">
              <CopyCommand command={skillsInstall} />
            </div>
            <a href={skillsRepo} className="mt-3 inline-block text-sm text-[#a9a59d] underline decoration-white/20 underline-offset-4 hover:text-white">
              How the skills work
            </a>
          </div>
          <div>
            <Callout>merged recently</Callout>
            <ul className="mt-4">
              {merges.items.slice(0, 5).map(m => (
                <li key={m.url}>
                  <a href={m.url} className="group grid grid-cols-[1fr_auto] gap-x-4 border-b border-white/10 py-3">
                    <span className="truncate text-[15px] group-hover:text-flag">{m.title}</span>
                    <span className="font-pixel text-[11px] text-[#7d7a74]">{relativeTime(m.at, now)}</span>
                    <span className="font-pixel text-[11px] text-[#7d7a74]">
                      {m.repo} by @{m.author}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="pt-32 md:pt-44">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className="max-w-3xl text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1] tracking-[-0.04em]">
            Three rules. Everything else is up to whoever shows up.
          </h2>
        </div>
        <div className="mt-12 flex snap-x gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:px-[max(1.25rem,calc((100vw_-_80rem)/2_+_1.25rem))]">
          {photos.map(p => (
            <Image
              key={p.src}
              src={p.src}
              alt={p.alt}
              width={480}
              height={360}
              className="h-64 w-auto shrink-0 snap-start rounded-lg object-cover md:h-80"
            />
          ))}
        </div>
        <ol className="mx-auto mt-14 grid max-w-7xl gap-10 px-5 md:grid-cols-3">
          {rules.map(r => (
            <li key={r.number}>
              <a href={r.href} className="group block">
                <span className="font-pixel text-[11px] text-flag">rule #{r.number}</span>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight group-hover:text-flag">{r.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#a9a59d]">{r.body}</p>
              </a>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 pt-32 md:pt-44">
        <div className="rounded-2xl bg-flag p-8 text-[#08090b] md:p-14">
          <h2 className="max-w-3xl text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
            Show up once. That is the whole application.
          </h2>
          <p className="mt-5 max-w-xl text-lg">
            Join the community on WhatsApp to hear about the next meetup, then come say hi. Beginners are the point.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={links.join} className="rounded-full bg-[#08090b] px-5 py-2.5 font-medium text-white hover:bg-black/80">
              Join the community
            </a>
            <a href={links.github} className="rounded-full border border-black/25 px-5 py-2.5 font-medium hover:border-black">
              Start on GitHub
            </a>
          </div>
        </div>

        <footer className="mt-16 grid gap-8 text-sm text-[#7d7a74] md:grid-cols-[1.4fr_1fr_1fr]">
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
              ['About and legal', '/about'],
              ['llms.txt', '/llms.txt']
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="hover:text-white">{label}</Link>
              </li>
            ))}
          </ul>
        </footer>
      </section>
    </>
  )
}

