import type { Metadata } from 'next'
import Link from 'next/link'
import { Markdown } from '@/components/markdown'
import { PageHeader } from '@/components/page-header'
import { getPage } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Philosophy',
  description: "We're at our best when we're hacking, crafting, exploring."
}

export default async function PhilosophyPage() {
  const page = await getPage('philosophy')
  return (
    <>
      <PageHeader path="/philosophy" title="Hack. Craft. Explore." lead={page.summary} />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-16 lg:grid-cols-[1fr_18rem]">
        <div className="text-lg">
          <Markdown>{page.body}</Markdown>
        </div>
        <aside className="h-fit rounded-xl border border-white/10 p-6 lg:sticky lg:top-24">
          <blockquote className="text-lg leading-snug">
            &ldquo;Hacking means exploring the boundaries of what is possible with a playful spirit. Activities that demonstrate playful
            intelligence have hack value.&rdquo;
          </blockquote>
          <p className="mt-3 font-pixel text-[11px] text-[#7d7a74]">Richard M. Stallman</p>
          <Link href="/culture" className="mt-6 block font-pixel text-[12px] text-flag hover:underline">
            where this comes from
          </Link>
        </aside>
      </div>
    </>
  )
}
