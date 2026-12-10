import type { Metadata } from 'next'
import { Suspense } from 'react'
import { EventCollection } from '@/components/events/event-collection'
import { PageHeader } from '@/components/page-header'
import { eventKinds } from '@/lib/events'

export const metadata: Metadata = { title: 'Workshops', description: 'Hands-on workshops at Happy Hacking Space: AI, Git, 3D printing, electronics and more.' }

export default function WorkshopsPage() {
  return (
    <>
      <PageHeader
        path="/workshops"
        title="Workshops"
        lead="AI for kids and for women, Git like a pirate, 3D printing, pixel art, electronics labs. Every workshop is taught by a member who learned it first. Knowing is owing."
      />
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <EventCollection match={eventKinds.workshops} empty="No workshop is scheduled right now. Know something worth teaching? Run one." />
      </Suspense>
    </>
  )
}
