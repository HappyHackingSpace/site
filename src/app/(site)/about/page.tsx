import type { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'
import { PageHeader } from '@/components/page-header'
import { lineage } from '@/lib/culture'
import { formatDate, getPast } from '@/lib/events'
import { links } from '@/lib/links'
import { org, registry, identityStatement } from '@/lib/organization'

export const metadata: Metadata = {
  title: 'About',
  description: 'Happy Hacking Space is a nonprofit hackerspace in Diyarbakır, Türkiye, and where it comes from.'
}

const faq = [
  ['What is HHS?', `A nonprofit community of hackers, crafters and explorers in Mesopotamia who build together. ${identityStatement}`],
  ['How can I join?', 'Join the WhatsApp community or come to one of the physical events. That is it.'],
  ['Is it free?', 'Yes. Joining and most events are free. Some special workshops may ask you to cover material costs.'],
  ['Do I need to know how to code?', 'No. Beginners are the point. Bring curiosity and read the three rules.'],
  ['Can I run an event or start a project?', 'Yes. That is rule #2, do-ocracy: if you want it done, do it. Rule #3 says teach what you learn.']
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        path="/about"
        title="A home for hackers in Mesopotamia"
        lead="Hackers, crafters and explorers who build things together in Diyarbakır and online. Here is what we mean by hacking, and where it comes from."
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-5 pt-20 md:grid-cols-2">
        <div>
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-none tracking-[-0.04em]">What we mean by hacking</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-[#a9a59d]">
            Exploring the edges of what is possible with a playful spirit. Taking things apart to see how they work, building the thing nobody
            asked for, and sharing what you learned. The word started on a model railroad in 1955, and it still means that here.
          </p>
        </div>
        <ul className="grid content-start gap-3 text-[17px]">
          {[
            'HHS Weekly, every Tuesday at 19:00, in the space and online.',
            'Open Source Fridays, where we pick a project and ship.',
            'Workshops on Git, Docker, 3D printing, AI and electronics.',
            'Clubs for books, games, sports, English and competitive programming.',
            'Open-source security tools, built and maintained by members.'
          ].map(l => (
            <li key={l} className="flex gap-3 border-b border-white/[0.08] pb-3">
              <span className="mt-2 size-1.5 shrink-0 bg-flag" />
              {l}
            </li>
          ))}
        </ul>
      </section>

      <section className="pt-28">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-none tracking-[-0.04em]">The lineage</h2>
          <p className="mt-3 max-w-xl text-[#a9a59d]">Scroll sideways. Each entry opens its story.</p>
        </div>
        <ol className="mt-10 flex snap-x gap-px overflow-x-auto border-y border-white/[0.08] bg-white/[0.08] [scrollbar-width:thin] md:px-[max(1.25rem,calc((100vw_-_80rem)/2_+_1.25rem))]">
          {lineage.map(l => (
            <li key={l.when} className="w-72 shrink-0 snap-start bg-[#0a0a0b] md:w-80">
              <Link href={`/culture#${l.id}`} className="group block h-full p-6">
                <span className="font-dot text-5xl font-black text-flag">{l.when}</span>
                <p className="mt-4 leading-relaxed text-[#cfcabf] group-hover:text-white">{l.what}</p>
              </Link>
            </li>
          ))}
          <li className="w-72 shrink-0 snap-start bg-flag text-[#0a0a0b] md:w-80">
            <Suspense fallback={<div className="p-6" />}>
              <Founded />
            </Suspense>
          </li>
        </ol>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 pt-28 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-none tracking-[-0.04em]">Questions</h2>
          <div className="mt-8 border-t border-white/[0.08]">
            {faq.map(([q, a]) => (
              <details key={q} className="group border-b border-white/[0.08] py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-medium">
                  {q}
                  <span className="font-pixel text-flag transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-2xl leading-relaxed text-[#a9a59d]">{a}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-[#a9a59d]">
            Still curious? <Link href="/visit" className="text-white underline decoration-flag underline-offset-4">Plan a first visit</Link> or{' '}
            <a href={links.join} className="text-white underline decoration-flag underline-offset-4">join the community</a>.
          </p>
        </div>
        <aside id="legal" className="h-fit scroll-mt-24 rounded-xl border border-white/10 p-6 text-sm">
          <h2 className="font-pixel text-[12px] text-flag">legal identity</h2>
          <p className="mt-3 text-[#a9a59d]">{identityStatement}</p>
          <dl className="mt-5 space-y-4">
            <div>
              <dt className="text-[#7d7a74]">Legal name</dt>
              <dd className="mt-1">{org.legalName}</dd>
            </div>
            <div>
              <dt className="text-[#7d7a74]">Registry</dt>
              <dd className="mt-1 font-pixel">{registry}</dd>
            </div>
            <div>
              <dt className="text-[#7d7a74]">Address</dt>
              <dd className="mt-1">
                {org.address.lines.map(l => (
                  <span key={l} className="block">{l}</span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-[#7d7a74]">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${org.email}`} className="hover:text-flag">{org.email}</a>
              </dd>
            </div>
          </dl>
        </aside>
      </section>
    </>
  )
}

async function Founded() {
  const first = (await getPast()).at(-1)
  return (
    <Link href={first ? `/events/${first.slug}` : '/events'} className="block h-full p-6">
      <span className="font-dot text-5xl font-black">{first ? formatDate(first.start, { year: 'numeric' }) : '2022'}</span>
      <p className="mt-4 leading-relaxed">
        Happy Hacking Space holds its first event in Diyarbakır{first ? `: ${first.title}` : ''}. The line continues with you.
      </p>
    </Link>
  )
}
