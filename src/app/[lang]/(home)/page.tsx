import Link from '@/i18n/link'
import { Suspense } from 'react'
import { ActivityGrid } from '@/components/home/activity-grid'
import { DepartureBoard, type Departure } from '@/components/home/departure-board'
import { Photo } from '@/components/photo'
import { PixelIcon } from '@/components/pixel/pixel-icon'
import { PegDrum } from '@/components/home/peg-drum'
import { ToolCard } from '@/components/home/tool-card'
import { RuleScene } from '@/components/fox/rule-scenes'
import { CopyCommand } from '@/components/copy-command'
import { Oak } from '@/components/oak/oak-lazy'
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
import { localProjects, skillsInstall, skillsRepo } from '@/lib/projects'
import { localRules } from '@/lib/rules'
import { getT } from '@/i18n/server'
import { fmt, rich } from '@/i18n/rich'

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
  const { t: { home: t, client }, t: dict, lang, city } = await getT()
  const [{ upcoming, now, eventCount, firstYear, stars }, weeks] = await Promise.all([getLabData(), getSpacetime()])
  const mergeTotal = weeks.reduce((a, w) => a + w.seeds.filter(s => s.kind === 'merge').length, 0)
  const mergeDays = await getMergeDays(new Date(now - WEEKS * 7 * DAY).toISOString().slice(0, 10))

  const status = (diff: number) => (diff === 0 ? t.status.today : diff === 1 ? t.status.tomorrow : fmt(t.status.inDays, { n: diff }))
  const departures: Departure[] = upcoming.slice(0, 6).map(e => {
    const diff = Math.round((localDay(e.start.getTime()) - localDay(now)) / DAY)
    return {
      day: formatDate(e.start, { weekday: 'short', day: '2-digit' }, lang),
      time: formatDate(e.start, { hour: '2-digit', minute: '2-digit' }, lang),
      title: e.title,
      place: e.location,
      status: status(diff),
      soon: diff <= 1,
      href: `/events/${e.slug}`
    }
  })

  return (
    <>
      <section className="relative h-[100svh] min-h-[680px] overflow-hidden">
        <Oak weeks={weeks} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-basalt from-45% via-basalt/50 to-transparent md:bg-gradient-to-r md:from-basalt md:from-0% md:via-basalt/10 md:to-transparent" />
        <SiteNav variant="overlay" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 pb-12 md:pb-16">
          <div className="pointer-events-auto min-h-5">
            <LiveLine />
          </div>
          <h1 dir="ltr" className="mt-5 rtl:text-right font-dot text-[clamp(4rem,min(13vw,15svh),11.5rem)] font-black leading-[0.82] tracking-[-0.02em] text-flag">
            happy
            <br />
            hacking.
          </h1>
          <p className="mt-7 max-w-xl text-[clamp(1.15rem,1.8vw,1.5rem)] leading-snug">
            {fmt(t.hero.lede, { city })}
          </p>
          <div className="pointer-events-auto mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href={links.join} className="rounded-full bg-flag px-5 py-2.5 font-medium text-basalt hover:bg-white">
              {t.hero.join}
            </a>
            <TerminalButton
              className="rounded-full border border-white/20 px-5 py-2.5 font-pixel text-[13px] hover:border-flag hover:text-flag"
              command="help"
            >
              {client.nav.openTerminal} <kbd className="ms-1 opacity-60">/</kbd>
            </TerminalButton>
          </div>
          <p className="mt-8 max-w-lg text-[13px] leading-relaxed text-ash">
            {rich(t.hero.oak, { pattern: () => <Pattern p="merge" copy={t.patterns.merge} /> }, { weeks: weeks.length, merges: mergeTotal })}
          </p>

        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-28 md:pt-40">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className={h2}>{t.departures.title}</h2>
            <p className={`mt-4 max-w-xl ${muted}`}>
              {fmt(t.departures.lede, { city })}
            </p>
          </div>
          <Link href="/events" className={`text-sm ${muted} underline decoration-white/20 underline-offset-4 hover:text-white`}>
            {fmt(t.departures.all, { count: eventCount, year: firstYear })}
          </Link>
        </div>
        <div className="mt-10">
          <DepartureBoard rows={departures} />
        </div>
      </section>

      <section className="mx-auto grid grid-cols-1 max-w-7xl gap-12 px-5 pt-32 md:grid-cols-[0.9fr_1.1fr] md:items-center md:pt-48">
        <div>
          <p className="font-pixel text-[12px] text-flag">{t.jazari.kicker}</p>
          <h2 className={`mt-4 ${h2}`}>{t.jazari.title}</h2>
          <div className={`mt-6 space-y-4 text-[17px] leading-relaxed ${muted}`}>
            <p>{rich(t.jazari.p1, { em: chunk => <em>{chunk}</em> })}</p>
            <p>{t.jazari.p2}</p>
            <p className="text-mortar">{t.jazari.try}</p>
          </div>
        </div>
        <PegDrum />
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-32 md:pt-48">
        <h2 className={`max-w-3xl ${h2}`}>{t.tools.title}</h2>
        <p className="mt-4 font-pixel text-[12px] text-ash">
          {rich(t.tools.stars, { count: () => <StarCount /> })}
        </p>
        <div className="mt-10">
          <ActivityGrid days={mergeDays} end={now} weeks={WEEKS} />
        </div>
        <div className="mt-12">
          <LiveFeed limit={8} />
        </div>

        <ul className="mt-16 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {localProjects(dict).map(p => (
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
        <p className="mt-3 font-pixel text-[11px] text-ash">{t.tools.patternHint}</p>

        <div className="mt-14 grid grid-cols-1 gap-6 rounded-xl border border-white/10 p-6 md:grid-cols-[1fr_1.2fr] md:items-center md:p-8">
          <div className="min-w-0">
            <h3 className="text-xl font-semibold tracking-tight">{t.tools.agentTitle}</h3>
            <p className={`mt-2 ${muted}`}>
              {rich(t.tools.agentBody, {
                llms: () => (
                  <a href="/llms.txt" className="underline decoration-white/20 underline-offset-4 hover:text-white">
                    llms.txt
                  </a>
                ),
                ics: () => (
                  <a href="/events.ics" className="underline decoration-white/20 underline-offset-4 hover:text-white">
                    events.ics
                  </a>
                ),
                spaceapi: () => (
                  <a href="/spaceapi.json" className="underline decoration-white/20 underline-offset-4 hover:text-white">
                    spaceapi.json
                  </a>
                )
              })}
            </p>
          </div>
          <div className="space-y-3">
            <CopyCommand command={skillsInstall} />
            <CopyCommand command={mcpInstall} />
            <p className="text-sm text-ash">{t.tools.mcpHint}</p>
            <a
              href={skillsRepo}
              className={`inline-block text-sm ${muted} underline decoration-white/20 underline-offset-4 hover:text-white`}
            >
              {t.tools.skills}
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-32 md:pt-48">
        <h2 className={`max-w-3xl ${h2}`}>{t.rules.title}</h2>
        <ol className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
          {localRules(dict).map(r => (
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
          <Photo src="/photos/hhs16.jpg" alt={t.photos.group} className="col-span-2 aspect-[16/10]" />
          <Photo
            src="/photos/hhs8.jpg"
            alt={t.photos.laptop}
            className="aspect-square md:aspect-auto"
          />
          <Photo src="/photos/hhs10.jpg" alt={t.photos.talk} className="aspect-square md:aspect-auto" />
          <Photo src="/photos/hhs9.jpg" alt={t.photos.table} className="aspect-square" />
          <Photo src="/photos/hhs7.jpg" alt={t.photos.trophy} className="aspect-square" />
          <Photo src="/photos/hhs.jpg" alt={t.photos.stage} className="col-span-2 aspect-[16/8]" />
        </div>
      </section>

      <Suspense fallback={null}>
        <Kinds />
      </Suspense>

      <section className="mx-auto max-w-7xl px-5 pt-32 md:pt-48">
        <div className="rounded-2xl bg-flag p-8 text-basalt md:p-14">
          <h2 className="font-dot text-[clamp(2.5rem,6vw,5.5rem)] font-black leading-[0.9]">{t.cta.title}</h2>
          <p className="mt-5 max-w-xl text-lg">
            {t.cta.body}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={links.join} className="rounded-full bg-basalt px-5 py-2.5 font-medium text-white hover:bg-black/80">
              {t.cta.join}
            </a>
            <a href={links.github} className="rounded-full border border-black/25 px-5 py-2.5 font-medium hover:border-black">
              {t.cta.github}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

async function Kinds() {
  const [past, posts, { t: { home: { kinds: t } } }] = await Promise.all([getPast(), getPosts(), getT()])
  const count = (re: RegExp) => past.filter(e => re.test(e.title)).length
  const kinds = [
    { href: '/hackathons', n: count(eventKinds.hackathons), icon: 'rpentomino', ...t.hackathons },
    { href: '/workshops', n: count(eventKinds.workshops), icon: 'spaceship', ...t.workshops },
    { href: '/amas', n: count(eventKinds.amas), icon: 'piheptomino', ...t.amas },
    { href: '/blog', n: posts.length, icon: 'glider', ...t.posts }
  ] as const
  return (
    <section className="mx-auto max-w-7xl px-5 pt-32 md:pt-48">
      <h2 className={`max-w-3xl ${h2}`}>{t.title}</h2>
      <ul className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
        {kinds.map(k => (
          <li key={k.href} className="bg-basalt">
            <Link href={k.href} className="group block h-full p-6">
              <span className="flex items-start justify-between">
                <span className="font-dot text-6xl font-black leading-none text-flag">{k.n}</span>
                <PixelIcon name={k.icon} className="size-12 text-flag" />
              </span>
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
function Pattern({ p, copy: { name, meaning } }: { p: keyof typeof PATTERNS; copy: { name: string; meaning: string } }) {
  const { cells } = PATTERNS[p]
  const w = Math.max(...cells.map(c => c[0])) + 1
  const h = Math.max(...cells.map(c => c[1])) + 1
  return (
    <span className="whitespace-nowrap text-mortar" title={`${name}: ${meaning}`}>
      {name}{' '}
      <svg viewBox={`0 0 ${w} ${h}`} className="inline-block h-[0.9em] fill-flag align-[-0.08em]" style={{ width: `${(w / h) * 0.9}em` }} aria-hidden>
        {cells.map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x + 0.08} y={y + 0.08} width={0.84} height={0.84} />
        ))}
      </svg>
    </span>
  )
}
