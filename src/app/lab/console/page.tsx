import Image from 'next/image'
import Link from 'next/link'
import { AskBar } from '@/components/lab/ask-bar'
import { LabNav } from '@/components/lab/lab-nav'
import { getLabData } from '@/lib/lab-data'
import { formatDate } from '@/lib/events'
import { relativeTime } from '@/lib/github'
import { projects, skillsInstall } from '@/lib/projects'
import { rules } from '@/lib/rules'
import { CopyCommand } from '@/components/copy-command'

export const metadata = { title: 'Concept: Console' }

const photos = [
  { src: '/photos/hhs16.jpg', alt: 'The community together for a group photo at a hackathon' },
  { src: '/photos/hhs7.jpg', alt: 'Two hackers at a sticker-covered laptop' },
  { src: '/photos/hhs10.jpg', alt: 'Hackers working side by side at a hackathon' },
  { src: '/photos/hhs8.jpg', alt: 'A hackathon team working through the night' },
  { src: '/photos/hhs.jpg', alt: 'A young member presenting a project' },
  { src: '/photos/hhs9.jpg', alt: 'Members leaning over a laptop to debug together' }
]

export default async function ConsoleConcept() {
  const d = await getLabData()
  const next = d.upcoming[0]
  const latest = d.merges.items[0]

  return (
    <>
      <LabNav />
      <main>
        <section className="relative overflow-hidden">
          <div className="mx-auto max-w-6xl px-5 pb-16 pt-24 text-center sm:pt-32">
            <h1 className="mx-auto max-w-4xl font-serif text-[clamp(3rem,8vw,6.5rem)] leading-[0.95] tracking-[-0.02em]">
              A hackerspace you can ask anything.
            </h1>
            <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-graphite">
              Happy Hacking Space is a nonprofit in Diyarbakır.{' '}
              <span className="text-ink">{d.eventCount} events</span> since {d.firstYear},{' '}
              <span className="text-ink">{d.merges.total} merged pull requests</span>, and the
              door is open to anyone who wants to learn.
            </p>
            <div className="mt-12">
              <AskBar
                index={d.index}
                prompts={['next meetup', 'vt', '3D printing', 'how do I join', 'do-ocracy', 'who runs this']}
              />
            </div>
          </div>

          <div className="mx-auto max-w-6xl px-5">
            <dl className="grid overflow-hidden rounded-2xl border border-rule bg-white md:grid-cols-3">
              {next && (
                <Link href={`/events/${next.slug}`} className="group border-b border-rule p-6 md:border-b-0 md:border-r">
                  <dt className="flex items-center gap-2 text-sm text-graphite">
                    <span className="size-2 rounded-full bg-flag ring-4 ring-flag/25" />
                    Next meetup
                  </dt>
                  <dd className="mt-3 text-xl font-medium group-hover:underline">{next.title}</dd>
                  <dd className="mt-1 font-mono text-sm text-graphite">
                    {formatDate(next.start, { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                  </dd>
                  <dd className="text-sm text-graphite">{next.location}</dd>
                </Link>
              )}
              {latest && (
                <a href={latest.url} className="group border-b border-rule p-6 md:border-b-0 md:border-r">
                  <dt className="text-sm text-graphite">Just merged</dt>
                  <dd className="mt-3 line-clamp-2 text-xl font-medium group-hover:underline">{latest.title}</dd>
                  <dd className="mt-1 font-mono text-sm text-graphite">
                    {latest.repo} by @{latest.author}, {relativeTime(latest.at, d.now)}
                  </dd>
                </a>
              )}
              <div className="p-6">
                <dt className="text-sm text-graphite">Most starred</dt>
                <dd className="mt-3 space-y-1.5">
                  {d.topRepos.slice(0, 3).map(r => (
                    <a key={r.name} href={r.url} className="flex justify-between font-mono text-sm hover:underline">
                      <span>{r.name}</span>
                      <span className="text-graphite">{r.stars} ★</span>
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="mt-24 overflow-hidden" aria-label="Photos from the community">
          <ul className="flex w-max gap-4 px-5">
            {photos.map((p, i) => (
              <li key={p.src} className={i % 2 ? 'mt-10' : ''}>
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={520}
                  height={390}
                  className="h-72 w-auto rounded-xl object-cover"
                />
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto mt-32 grid max-w-6xl gap-16 px-5 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-5xl leading-none tracking-[-0.01em]">Recently merged</h2>
            <p className="mt-4 max-w-md text-graphite">
              Real pull requests from members, pulled live from GitHub. Your name could be next.
            </p>
            <ol className="mt-8 divide-y divide-rule border-y border-rule">
              {d.merges.items.map(m => (
                <li key={m.url}>
                  <a href={m.url} className="grid grid-cols-[8rem_1fr] gap-4 py-3.5 text-sm hover:bg-white">
                    <span className="font-mono text-graphite">{m.repo}</span>
                    <span>
                      <span className="line-clamp-1">{m.title}</span>
                      <span className="font-mono text-xs text-graphite">
                        @{m.author}, {relativeTime(m.at, d.now)}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="font-serif text-5xl leading-none tracking-[-0.01em]">Built here</h2>
            <p className="mt-4 max-w-md text-graphite">
              Security tools named in Kurdish, used around the world. Your coding agent can use them too.
            </p>
            <div className="mt-8">
              <CopyCommand command={skillsInstall} />
            </div>
            <ul className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-rule bg-rule">
              {projects.slice(0, 6).map(p => (
                <li key={p.name} className="bg-white">
                  <a href={p.repo} className="block h-full p-5 hover:bg-paper">
                    <span className="flex items-baseline justify-between font-mono">
                      {p.name}
                      <span className="text-xs text-graphite">
                        {d.stars.get(p.repo.split('/').pop()!.toLowerCase()) ?? 0} ★
                      </span>
                    </span>
                    <span className="mt-2 line-clamp-2 block text-sm text-graphite">{p.summary}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto mt-32 max-w-6xl px-5 pb-32">
          <ol className="grid gap-px overflow-hidden rounded-2xl border border-rule bg-rule md:grid-cols-3">
            {rules.map(r => (
              <li key={r.number} className="bg-white p-8">
                <span className="font-mono text-sm text-graphite">Rule #{r.number}</span>
                <h3 className="mt-6 font-serif text-4xl leading-none">{r.title}</h3>
                <p className="mt-4 text-graphite">{r.body}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </>
  )
}
