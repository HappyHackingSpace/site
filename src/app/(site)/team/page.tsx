import type { Metadata } from 'next'
import Image from 'next/image'
import { Suspense } from 'react'
import { DitherPhoto } from '@/components/home/dither-photo'
import { PageHeader } from '@/components/page-header'
import { getContributors } from '@/lib/github'
import { alumni, departments, members } from '@/lib/team'

export const metadata: Metadata = { title: 'People', description: 'The volunteers who run Happy Hacking Space, and everyone who ships with them.' }

export default function TeamPage() {
  const groups = Object.entries(departments)
    .map(([key, label]) => ({ label, people: members.filter(m => m.department === key) }))
    .filter(g => g.people.length)
  return (
    <>
      <PageHeader
        path="/team"
        title="People"
        lead={`${members.length} volunteers lead the clubs, run the space and keep the Tuesdays going. Point at a face to meet them properly.`}
      />
      {groups.map(g => (
        <section key={g.label} className="mx-auto max-w-7xl px-5 pt-20">
          <h2 className="flex items-baseline gap-3 text-2xl font-semibold tracking-tight">
            {g.label}
            <span className="font-pixel text-[12px] font-normal text-[#7d7a74]">{g.people.length}</span>
          </h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
            {g.people.map(m => (
              <li key={m.name}>
                <DitherPhoto src={m.avatar} alt={m.name} className="aspect-[4/5]" />
                <p className="mt-3 font-medium leading-tight">{m.name}</p>
                <p className="font-pixel text-[11px] text-[#7d7a74]">{m.role}</p>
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
          <h2 className="text-2xl font-semibold tracking-tight">Thank you</h2>
          <p className="mt-2 max-w-xl text-[#a9a59d]">They built part of what is here, then handed it on.</p>
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
            {alumni.map(m => (
              <li key={m.name}>
                <span className="font-medium">{m.name}</span>
                <span className="ml-2 font-pixel text-[11px] text-[#7d7a74]">{m.role}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-5 pt-24">
        <p className="max-w-xl text-lg text-[#a9a59d]">
          Nobody here was appointed. Each of them saw something that needed doing and did it. That is rule #2, and the list is open.
        </p>
      </section>
    </>
  )
}

async function Shippers() {
  const people = await getContributors()
  if (!people.length) return null
  return (
    <section className="mx-auto max-w-7xl px-5 pt-24">
      <h2 className="flex items-baseline gap-3 text-2xl font-semibold tracking-tight">
        Everyone who has shipped code here
        <span className="font-pixel text-[12px] font-normal text-[#7d7a74]">{people.length}</span>
      </h2>
      <p className="mt-2 max-w-xl text-[#a9a59d]">Anyone with a commit in one of our open source projects. Titles are optional; commits are not.</p>
      <ul className="mt-8 grid grid-cols-[repeat(auto-fill,minmax(4.5rem,1fr))] gap-3">
        {people.map(p => (
          <li key={p.login}>
            <a href={`https://github.com/${p.login}`} className="group block text-center" title={`@${p.login}: ${p.commits} commits in ${p.repos} ${p.repos === 1 ? 'project' : 'projects'}`}>
              <Image
                src={`https://github.com/${p.login}.png?size=96`}
                alt=""
                width={64}
                height={64}
                className="mx-auto size-14 rounded-full grayscale transition group-hover:grayscale-0"
              />
              <span className="mt-1.5 block truncate font-pixel text-[10px] text-[#7d7a74] group-hover:text-flag">{p.login}</span>
              <span className="block font-pixel text-[10px] text-flag/80">{p.commits}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
