import type { Metadata } from 'next'
import Link from '@/i18n/link'
import { Suspense } from 'react'
import { DoorDot } from '@/components/live/live'
import { PageHeader } from '@/components/page-header'
import { Bullets, Label, Num, Panel, Section, text } from '@/components/ui'
import { formatDate, getUpcoming } from '@/lib/events'
import { directionsUrl, placeName } from '@/lib/places'
import { links, media } from '@/lib/links'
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
        path="/visit" image={{ src: '/photos/weekly.jpg', video: media('weekly.mp4'), alt: '', focus: [0.5, 0.5] }}
        title={tx.title}
        lead={tx.lead}
      />
      <Section>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Suspense fallback={<Panel>{null}</Panel>}>
            <NextOne />
          </Suspense>
          <Panel>
            <Label>{tx.where}</Label>
            <address className="mt-4 text-lg not-italic leading-snug">
              {org.address.lines.map(l => (
                <span key={l} className="block">{l}</span>
              ))}
            </address>
            <a href={directionsUrl('HQ')!} className={`mt-4 inline-block text-sm ${text.link}`}>
              {tx.directions}
            </a>
            <p className="mt-4 text-sm text-ash">{tx.elsewhere}</p>
            <p className={`mt-4 ${text.label}`}>
              <DoorDot />
            </p>
          </Panel>
          <Panel>
            <Label>{tx.bring.label}</Label>
            <Bullets className="mt-4" items={[tx.bring.curiosity, tx.bring.laptop, tx.bring.question]} />
          </Panel>
        </div>
        <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-4">
          {steps.map(([key, href], i) => (
            <Panel key={key} as="li" className="relative">
              <Link href={href} className="group block after:absolute after:inset-0 after:rounded-xl">
                <Num>{i + 1}</Num>
                <h2 className={`mt-4 group-hover:text-flag ${text.h3}`}>{tx.steps[key].title}</h2>
                <p className={`mt-2 ${text.body}`}>{tx.steps[key].body}</p>
              </Link>
            </Panel>
          ))}
        </ol>
      </Section>
      <Section
        title={tx.contact.title}
        lead={rich(
          tx.contact.body,
          {
            a: chunk => (
              <a href={`mailto:${org.email}`} className={`text-white ${text.link}`}>
                {chunk}
              </a>
            )
          },
          { email: org.email }
        )}
      />
    </>
  )
}

async function NextOne() {
  const [upcoming, { t, lang, city }] = await Promise.all([getUpcoming(), getT()])
  const next = upcoming[0]
  return (
    <Panel>
      <Label>{t.visit.when}</Label>
      {next ? (
        <Link href={`/events/${next.slug}`} className="group mt-4 block">
          <Num className="block text-4xl">{formatDate(next.start, { weekday: 'short', hour: '2-digit', minute: '2-digit' }, lang)}</Num>
          <span className="mt-3 block text-lg font-medium group-hover:text-flag">{next.title}</span>
          <span className="block text-sm text-dust">
            {formatDate(next.start, { day: 'numeric', month: 'long' }, lang)}, {placeName(next.location, city)}
          </span>
        </Link>
      ) : null}
      {next && directionsUrl(next.location) ? (
        <a href={directionsUrl(next.location)!} className={`mt-3 inline-block text-sm ${text.link}`}>
          {fmt(t.visit.directionsTo, { place: placeName(next.location, city) })}
        </a>
      ) : null}
      {!next && <p className="mt-4 text-lg">{t.visit.fallback}</p>}
    </Panel>
  )
}
