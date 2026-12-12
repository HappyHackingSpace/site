import type { Metadata } from 'next'
import Link from '@/i18n/link'
import { Suspense } from 'react'
import { EventCollection } from '@/components/events/event-collection'
import { PageHeader } from '@/components/page-header'
import { button, Label, Section, text } from '@/components/ui'
import { eventKinds, formatDate } from '@/lib/events'
import { partnered } from '@/lib/partnered'
import { getT } from '@/i18n/server'
import { fmt } from '@/i18n/rich'

export async function generateMetadata(): Promise<Metadata> {
  const { t, city } = await getT()
  return { title: t.events.hackathons.title, description: fmt(t.events.hackathons.metaDescription, { city }) }
}

export default async function HackathonsPage() {
  const { t, lang, city } = await getT()
  const tx = t.events.hackathons
  return (
    <>
      <PageHeader
        path="/hackathons" image={{ src: '/photos/codejam-hall.jpg', alt: '', focus: [0.5, 0.6] }}
        title={tx.title}
        lead={tx.lead}
      >
        <Link href="/projects/awesome-hackathon" className={button.secondary}>
          {tx.guide}
        </Link>
      </PageHeader>
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <EventCollection match={eventKinds.hackathons} empty={tx.empty} />
      </Suspense>
      <Section title={tx.partners.title} lead={fmt(tx.partners.lead, { city })} count={partnered.length}>
        <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 md:grid-cols-3">
          {partnered.map(h => (
            <li key={h.id} className="bg-basalt p-6">
              <Label>{formatDate(h.date, { month: 'long', year: 'numeric' }, lang)}</Label>
              <p className={`mt-2 ${text.h3}`}>{h.name}</p>
              <p className={`mt-2 text-[15px] ${text.body}`}>{tx.partners[h.id]}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
