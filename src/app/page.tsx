import Link from 'next/link'
import { WallField } from '@/components/wall-field'
import { CopyCommand } from '@/components/copy-command'
import { EventRow } from '@/components/event-row'
import { formatDate, getPast, getUpcoming } from '@/lib/events'
import { projects, skillsInstall, skillsRepo } from '@/lib/projects'
import { rules } from '@/lib/rules'
import { links } from '@/lib/links'

export default async function Home() {
  const [upcoming, past] = await Promise.all([getUpcoming(), getPast()])
  const next = upcoming[0]

  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-seam">
        <WallField className="absolute inset-0 -z-10 h-full w-full" />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-basalt to-transparent"
        />
        <div className="mx-auto flex min-h-[calc(100dvh-3.5rem)] max-w-6xl flex-col px-5 pb-10 pt-20 sm:pt-28">
          <h1 className="max-w-4xl text-[clamp(2.75rem,8vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
            Hackers between two rivers.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-mortar/75">
            Happy Hacking Space is a nonprofit hackerspace in Diyarbakır. We
            build open-source security tools, meet every Tuesday, and keep the
            door open to anyone who wants to learn.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={links.join}
              className="rounded-full bg-flag px-5 py-2.5 font-medium text-basalt transition-colors hover:bg-mortar"
            >
              Join the community
            </a>
            <Link
              href="/events"
              className="rounded-full border border-seam bg-basalt/60 px-5 py-2.5 font-medium backdrop-blur transition-colors hover:border-dust"
            >
              See what&apos;s on
            </Link>
          </div>

          <div className="mt-auto flex flex-wrap items-end justify-between gap-6 pt-24 text-sm">
            <p className="max-w-[16rem] font-pixel text-xs leading-relaxed text-dust">
              82 towers of basalt wall circle the old city. Move your cursor to
              light them up.
            </p>
            {next && (
              <Link
                href={`/events/${next.slug}`}
                className="group flex items-center gap-3 rounded-full border border-seam bg-basalt/70 py-2 pl-3 pr-4 backdrop-blur transition-colors hover:border-flag"
              >
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-flag opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-flag" />
                </span>
                <span className="text-dust">Next up</span>
                <span className="font-medium">{next.title}</span>
                <span className="font-pixel text-xs text-dust">
                  {formatDate(next.start, {
                    weekday: 'short',
                    day: 'numeric',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-28">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Come by this week
            </h2>
            <p className="mt-3 max-w-lg text-dust">
              No agenda to prepare and nothing you need to know first. Every
              meetup is free and open to everyone.
            </p>
          </div>
          <Link href="/events" className="text-sm text-dust hover:text-mortar">
            All {past.length + upcoming.length} events
          </Link>
        </div>
        <ul className="border-b border-seam">
          {upcoming.slice(0, 5).map(e => (
            <EventRow key={e.slug} event={e} />
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-36">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr]">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Tools we build in the open
            </h2>
            <p className="mt-4 max-w-md text-dust">
              Security research, fuzzing, OSINT and AI sandboxing. Many are
              named in Kurdish. All of them are free, and every one started as
              someone saying &ldquo;I&apos;ll just do it.&rdquo;
            </p>
            <div className="mt-8 max-w-md space-y-3 rounded-xl border border-seam bg-wall p-5">
              <p className="font-medium">Give your coding agent our tools</p>
              <p className="text-sm text-dust">
                Agent skills for Claude Code, Codex and Gemini CLI. Your agent
                learns to spin up labs, sandbox code and impersonate browsers.
              </p>
              <CopyCommand command={skillsInstall} />
              <a href={skillsRepo} className="inline-block text-sm text-dust hover:text-mortar">
                Read the skills on GitHub
              </a>
            </div>
          </div>
          <ul className="divide-y divide-seam border-y border-seam">
            {projects.slice(0, 8).map(p => (
              <li key={p.name}>
                <a href={p.repo} className="group block py-5">
                  <span className="flex items-baseline gap-3">
                    <span className="font-pixel text-xl transition-colors group-hover:text-flag">
                      {p.name}
                    </span>
                    {p.meaning && (
                      <span className="text-xs text-dust">
                        Kurdish for &ldquo;{p.meaning}&rdquo;
                      </span>
                    )}
                  </span>
                  <span className="mt-1.5 block text-dust">{p.summary}</span>
                </a>
              </li>
            ))}
            <li>
              <Link href="/projects" className="block py-5 text-sm text-dust hover:text-mortar">
                See all {projects.length} projects
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="relative mt-36 border-y border-seam">
        <div aria-hidden className="masonry absolute inset-0 -z-10 opacity-60" />
        <div className="mx-auto max-w-6xl px-5 py-28">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Three rules. That&apos;s all.
          </h2>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-seam bg-seam md:grid-cols-3">
            {rules.map(r => (
              <li key={r.number} className="flex flex-col bg-basalt p-8">
                <span aria-hidden className="font-pixel text-7xl leading-none text-flag">
                  {r.number}
                </span>
                <h3 className="mt-10 text-2xl font-semibold tracking-tight">{r.title}</h3>
                <p className="mt-3 text-dust">{r.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-36">
        <div className="max-w-3xl">
          <p className="text-[clamp(1.75rem,4vw,3rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
            Writing, math, irrigation and the wheel came out of Mesopotamia.
            The first hackers lived here. We are picking up where they left off.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={links.join}
              className="rounded-full bg-mortar px-5 py-2.5 font-medium text-basalt transition-colors hover:bg-flag"
            >
              Join the community
            </a>
            <Link
              href="/about"
              className="rounded-full border border-seam px-5 py-2.5 font-medium transition-colors hover:border-dust"
            >
              About HHS
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
