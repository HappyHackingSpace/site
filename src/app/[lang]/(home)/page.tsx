import Link from '@/i18n/link'
import { placeName } from '@/lib/places'
import { Suspense } from 'react'
import { ActivityGrid } from '@/components/home/activity-grid'
import { DepartureBoard, type Departure } from '@/components/home/departure-board'
import { PhotoWall } from '@/components/home/photo-wall'
import { button, Label, Num, Panel, Section, Statement, text } from '@/components/ui'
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
import { partnered } from '@/lib/partnered'
import { eventKinds, formatDate, getPast, TIME_ZONE } from '@/lib/events'
import { getContributors, getMergeDays, getRepos } from '@/lib/github'
import { getLabData } from '@/lib/lab-data'
import { links, mcpInstall } from '@/lib/links'
import { liveProjects, skillsInstall, skillsRepo } from '@/lib/projects'
import { localRules } from '@/lib/rules'
import { getT } from '@/i18n/server'
import { fmt, rich } from '@/i18n/rich'

const DAY = 24 * 3600_000
const WEEKS = 52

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
  const [{ upcoming, now, eventCount, firstYear }, weeks, contributors, repos] = await Promise.all([getLabData(), getSpacetime(), getContributors(), getRepos()])
  // Live from GitHub: new contributors join by themselves.
  const faces = contributors.map(c => `${c.avatar}&s=96`)
  const mergeTotal = weeks.reduce((a, w) => a + w.seeds.filter(s => s.kind === 'merge').length, 0)
  const mergeDays = await getMergeDays(new Date(now - WEEKS * 7 * DAY).toISOString().slice(0, 10))

  const status = (diff: number) => (diff === 0 ? t.status.today : diff === 1 ? t.status.tomorrow : fmt(t.status.inDays, { n: diff }))
  const live = liveProjects(dict, repos, 16, now)
  const ownRepos = repos.filter(r => !r.fork && !r.archived).length
  const departures: Departure[] = upcoming.slice(0, 6).map(e => {
    const diff = Math.round((localDay(e.start.getTime()) - localDay(now)) / DAY)
    return {
      day: formatDate(e.start, { weekday: 'short', day: '2-digit' }, lang),
      time: formatDate(e.start, { hour: '2-digit', minute: '2-digit' }, lang),
      title: e.title,
      place: placeName(e.location, city),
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
            hacking
            {/* The full stop is the hacker emblem, drawn on the same grid as the dot type. */}
            <Link href="/culture#emblem" title={dict.common.footer.emblem} aria-label={dict.common.footer.emblem} className="pointer-events-auto ms-[0.05em] inline-block hover:text-white">
              <svg viewBox="0 0 30 30" className="inline-block size-[0.3em] fill-current align-baseline" aria-hidden>
                {[[1, 0], [2, 1], [0, 2], [1, 2], [2, 2]].map(([x, y]) => (
                  <rect key={`${x}${y}`} x={x * 10} y={y * 10} width="9" height="9" />
                ))}
              </svg>
            </Link>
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

      <Section
        title={t.departures.title}
        lead={fmt(t.departures.lede, { city })}
        action={
          <Link href="/events" className={`text-sm text-dust ${text.link}`}>
            {fmt(t.departures.all, { count: eventCount, year: firstYear })}
          </Link>
        }
      >
        <DepartureBoard rows={departures} />
      </Section>

      <Section title={t.jazari.title} kicker={t.jazari.kicker}>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-center">
          <div className={`min-w-0 space-y-4 ${text.body}`}>
            <p>{rich(t.jazari.p1, { em: chunk => <em>{chunk}</em> })}</p>
            <p>{t.jazari.p2}</p>
            <p className="text-mortar">{t.jazari.try}</p>
          </div>
          <PegDrum />
        </div>
      </Section>

      <Section title={t.tools.title} kicker={rich(t.tools.stars, { count: () => <StarCount /> })}>
        <ActivityGrid days={mergeDays} end={now} weeks={WEEKS} />
        <div className="mt-12">
          <LiveFeed limit={8} />
        </div>

        <ul className="mt-16 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {live.slice(0, 11).map(p => (
            <ToolCard key={p.repo} name={p.name} meaning={p.meaning} summary={p.summary} repo={p.repo} stars={p.stars} />
          ))}
          <li className="group relative flex rounded-xl border border-dashed border-white/15 transition-colors hover:border-flag">
            <a href={links.github} className="flex w-full flex-col p-6">
              <Num className="text-6xl">{ownRepos}</Num>
              {/* The next ones down the list, fading out: there is more than the eleven above. */}
              <ul aria-hidden className="mt-4 space-y-1 font-pixel text-[12px] text-ash">
                {live.slice(11, 16).map((p, i) => (
                  <li key={p.repo} style={{ opacity: 1 - i * 0.18 }}>
                    {p.name}
                  </li>
                ))}
              </ul>
              <span className={`mt-auto pt-5 group-hover:text-flag ${text.h3}`}>{fmt(t.tools.more, { count: ownRepos })}</span>
            </a>
          </li>
        </ul>
        <Label className="mt-3">{t.tools.patternHint}</Label>

        <Panel className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-[1fr_1.2fr] md:items-center">
          <div className="min-w-0">
            <h3 className={text.h3}>{t.tools.agentTitle}</h3>
            <p className={`mt-2 ${text.body}`}>
              {rich(t.tools.agentBody, {
                llms: () => (
                  <a href="/llms.txt" className={text.link}>
                    llms.txt
                  </a>
                ),
                ics: () => (
                  <a href="/events.ics" className={text.link}>
                    events.ics
                  </a>
                ),
                spaceapi: () => (
                  <a href="/spaceapi.json" className={text.link}>
                    spaceapi.json
                  </a>
                )
              })}
            </p>
          </div>
          <div className="min-w-0 space-y-3">
            <CopyCommand command={skillsInstall} />
            <CopyCommand command={mcpInstall} />
            <p className="text-sm text-ash">{t.tools.mcpHint}</p>
            <Link href={skillsRepo} className={`inline-block text-sm text-dust ${text.link}`}>
              {t.tools.skills}
            </Link>
          </div>
        </Panel>
      </Section>

      <Section title={t.rules.title}>
        <ol className="grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-4">
          {localRules(dict).map(r => (
            <li key={r.number}>
              <Link href={r.href} className="group block">
                <RuleScene n={r.number} />
                <Num className="mt-6 block text-6xl">{r.number}</Num>
                <h3 className={`mt-3 group-hover:text-flag ${text.h3}`}>{r.title}</h3>
                <p className={`mt-2 text-[15px] ${text.body}`}>{r.body}</p>
              </Link>
            </li>
          ))}
        </ol>
        <div className="mt-16">
          <PhotoWall faces={faces} label={t.photos.wall} />
        </div>
      </Section>

      <Suspense fallback={null}>
        <Kinds />
      </Suspense>

      <Section>
        <Statement title={t.cta.title}>
          <p>{t.cta.body}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={links.join} className={button.onFlag}>
              {t.cta.join}
            </a>
            <a href={links.github} className={button.onFlagSecondary}>
              {t.cta.github}
            </a>
          </div>
        </Statement>
      </Section>
    </>
  )
}

async function Kinds() {
  const [past, posts, { t: { home: { kinds: t } } }] = await Promise.all([getPast(), getPosts(), getT()])
  const count = (re: RegExp) => past.filter(e => re.test(e.title)).length
  const kinds = [
    { href: '/events', n: past.filter(e => !/^HHS Weekly/i.test(e.title)).length, icon: 'blinker', ...t.events },
    { href: '/hackathons', n: count(eventKinds.hackathons) + partnered.length, icon: 'rpentomino', ...t.hackathons },
    { href: '/workshops', n: count(eventKinds.workshops), icon: 'spaceship', ...t.workshops },
    { href: '/amas', n: count(eventKinds.amas), icon: 'piheptomino', ...t.amas },
    { href: '/blog', n: posts.length, icon: 'glider', ...t.posts }
  ] as const
  return (
    <Section title={t.title}>
      <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
        {kinds.map(k => (
          <li key={k.href} className="bg-basalt">
            <Link href={k.href} className="group block h-full p-6">
              <span className="flex items-start justify-between">
                <Num className="text-6xl">{k.n}</Num>
                <PixelIcon name={k.icon} className="size-12 text-flag" />
              </span>
              <span className={`mt-3 block group-hover:text-flag ${text.h3}`}>{k.label}</span>
              <span className={`mt-1 block text-[15px] ${text.body}`}>{k.body}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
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
