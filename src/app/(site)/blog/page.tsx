import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/page-header'
import { getPosts } from '@/lib/content'

export const metadata: Metadata = { title: 'Blog', description: 'Writing from the Happy Hacking Space community.' }

const date = (d: string) => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(d))

export default async function BlogPage() {
  const posts = await getPosts()
  return (
    <>
      <PageHeader path="/blog" title="Blog" lead="Members write up what they built and learned. Knowing is owing." />
      <ol className="mx-auto max-w-7xl px-5 pt-10">
        {posts.map(p => (
          <li key={p.slug} className="border-b border-white/[0.08]">
            <Link href={`/blog/${p.slug}`} className="group grid gap-4 py-10 md:grid-cols-[12rem_1fr]">
              <span className="font-pixel text-[12px] text-[#7d7a74]">
                {date(p.date)}
                <span className="block">{p.author}</span>
              </span>
              <span>
                <span className="block text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-tight tracking-[-0.03em] group-hover:text-flag">{p.title}</span>
                {p.subtitle && p.subtitle !== p.title && <span className="mt-1 block text-lg text-[#cfcabf]">{p.subtitle}</span>}
                <span className="mt-3 line-clamp-3 block max-w-3xl text-[#a9a59d]">{p.summary}</span>
                <span className="mt-3 flex gap-2 font-pixel text-[11px] text-flag/80">
                  {p.tags.map(t => (
                    <span key={t}>#{t}</span>
                  ))}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </>
  )
}
