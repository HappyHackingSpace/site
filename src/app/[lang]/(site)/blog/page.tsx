import type { Metadata } from 'next'
import { Suspense } from 'react'
import { PostList } from '@/components/blog/post-list'
import { NewsletterForm } from '@/components/newsletter-form'
import { PageHeader } from '@/components/page-header'
import { Section, text } from '@/components/ui'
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
      {/* The list reads its filters from the URL, so it renders on the client. */}
      <Suspense>
        <PostList
          posts={posts.map(p => ({ slug: p.slug, title: p.title, subtitle: p.subtitle, summary: p.summary, author: p.author, tags: p.tags, topic: p.topic, lang: p.lang, icon: p.icon, date: date(p.date) }))}
          labels={{ all: tx.all, topics: tx.topics, topicNames: tx.topicNames, search: tx.search, language: tx.language, page: tx.page, empty: tx.empty, clear: tx.clear, newer: t.blog.post.newer, older: t.blog.post.older }}
        />
      </Suspense>
      {process.env.LOOPS_API_KEY && (
        <Section title={tx.newsletterTitle} lead={tx.newsletterLead}>
          <div className="max-w-3xl">
            <NewsletterForm />
          </div>
        </Section>
      )}
      <p className={`mx-auto max-w-7xl px-5 pt-10 ${text.label}`}>
        {rich(tx.rss, {
          a: chunk => (
            <a href="/feed.xml" className={text.link}>
              {chunk}
            </a>
          )
        })}
      </p>
    </>
  )
}
