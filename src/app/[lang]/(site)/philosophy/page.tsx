import type { Metadata } from 'next'
import Link from '@/i18n/link'
import { Markdown } from '@/components/markdown'
import { PageHeader } from '@/components/page-header'
import { Label, Panel, Section, text } from '@/components/ui'
import { getPage } from '@/lib/content'
import { getT } from '@/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return { title: t.blog.philosophy.metaTitle, description: t.blog.philosophy.metaDescription }
}

export default async function PhilosophyPage() {
  const [page, { t }] = await Promise.all([getPage('philosophy'), getT()])
  const tx = t.blog.philosophy
  return (
    <>
      <PageHeader path="/philosophy" title={tx.title} lead={page.summary} />
      <Section>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_18rem]">
          <div className="min-w-0 text-lg">
            <Markdown>{page.body}</Markdown>
          </div>
          <Panel as="aside" className="h-fit lg:sticky lg:top-24">
            <blockquote className="text-lg leading-snug">
              &ldquo;{tx.quote}&rdquo;
            </blockquote>
            <Label className="mt-3">Richard M. Stallman</Label>
            <Link href="/culture" className={`mt-6 inline-block text-sm ${text.link}`}>
              {tx.origin}
            </Link>
          </Panel>
        </div>
      </Section>
    </>
  )
}
