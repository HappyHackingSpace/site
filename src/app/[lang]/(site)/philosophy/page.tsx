import type { Metadata } from 'next'
import Link from '@/i18n/link'
import { Markdown } from '@/components/markdown'
import { PageHeader } from '@/components/page-header'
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
      <div className="mx-auto grid grid-cols-1 max-w-7xl gap-12 px-5 pt-16 lg:grid-cols-[1fr_18rem]">
        <div className="text-lg">
          <Markdown>{page.body}</Markdown>
        </div>
        <aside className="h-fit rounded-xl border border-white/10 p-6 lg:sticky lg:top-24">
          <blockquote className="text-lg leading-snug">
            &ldquo;{tx.quote}&rdquo;
          </blockquote>
          <p className="mt-3 font-pixel text-[11px] text-ash">Richard M. Stallman</p>
          <Link href="/culture" className="mt-6 block font-pixel text-[12px] text-flag hover:underline">
            {tx.origin}
          </Link>
        </aside>
      </div>
    </>
  )
}
