import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/page-header'
import { links } from '@/lib/links'
import { org, registry } from '@/lib/organization'

export const metadata: Metadata = { title: 'Support', description: 'How to support Happy Hacking Space: time, skills, space and hardware.' }

const ways = [
  ['Teach something', 'Run a workshop or give a talk. Everything we know, someone here taught us.', '/workshops'],
  ['Ship code', 'Every tool is open source. Pick an issue and open a pull request.', '/projects'],
  ['Host us', 'A room, a café corner or a lab for an evening is how events happen.', `mailto:${org.email}`],
  ['Lend hardware', 'Laptops for people who do not have one, boards, printers, parts.', `mailto:${org.email}`],
  ['Sponsor an event', 'Tea, food and prizes for a hackathon or a workshop weekend.', `mailto:${org.email}`],
  ['Bring people', 'Tell one curious person about Tuesdays. That is how most of us came.', links.join]
]

export default function SupportPage() {
  return (
    <>
      <PageHeader
        path="/support"
        title="Support"
        lead="We do not accept monetary donations right now. What keeps the space running is time, skills, rooms and hardware, and all of those we gladly take."
      />
      <section className="mx-auto max-w-7xl px-5 pt-16">
        <ul className="grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {ways.map(([title, body, href]) => (
            <li key={title} className="bg-[#0a0a0b]">
              <a href={href} className="group block h-full p-6">
                <h2 className="text-xl font-semibold tracking-tight group-hover:text-flag">{title}</h2>
                <p className="mt-2 text-[#a9a59d]">{body}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section id="volunteer" className="mx-auto grid max-w-7xl scroll-mt-24 gap-10 px-5 pt-24 md:grid-cols-2">
        <div>
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-none tracking-[-0.04em]">Open roles</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-[#a9a59d]">
            There are no paid positions, and no open roles to apply for right now. Every role here is volunteer, and most of them started
            because someone did the work before anyone asked. That is do-ocracy.
          </p>
          <Link href="/team" className="mt-5 inline-block text-white underline decoration-flag underline-offset-4">Meet the people who did</Link>
        </div>
        <div className="rounded-xl border border-white/10 p-6 text-sm text-[#a9a59d]">
          <p className="font-pixel text-[12px] text-flag">for institutions</p>
          <p className="mt-3">
            {org.publicName} is the public name of {org.legalName}, a nonprofit association registered in Türkiye ({registry}). Partnership
            and grant enquiries go to <a href={`mailto:${org.email}`} className="text-white hover:text-flag">{org.email}</a>.
          </p>
        </div>
      </section>
    </>
  )
}
