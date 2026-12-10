import type { Metadata } from 'next'
import { PostList } from '@/components/blog/post-list'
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
      <PostList
        posts={posts.map(p => ({ slug: p.slug, title: p.title, subtitle: p.subtitle, summary: p.summary, author: p.author, tags: p.tags, icon: p.icon, date: date(p.date) }))}
        all={tx.all}
        topics={tx.topics}
      />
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
