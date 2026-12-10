import type { ReactNode } from 'react'
import { rich } from '@/i18n/rich'
import { getT } from '@/i18n/server'
import { PageHeader } from '@/components/page-header'
import { Bullets, Label, Panel, Section, text } from '@/components/ui'
import { formatDate } from '@/lib/events'
import { org, registry } from '@/lib/organization'

type Tags = Record<string, (chunk: ReactNode) => ReactNode>
// Strings are paragraphs and objects are lists, in reading order (see the legal dictionary).
type Block = string | Record<string, string>
type LegalSection = { title: string } & Record<string, Block>

/** A reading column with a sticky sidebar, for long documents people jump around in. */
export function DocLayout({ aside, children }: { aside: ReactNode; children: ReactNode }) {
  return (
    <Section>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[20rem_1fr]">
        <aside className="h-fit min-w-0 space-y-6 lg:sticky lg:top-24">{aside}</aside>
        <div className="min-w-0 max-w-3xl">{children}</div>
      </div>
    </Section>
  )
}

/** Privacy and terms: a plain-language note, a contents list and the numbered sections. */
export async function LegalPage({
  path,
  doc,
  updated,
  tags = {}
}: {
  path: string
  doc: { title: string; lead: string; sections: object }
  updated: Date
  tags?: Tags
}) {
  const { t, lang } = await getT()
  const { shared } = t.legal
  const sections = Object.entries(doc.sections as Record<string, LegalSection>)
  const vars = { email: org.email, publicName: org.publicName, legalName: org.legalName, registry, address: org.address.lines.join(', ') }
  const allTags: Tags = {
    b: chunk => <strong className="font-medium text-white">{chunk}</strong>,
    mail: chunk => <a href={`mailto:${org.email}`} className={text.link}>{chunk}</a>,
    ...tags
  }
  const render = (s: string) => rich(s, allTags, vars)

  return (
    <>
      <PageHeader path={path} title={doc.title} lead={doc.lead} />
      <DocLayout
        aside={
          <>
            <Panel>
              <Label>{shared.note.title}</Label>
              <p className={`mt-3 ${text.body}`}>{render(shared.note.body)}</p>
            </Panel>
            <nav>
              <Label>{shared.contents}</Label>
              <ol className="mt-3 space-y-2">
                {sections.map(([id, s], i) => (
                  <li key={id}>
                    <a href={`#${id}`} className="flex gap-3 text-dust hover:text-white">
                      <span className="font-pixel text-[12px] leading-6 text-flag">{String(i + 1).padStart(2, '0')}</span>
                      <span className="min-w-0">{s.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </>
        }
      >
        <Label>{rich(shared.updated, {}, { date: formatDate(updated, { dateStyle: 'long' }, lang) })}</Label>
        {sections.map(([id, { title, ...blocks }]) => (
          <section key={id} id={id} className="mt-12 scroll-mt-24 first-of-type:mt-8">
            <h2 className={text.h3}>{title}</h2>
            {Object.entries(blocks).map(([k, b]) =>
              typeof b === 'string' ? (
                <p key={k} className={`mt-4 ${text.body}`}>{render(b)}</p>
              ) : (
                <Bullets key={k} className="mt-4" items={Object.values(b).map(render)} />
              )
            )}
          </section>
        ))}
      </DocLayout>
    </>
  )
}
