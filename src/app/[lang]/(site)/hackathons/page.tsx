import type { Metadata } from 'next'
import Link from '@/i18n/link'
import { Suspense } from 'react'
import { EventCollection } from '@/components/events/event-collection'
import { PageHeader } from '@/components/page-header'
import { button } from '@/components/ui'
import { eventKinds } from '@/lib/events'
import { getT } from '@/i18n/server'
import { fmt } from '@/i18n/rich'

export async function generateMetadata(): Promise<Metadata> {
  const { t, city } = await getT()
  return { title: t.events.hackathons.title, description: fmt(t.events.hackathons.metaDescription, { city }) }
}

export default async function HackathonsPage() {
  const { t } = await getT()
  const tx = t.events.hackathons
  return (
    <>
      <PageHeader
        path="/hackathons"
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
    </>
  )
}
