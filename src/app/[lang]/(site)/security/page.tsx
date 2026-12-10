import type { Metadata } from 'next'
import { Markdown } from '@/components/markdown'
import { PageHeader } from '@/components/page-header'
import { getRepoFile } from '@/lib/github'
import { getT } from '@/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return t.policy.security.meta
}

export default async function SecurityPage() {
  const [text, { t }] = await Promise.all([getRepoFile('.github', 'SECURITY.md'), getT()])
  const c = t.policy.security
  return (
    <>
      <PageHeader path="/security" title={c.title} lead={c.lead} />
      <article className="mx-auto max-w-3xl px-5 pt-16">{text ? <Markdown repo=".github">{text}</Markdown> : <p className="text-dust">{c.unavailable}</p>}</article>
    </>
  )
}
