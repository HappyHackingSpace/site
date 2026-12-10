import type { Metadata } from 'next'
import Image from 'next/image'
import Link from '@/i18n/link'
import { fmt } from '@/i18n/rich'
import { getT } from '@/i18n/server'
import { Suspense } from 'react'
import { DitherPhoto } from '@/components/home/dither-photo'
import { PageHeader } from '@/components/page-header'
import { getContributors } from '@/lib/github'
import { alumni, departments, members, type Department } from '@/lib/team'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return t.people.team.meta
}

export default async function TeamPage() {
  const { t } = await getT()
  const c = t.people.team
  const groups = (Object.keys(departments) as Department[])
    .map(key => ({ label: c.departments[key], people: members.filter(m => m.department === key) }))
    .filter(g => g.people.length)
  return (
    <>
      <PageHeader path="/team" title={c.title} lead={fmt(c.lead, { count: members.length })} />
      {groups.map(g => (
        <section key={g.label} className="mx-auto max-w-7xl px-5 pt-20">
          <h2 className="flex items-baseline gap-3 text-2xl font-semibold tracking-tight">
            {g.label}
            <span className="font-pixel text-[12px] font-normal text-ash">{g.people.length}</span>
          </h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
            {g.people.map(m => (
              <li key={m.name}>
                <DitherPhoto src={m.avatar} alt={m.name} className="aspect-[4/5]" />
                <p className="mt-3 font-medium leading-tight">{m.name}</p>
                <p className="font-pixel text-[11px] text-ash">{m.role}</p>
              </li>
            ))}
          </ul>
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
                <span className="ml-2 font-pixel text-[11px] text-ash">{m.role}</span>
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

async function Shippers() {
  const [people, { t }] = await Promise.all([getContributors(), getT()])
  if (!people.length) return null
  const c = t.people.team.shippers
  return (
    <section className="mx-auto max-w-7xl px-5 pt-24">
      <h2 className="flex items-baseline gap-3 text-2xl font-semibold tracking-tight">
        {c.title}
        <span className="font-pixel text-[12px] font-normal text-ash">{people.length}</span>
      </h2>
      <p className="mt-2 max-w-xl text-dust">{c.lead}</p>
      <ul className="mt-8 grid grid-cols-[repeat(auto-fill,minmax(4.5rem,1fr))] gap-3">
        {people.map(p => (
          <li key={p.login}>
            <Link
              href={`/?who=${encodeURIComponent(p.login)}`}
              className="group block text-center"
              title={fmt(p.repos === 1 ? c.tipOne : c.tipOther, { login: p.login, commits: p.commits, repos: p.repos })}
            >
              <Image
                src={`https://github.com/${p.login}.png?size=96`}
                alt=""
                width={64}
                height={64}
                className="mx-auto size-14 rounded-full grayscale transition group-hover:grayscale-0"
              />
              <span className="mt-1.5 block truncate font-pixel text-[10px] text-ash group-hover:text-flag">{p.login}</span>
              <span className="block font-pixel text-[10px] text-flag/80">{p.commits}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
