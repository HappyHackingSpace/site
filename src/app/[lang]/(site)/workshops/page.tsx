import type { Metadata } from 'next'
import { Suspense } from 'react'
import { EventCollection } from '@/components/events/event-collection'
import { PageHeader } from '@/components/page-header'
import { eventKinds } from '@/lib/events'
import { getT } from '@/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return { title: t.events.workshops.title, description: t.events.workshops.metaDescription }
}

export default async function WorkshopsPage() {
  const { t } = await getT()
  const tx = t.events.workshops
  return (
    <>
      <PageHeader
        path="/workshops" image={{ src: '/photos/workshop-room.jpg', alt: '', focus: [0.5, 0.55] }}
        title={tx.title}
        lead={tx.lead}
      />
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <EventCollection match={eventKinds.workshops} empty={tx.empty} />
      </Suspense>
    </>
  )
}
