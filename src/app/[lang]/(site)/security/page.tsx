import type { Metadata } from 'next'
import { Markdown } from '@/components/markdown'
import { PageHeader } from '@/components/page-header'
import { Section, text } from '@/components/ui'
import { getRepoFile } from '@/lib/github'
import { getT } from '@/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return t.policy.security.meta
}

export default async function SecurityPage() {
  const [md, { t }] = await Promise.all([getRepoFile('.github', 'SECURITY.md'), getT()])
  const c = t.policy.security
  return (
    <>
      <PageHeader path="/security" title={c.title} lead={c.lead} />
      <Section>
        <article className="max-w-3xl">{md ? <Markdown repo=".github">{md}</Markdown> : <p className={text.body}>{c.unavailable}</p>}</article>
      </Section>
    </>
  )
}
