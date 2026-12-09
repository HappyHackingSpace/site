import type { Metadata } from 'next'
import { Markdown } from '@/components/markdown'
import { PageHeader } from '@/components/page-header'
import { getRepoFile } from '@/lib/github'

export const metadata: Metadata = { title: 'Security', description: 'How to report a vulnerability in Happy Hacking Space projects.' }

export default async function SecurityPage() {
  const text = await getRepoFile('.github', 'SECURITY.md')
  return (
    <>
      <PageHeader path="/security" title="Report a vulnerability" lead="We build security tools, so we take reports seriously. Thank you for telling us first." />
      <article className="mx-auto max-w-3xl px-5 pt-16">{text ? <Markdown repo=".github">{text}</Markdown> : <p className="text-[#a9a59d]">The policy could not be loaded right now.</p>}</article>
    </>
  )
}
