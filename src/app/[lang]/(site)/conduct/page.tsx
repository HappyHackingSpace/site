import type { Metadata } from 'next'
import Link from '@/i18n/link'
import { rich } from '@/i18n/rich'
import { getT } from '@/i18n/server'
import { Markdown } from '@/components/markdown'
import { PageHeader } from '@/components/page-header'
import { DocLayout } from '@/components/legal-page'
import { Label, Num, Panel, text } from '@/components/ui'
import { getRepoFile } from '@/lib/github'
import { org } from '@/lib/organization'
import { localRules } from '@/lib/rules'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return t.policy.conduct.meta
}

export default async function ConductPage() {
  const [md, { t }] = await Promise.all([getRepoFile('.github', 'CODE_OF_CONDUCT.md'), getT()])
  const c = t.policy.conduct
  return (
    <>
      <PageHeader path="/conduct" title={c.title} lead={c.lead} />
      <DocLayout
        aside={
          <>
            <Panel>
              <Label>{c.report.title}</Label>
              <p className="mt-3 text-chalk">
                {rich(
                  c.report.body,
                  { a: chunk => <a href={`mailto:${org.email}`} className={text.link}>{chunk}</a> },
                  { email: org.email }
                )}
              </p>
            </Panel>
            <ol className="space-y-3">
              {localRules(t).map(r => (
                <li key={r.number} className="flex gap-3">
                  <Num className="text-2xl">{r.number}</Num>
                  <span className="font-medium">{r.title}</span>
                </li>
              ))}
            </ol>
            <Link href="/rules" className={`inline-block ${text.link}`}>{c.rules}</Link>
          </>
        }
      >
        <article>{md ? <Markdown repo=".github">{md}</Markdown> : <p className={text.body}>{c.unavailable}</p>}</article>
      </DocLayout>
    </>
  )
}
