import type { Metadata } from 'next'
import Image from 'next/image'
import Link from '@/i18n/link'
import { fmt, rich } from '@/i18n/rich'
import { getT } from '@/i18n/server'
import { Suspense } from 'react'
import { Photo } from '@/components/photo'
import { getContributors } from '@/lib/github'
import { org } from '@/lib/organization'
import { alumni, board, members, openAdvisorSeats, structure, teamOf, type Member, type Unit } from '@/lib/team'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return t.people.team.meta
}

export default async function TeamPage() {
  const { t, city } = await getT()
  const c = t.people.team
  return (
    <>
      <header className="relative isolate overflow-hidden border-b border-white/[0.08]">
        <Image src="/team/hhsteam.jpg" alt={c.photo} fill priority sizes="100vw" quality={70} className="-z-10 object-cover object-[25%_65%]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-basalt via-basalt/70 to-basalt/20" />
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-48 md:pt-72">
          <p className="font-pixel text-[12px] text-ash">
            <bdi dir="ltr">guest@hhs:~<span className="text-flag">/team</span>$</bdi>
          </p>
          <h1 className="mt-4 max-w-4xl text-[clamp(2.6rem,7vw,6rem)] font-semibold leading-[0.95] tracking-[-0.04em]">{c.title}</h1>
          <p className="mt-6 max-w-2xl text-lg text-chalk">{fmt(c.lead, { count: members.length })}</p>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 pt-20">
        <h2 className="text-2xl font-semibold tracking-tight">{c.board.title}</h2>
        <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {board.map(b => (
            <li key={b.name} className="flex items-center gap-5 rounded-xl border border-white/10 p-5">
              <Photo src={b.avatar} alt={b.name} sizes="128px" className="size-28 shrink-0 rounded-full" />
              <div className="min-w-0">
                <p className="text-xl font-semibold tracking-tight">{b.name}</p>
                <p className="mt-1 text-flag">{c.board.roles[b.role]}</p>
                <a href={`mailto:${b.email}`} className="mt-2 block truncate font-pixel text-[11px] text-ash hover:text-white">
                  {b.email}
                </a>
              </div>
            </li>
          ))}
        </ul>
        <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {Array.from({ length: openAdvisorSeats }, (_, i) => (
            <li key={i} className="flex items-center gap-4 rounded-xl border border-dashed border-white/15 p-5">
              {/* An empty seat is drawn as a glider waiting to move in. */}
              <svg viewBox="0 0 3 3" className="size-14 shrink-0 rounded-full border border-dashed border-white/15 p-4 text-shade" aria-hidden>
                {[[1, 0], [2, 1], [0, 2], [1, 2], [2, 2]].map(([x, y]) => (
                  <rect key={`${x}${y}`} x={x} y={y} width="0.86" height="0.86" fill="currentColor" />
                ))}
              </svg>
              <div>
                <p className="font-medium text-dust">{c.board.seat}</p>
                <p className="text-sm text-flag/80">{c.board.seatRole}</p>
                <p className="mt-1 text-sm text-ash">
                  {rich(c.board.seatAsk, {
                    a: chunk => (
                      <a href={`mailto:${org.email}`} className="underline decoration-white/20 underline-offset-4 hover:text-white">
                        {chunk}
                      </a>
                    )
                  })}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {(Object.keys(structure) as Unit[]).map(unit => (
        <section key={unit} id={unit} className="mx-auto max-w-7xl px-5 pt-24">
          <div className="grid grid-cols-1 gap-4 border-t border-white/10 pt-8 md:grid-cols-[16rem_1fr]">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">{c.units[unit].title}</h2>
              <p className="mt-2 text-dust">{fmt(c.units[unit].lead, { city })}</p>
            </div>
            <div className="min-w-0 space-y-14">
              {structure[unit].map(team => {
                const people = teamOf(team)
                const tc = c.teams[team]
                return (
                  <div key={team}>
                    <h3 className="flex items-baseline gap-3 text-xl font-semibold tracking-tight">
                      {tc.title}
                      {people.length > 0 && <span className="font-pixel text-[12px] font-normal text-ash">{people.length}</span>}
                    </h3>
                    {tc.lead && <p className="mt-1 text-sm text-ash">{tc.lead}</p>}
                    {people.length ? (
                      <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
                        {people.map(m => (
                          <MemberCard key={m.name} m={m} more={c.more} />
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-6 rounded-xl border border-dashed border-white/15 p-5 text-sm text-dust">
                        {rich(c.leadsSoon, {
                          a: chunk => (
                            <Link href="/clubs" className="text-flag hover:underline">
                              {chunk}
                            </Link>
                          )
                        })}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      ))}

      <Suspense fallback={<div className="min-h-96" />}>
        <Shippers />
      </Suspense>

      {alumni.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pt-24">
          <h2 className="text-2xl font-semibold tracking-tight">{c.alumni.title}</h2>
          <p className="mt-2 max-w-xl text-dust">{c.alumni.lead}</p>
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
            {alumni.map(m => (
              <li key={m.name}>
                <span className="font-medium">{m.name}</span>
                <span className="ms-2 font-pixel text-[11px] text-ash">{m.role}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-5 pt-24">
        <p className="max-w-xl text-lg text-dust">{c.outro}</p>
      </section>
    </>
  )
}

function MemberCard({ m, more }: { m: Member; more: string }) {
  const email = m.email && (m.email.includes('@') ? m.email : `${m.email}@happyhacking.space`)
  return (
    <li>
      <Photo src={m.avatar} alt={m.name} sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw" className="aspect-[4/5]" />
      <p className="mt-3 font-medium leading-tight">
        {m.name}
        {m.pronouns && <span className="ms-2 font-pixel text-[10px] font-normal text-ash">{m.pronouns}</span>}
      </p>
      <p className="mt-0.5 text-sm leading-snug text-flag/80">{m.role}</p>
      {(email || m.website) && (
        <p className="mt-1 flex flex-wrap gap-x-3 font-pixel text-[10px] text-ash">
          {email && (
            <a href={`mailto:${email}`} className="hover:text-white">
              {email}
            </a>
          )}
          {m.website && (
            <a href={m.website} className="hover:text-white">
              {m.website.replace(/^https?:\/\//, '')}
            </a>
          )}
        </p>
      )}
      {m.bio && (
        <details className="mt-2 text-sm text-dust">
          <summary className="cursor-pointer font-pixel text-[11px] text-ash hover:text-flag">{more}</summary>
          <p className="mt-2 leading-relaxed">{m.bio}</p>
        </details>
      )}
    </li>
  )
}

async function Shippers() {
  const [people, { t }] = await Promise.all([getContributors(), getT()])
  if (!people.length) return null
  const c = t.people.team.shippers
  const cm = t.people.team.community
  return (
    <section id="community" className="mx-auto max-w-7xl px-5 pt-24">
      <div className="border-t border-white/10 pt-8">
        <h2 className="text-3xl font-semibold tracking-tight">{cm.title}</h2>
        <p className="mt-2 text-dust">{cm.lead}</p>
      </div>
      <h3 className="mt-10 flex items-baseline gap-3 text-xl font-semibold tracking-tight">
        {c.title}
        <span className="font-pixel text-[12px] font-normal text-ash">{people.length}</span>
      </h3>
      <p className="mt-1 max-w-xl text-sm text-ash">{c.lead}</p>
      <ul className="mt-8 grid grid-cols-[repeat(auto-fill,minmax(4.5rem,1fr))] gap-3">
        {people.map(p => (
          <li key={p.login}>
            <Link
              href={`/?who=${encodeURIComponent(p.login)}`}
              className="group block text-center"
              title={fmt(p.repos === 1 ? c.tipOne : c.tipOther, { login: p.login, commits: p.commits, repos: p.repos })}
            >
              <Image src={`https://github.com/${p.login}.png?size=96`} alt="" width={64} height={64} className="mx-auto size-14 rounded-full" />
              <span className="mt-1.5 block truncate font-pixel text-[10px] text-ash group-hover:text-flag">{p.login}</span>
              <span className="block font-pixel text-[10px] text-flag/80">{p.commits}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
