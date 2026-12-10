import type { Metadata } from 'next'
import Link from '@/i18n/link'
import { Suspense } from 'react'
import { DoorDot } from '@/components/live/live'
import { PageHeader } from '@/components/page-header'
import { formatDate, getUpcoming } from '@/lib/events'
import { directionsUrl } from '@/lib/places'
import { links } from '@/lib/links'
import { org } from '@/lib/organization'

export const metadata: Metadata = {
  title: 'Visit',
  description: 'Your first visit to Happy Hacking Space in Diyarbakır: when, where and what to bring.'
}

const steps = [
  ['Join the community', 'The WhatsApp community is where every event is announced.', links.join],
  ['Pick an event', 'HHS Weekly on Tuesdays is the easiest start.', '/events'],
  ['Show up', 'Say it is your first time. Read the three rules on the way.', '/rules'],
  ['Do something', 'Fix a bug, ask a question, teach what you know. That is membership.', '/projects']
]

export default function VisitPage() {
  return (
    <>
      <PageHeader
        path="/visit"
        title="Your first visit"
        lead="There is no application and no fee. Pick an event, show up, say it is your first time. Someone will show you around."
      />
      <section className="mx-auto grid max-w-7xl gap-4 px-5 pt-16 md:grid-cols-3">
        <Suspense fallback={<div className="rounded-xl border border-white/10 p-6" />}>
          <NextOne />
        </Suspense>
        <div className="rounded-xl border border-white/10 p-6">
          <p className="font-pixel text-[12px] text-flag">where</p>
          <address className="mt-4 text-lg not-italic leading-snug">
            {org.address.lines.map(l => (
              <span key={l} className="block">{l}</span>
            ))}
          </address>
          <a href={directionsUrl('HQ')!} className="mt-4 inline-block text-sm text-white underline decoration-flag underline-offset-4">
            Get directions
          </a>
          <p className="mt-4 text-sm text-ash">Some events happen in cafés or online. Each event page says where.</p>
          <p className="mt-4 font-pixel text-[11px] text-dust">
            <DoorDot />
          </p>
        </div>
        <div className="rounded-xl border border-white/10 p-6">
          <p className="font-pixel text-[12px] text-flag">bring</p>
          <ul className="mt-4 space-y-2 text-lg leading-snug">
            <li>Curiosity.</li>
            <li>A laptop if you have one. If not, come anyway.</li>
            <li>A question you have been stuck on.</li>
          </ul>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 pt-20">
        <ol className="grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 md:grid-cols-4">
          {steps.map(([title, body, href], i) => (
            <li key={title} className="bg-basalt">
              <Link href={href} className="group block h-full p-6">
                <span className="font-dot text-5xl font-black text-flag">{i + 1}</span>
                <h2 className="mt-4 text-xl font-semibold tracking-tight group-hover:text-flag">{title}</h2>
                <p className="mt-2 text-dust">{body}</p>
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <section className="mx-auto max-w-7xl px-5 pt-20">
        <h2 className="text-2xl font-semibold tracking-tight">Get in touch first</h2>
        <p className="mt-3 max-w-xl text-dust">
          Questions before you come, a talk you want to give, or a school group to bring: write to{' '}
          <a href={`mailto:${org.email}`} className="text-white underline decoration-flag underline-offset-4">{org.email}</a>.
        </p>
      </section>
    </>
  )
}

async function NextOne() {
  const next = (await getUpcoming())[0]
  return (
    <div className="rounded-xl border border-flag/50 bg-flag/[0.06] p-6">
      <p className="font-pixel text-[12px] text-flag">when</p>
      {next ? (
        <Link href={`/events/${next.slug}`} className="group mt-4 block">
          <span className="block font-dot text-4xl font-black leading-none text-flag">
            {formatDate(next.start, { weekday: 'short', hour: '2-digit', minute: '2-digit' })}
          </span>
          <span className="mt-3 block text-lg font-medium group-hover:text-flag">{next.title}</span>
          <span className="block text-sm text-dust">
            {formatDate(next.start, { day: 'numeric', month: 'long' })}, {next.location}
          </span>
        </Link>
      ) : null}
      {next && directionsUrl(next.location) ? (
        <a href={directionsUrl(next.location)!} className="mt-3 inline-block text-sm text-white underline decoration-flag underline-offset-4">
          Directions to {next.location}
        </a>
      ) : null}
      {!next && <p className="mt-4 text-lg">HHS Weekly, every Tuesday at 19:00.</p>}
    </div>
  )
}
