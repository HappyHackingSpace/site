import type { Metadata } from 'next'
import Link from '@/i18n/link'
import { NewsletterForm } from '@/components/newsletter-form'
import { PageHeader } from '@/components/page-header'
import { getPosts } from '@/lib/content'
import { getT } from '@/i18n/server'
import { intlOf } from '@/i18n/locales'
import { rich } from '@/i18n/rich'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return { title: t.blog.index.title, description: t.blog.index.metaDescription }
}

export default async function BlogPage() {
  const [posts, { t, lang }] = await Promise.all([getPosts(), getT()])
  const tx = t.blog.index
  const date = (d: string) => new Intl.DateTimeFormat(intlOf(lang), { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(d))
  return (
    <>
      <PageHeader path="/blog" title={tx.title} lead={tx.lead} />
      <ol className="mx-auto max-w-7xl px-5 pt-10">
        {posts.map(p => (
          <li key={p.slug} className="border-b border-white/[0.08]">
            <Link href={`/blog/${p.slug}`} className="group grid grid-cols-1 gap-4 py-10 md:grid-cols-[12rem_1fr]">
              <span className="font-pixel text-[12px] text-ash">
                {date(p.date)}
                <span className="block">{p.author}</span>
              </span>
              <span>
                <span className="block text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-tight tracking-[-0.03em] group-hover:text-flag">{p.title}</span>
                {p.subtitle && p.subtitle !== p.title && <span className="mt-1 block text-lg text-chalk">{p.subtitle}</span>}
                <span className="mt-3 line-clamp-3 block max-w-3xl text-dust">{p.summary}</span>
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
      {process.env.LOOPS_API_KEY && (
        <section className="mx-auto max-w-7xl px-5 pt-20">
          <h2 className="text-2xl font-semibold tracking-tight">{tx.newsletterTitle}</h2>
          <p className="mt-2 max-w-xl text-dust">{tx.newsletterLead}</p>
          <div className="mt-6 max-w-3xl">
            <NewsletterForm />
          </div>
        </section>
      )}
      <p className="mx-auto max-w-7xl px-5 pt-10 font-pixel text-[12px] text-ash">
        {rich(tx.rss, {
          a: chunk => (
            <a href="/feed.xml" className="text-flag hover:underline">
              {chunk}
            </a>
          )
        })}
      </p>
    </>
  )
}
