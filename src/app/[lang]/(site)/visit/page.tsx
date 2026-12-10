import type { Metadata } from 'next'
import Link from '@/i18n/link'
import { Suspense } from 'react'
import { DoorDot } from '@/components/live/live'
import { PageHeader } from '@/components/page-header'
import { formatDate, getUpcoming } from '@/lib/events'
import { directionsUrl } from '@/lib/places'
import { links } from '@/lib/links'
import { org } from '@/lib/organization'
import { getT } from '@/i18n/server'
import { fmt, rich } from '@/i18n/rich'

export async function generateMetadata(): Promise<Metadata> {
  const { t, city } = await getT()
  return { title: t.visit.metaTitle, description: fmt(t.visit.metaDescription, { city }) }
}

const steps = [
  ['join', links.join],
  ['pick', '/events'],
  ['show', '/rules'],
  ['act', '/projects']
] as const

export default async function VisitPage() {
  const { t } = await getT()
  const tx = t.visit
  return (
    <>
      <PageHeader
        path="/visit"
        title={tx.title}
        lead={tx.lead}
      />
      <section className="mx-auto grid grid-cols-1 max-w-7xl gap-4 px-5 pt-16 md:grid-cols-3">
        <Suspense fallback={<div className="rounded-xl border border-white/10 p-6" />}>
          <NextOne />
        </Suspense>
        <div className="rounded-xl border border-white/10 p-6">
          <p className="font-pixel text-[12px] text-flag">{tx.where}</p>
          <address className="mt-4 text-lg not-italic leading-snug">
            {org.address.lines.map(l => (
              <span key={l} className="block">{l}</span>
            ))}
          </address>
          <a href={directionsUrl('HQ')!} className="mt-4 inline-block text-sm text-white underline decoration-flag underline-offset-4">
            {tx.directions}
          </a>
          <p className="mt-4 text-sm text-ash">{tx.elsewhere}</p>
          <p className="mt-4 font-pixel text-[11px] text-dust">
            <DoorDot />
          </p>
        </div>
        <div className="rounded-xl border border-white/10 p-6">
          <p className="font-pixel text-[12px] text-flag">{tx.bring.label}</p>
          <ul className="mt-4 space-y-2 text-lg leading-snug">
            <li>{tx.bring.curiosity}</li>
            <li>{tx.bring.laptop}</li>
            <li>{tx.bring.question}</li>
          </ul>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 pt-20">
        <ol className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 md:grid-cols-4">
          {steps.map(([key, href], i) => (
            <li key={key} className="bg-basalt">
              <Link href={href} className="group block h-full p-6">
                <span className="font-dot text-5xl font-black text-flag">{i + 1}</span>
                <h2 className="mt-4 text-xl font-semibold tracking-tight group-hover:text-flag">{tx.steps[key].title}</h2>
                <p className="mt-2 text-dust">{tx.steps[key].body}</p>
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <section className="mx-auto max-w-7xl px-5 pt-20">
        <h2 className="text-2xl font-semibold tracking-tight">{tx.contact.title}</h2>
        <p className="mt-3 max-w-xl text-dust">
          {rich(
            tx.contact.body,
            {
              a: chunk => (
                <a href={`mailto:${org.email}`} className="text-white underline decoration-flag underline-offset-4">
                  {chunk}
                </a>
              )
            },
            { email: org.email }
          )}
        </p>
      </section>
    </>
  )
}

async function NextOne() {
  const [upcoming, { t, lang }] = await Promise.all([getUpcoming(), getT()])
  const next = upcoming[0]
  return (
    <div className="rounded-xl border border-flag/50 bg-flag/[0.06] p-6">
      <p className="font-pixel text-[12px] text-flag">{t.visit.when}</p>
      {next ? (
        <Link href={`/events/${next.slug}`} className="group mt-4 block">
          <span className="block font-dot text-4xl font-black leading-none text-flag">
            {formatDate(next.start, { weekday: 'short', hour: '2-digit', minute: '2-digit' }, lang)}
          </span>
          <span className="mt-3 block text-lg font-medium group-hover:text-flag">{next.title}</span>
          <span className="block text-sm text-dust">
            {formatDate(next.start, { day: 'numeric', month: 'long' }, lang)}, {next.location}
          </span>
        </Link>
      ) : null}
      {next && directionsUrl(next.location) ? (
        <a href={directionsUrl(next.location)!} className="mt-3 inline-block text-sm text-white underline decoration-flag underline-offset-4">
          {fmt(t.visit.directionsTo, { place: next.location })}
        </a>
      ) : null}
      {!next && <p className="mt-4 text-lg">{t.visit.fallback}</p>}
    </div>
  )
}
