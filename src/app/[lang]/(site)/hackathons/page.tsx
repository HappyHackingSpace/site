import type { Metadata } from 'next'
import Link from '@/i18n/link'
import { Suspense } from 'react'
import { EventCollection } from '@/components/events/event-collection'
import { PageHeader } from '@/components/page-header'
import { eventKinds } from '@/lib/events'

export const metadata: Metadata = { title: 'Hackathons', description: 'Hackathons and code jams run by Happy Hacking Space in Diyarbakır.' }

export default function HackathonsPage() {
  return (
    <>
      <PageHeader
        path="/hackathons"
        title="Hackathons"
        lead="A weekend, a problem from this city, and a room of people who decide to build the answer. Cultural heritage, transport, code jams."
      >
        <Link href="/projects/awesome-hackathon" className="rounded-full border border-white/20 px-4 py-2 font-pixel text-[12px] hover:border-flag hover:text-flag">
          our guide to winning one
        </Link>
      </PageHeader>
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <EventCollection match={eventKinds.hackathons} empty="No hackathon is scheduled right now. Want to run one? That is rule #2." />
      </Suspense>
    </>
  )
}
