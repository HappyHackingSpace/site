import type { Metadata } from 'next'
import { Suspense } from 'react'
import { EventCollection } from '@/components/events/event-collection'
import { PageHeader } from '@/components/page-header'
import { eventKinds } from '@/lib/events'

export const metadata: Metadata = { title: 'AMAs', description: 'Ask-me-anything sessions with people the community wanted to talk to.' }

export default function AmasPage() {
  return (
    <>
      <PageHeader
        path="/amas"
        title="Ask me anything"
        lead="We call someone we have always wanted to talk to, and the whole community comes to ask questions live."
      />
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <EventCollection match={eventKinds.amas} empty="No AMA is booked right now. Who should we call next? Tell us in the community." />
      </Suspense>
    </>
  )
}
