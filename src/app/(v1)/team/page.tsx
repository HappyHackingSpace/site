import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHeader } from '@/components/page-header'
import { departments, members } from '@/lib/team'

export const metadata: Metadata = { title: 'Team', description: 'The people who run Happy Hacking Space.' }

export default function TeamPage() {
  const groups = Object.entries(departments)
    .map(([key, label]) => ({ label, people: members.filter(m => m.department === key) }))
    .filter(g => g.people.length)
  return (
    <>
      <PageHeader title="Team" lead="Volunteers who lead clubs, run the space and keep the Tuesdays going." />
      {groups.map(g => (
        <section key={g.label} className="mx-auto max-w-6xl px-5 pt-16">
          <h2 className="mb-6 text-xl font-semibold">{g.label}</h2>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
            {g.people.map(m => (
              <li key={m.name}>
                <Image
                  src={m.avatar}
                  alt=""
                  width={400}
                  height={400}
                  className="aspect-square w-full rounded-lg object-cover grayscale transition duration-300 hover:grayscale-0"
                />
                <p className="mt-3 font-medium">{m.name}</p>
                <p className="text-sm text-dust">{m.role}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
