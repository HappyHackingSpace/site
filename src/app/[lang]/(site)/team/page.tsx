import type { Metadata } from 'next'
import Image from 'next/image'
import Link from '@/i18n/link'
import { fmt, rich } from '@/i18n/rich'
import { getT } from '@/i18n/server'
import { Suspense } from 'react'
import { Photo } from '@/components/photo'
import { PageHeader } from '@/components/page-header'
import { Label, Panel, Section, text } from '@/components/ui'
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
      <PageHeader path="/team" title={c.title} lead={fmt(c.lead, { count: members.length })} image={{ src: '/team/hhsteam.jpg', alt: c.photo, position: 'object-[25%_65%]' }} />

      <Section title={c.board.title}>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {board.map(b => (
            <Panel key={b.name} as="li" className="flex items-center gap-5">
              <Photo src={b.avatar} alt={b.name} sizes="128px" className="size-28 shrink-0 rounded-full" />
              <div className="min-w-0">
                <p className={text.h3}>{b.name}</p>
                <p className="mt-1 text-dust">{c.board.roles[b.role]}</p>
                <a href={`mailto:${b.email}`} className={`mt-2 block truncate ${text.label} hover:text-white`}>
                  {b.email}
                </a>
              </div>
            </Panel>
          ))}
        </ul>
        <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {Array.from({ length: openAdvisorSeats }, (_, i) => (
            <Panel key={i} as="li" dashed className="flex items-center gap-4">
              {/* An empty seat is drawn as a glider waiting to move in. */}
              <svg viewBox="0 0 3 3" className="size-14 shrink-0 rounded-full border border-dashed border-white/15 p-4 text-shade" aria-hidden>
                {[[1, 0], [2, 1], [0, 2], [1, 2], [2, 2]].map(([x, y]) => (
                  <rect key={`${x}${y}`} x={x} y={y} width="0.86" height="0.86" fill="currentColor" />
                ))}
              </svg>
              <div className="min-w-0">
                <p className="font-medium text-dust">{c.board.seat}</p>
                <Label>{c.board.seatRole}</Label>
                <p className="mt-1 text-sm text-ash">
                  {rich(c.board.seatAsk, {
                    a: chunk => (
                      <a href={`mailto:${org.email}`} className={text.link}>
                        {chunk}
                      </a>
                    )
                  })}
                </p>
              </div>
            </Panel>
          ))}
        </ul>
      </Section>

      {(Object.keys(structure) as Unit[]).map(unit => (
        <Section key={unit} id={unit} title={c.units[unit].title} lead={fmt(c.units[unit].lead, { city })}>
          <div className="space-y-14">
            {structure[unit].map(team => {
              const people = teamOf(team)
              const tc = c.teams[team]
              return (
                <div key={team}>
                  <h3 className={`flex items-baseline gap-3 ${text.h3}`}>
                    {tc.title}
                    {people.length > 0 && <span className={`${text.label} font-normal tracking-normal`}>{people.length}</span>}
                  </h3>
                  {tc.lead && <p className="mt-1 text-sm text-ash">{tc.lead}</p>}
                  {people.length ? (
                    <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
                      {people.map(m => (
                        <MemberCard key={m.name} m={m} more={c.more} />
                      ))}
                    </ul>
                  ) : (
                    <Panel dashed className="mt-6 text-sm text-dust">
                      {rich(c.leadsSoon, {
                        a: chunk => (
                          <Link href="/clubs" className={text.link}>
                            {chunk}
                          </Link>
                        )
                      })}
                    </Panel>
                  )}
                </div>
              )
            })}
          </div>
        </Section>
      ))}

      <Suspense fallback={<div className="min-h-96" />}>
        <Shippers />
      </Suspense>

      {alumni.length > 0 && (
        <Section title={c.alumni.title} lead={c.alumni.lead}>
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {alumni.map(m => (
              <li key={m.name}>
                <span className="font-medium">{m.name}</span>
                <span className={`ms-2 ${text.label}`}>{m.role}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section>
        <p className={`max-w-xl ${text.lead}`}>{c.outro}</p>
      </Section>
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
        {m.pronouns && <span className={`ms-2 ${text.label} font-normal`}>{m.pronouns}</span>}
      </p>
      <p className="mt-0.5 text-sm leading-snug text-dust">{m.role}</p>
      {(email || m.website) && (
        <p className={`mt-1 flex min-w-0 flex-wrap gap-x-3 break-all ${text.label}`}>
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
          <summary className={`cursor-pointer ${text.label} hover:text-flag`}>{more}</summary>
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
    <Section id="community" title={cm.title} lead={cm.lead}>
      <h3 className={`flex items-baseline gap-3 ${text.h3}`}>
        {c.title}
        <span className={`${text.label} font-normal tracking-normal`}>{people.length}</span>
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
              <span className={`mt-1.5 block truncate ${text.label} group-hover:text-flag`}>{p.login}</span>
              <span className="block font-pixel text-[12px] text-flag">{p.commits}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  )
}
