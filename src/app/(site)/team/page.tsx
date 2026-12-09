import type { Metadata } from 'next'
import { DitherPhoto } from '@/components/home/dither-photo'
import { PageHeader } from '@/components/page-header'
import { departments, members } from '@/lib/team'

export const metadata: Metadata = { title: 'People', description: 'The volunteers who run Happy Hacking Space.' }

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
      <section className="mx-auto max-w-7xl px-5 pt-24">
        <p className="max-w-xl text-lg text-[#a9a59d]">
          Nobody here was appointed. Each of them saw something that needed doing and did it. That is rule #2, and the list is open.
        </p>
      </section>
    </>
  )
}
