import type { Metadata } from 'next'
import { Suspense } from 'react'
import { EventCollection } from '@/components/events/event-collection'
import { PageHeader } from '@/components/page-header'
import { eventKinds } from '@/lib/events'
import { getT } from '@/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return { title: t.events.amas.metaTitle, description: t.events.amas.metaDescription }
}

export default async function AmasPage() {
  const { t } = await getT()
  const tx = t.events.amas
  return (
    <>
      <PageHeader
        path="/amas"
        title={tx.title}
        lead={tx.lead}
      />
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <EventCollection match={eventKinds.amas} empty={tx.empty} />
      </Suspense>
    </>
  )
}
