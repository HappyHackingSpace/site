import type { Metadata } from 'next'
import Link from '@/i18n/link'
import { PixelIcon } from '@/components/pixel/pixel-icon'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { Markdown } from '@/components/markdown'
import { getPosts, type Post } from '@/lib/content'
import { headings } from '@/lib/headings'
import { langOf } from '@/lib/events'
import { links } from '@/lib/links'
import { getT } from '@/i18n/server'
import { fmt } from '@/i18n/rich'
import { intlOf } from '@/i18n/locales'

type Props = { params: Promise<{ slug: string }> }

const SUBMIT = `${links.github}/site/issues/new?template=blog-post.yml`

export async function generateStaticParams() {
  return (await getPosts()).map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = (await getPosts()).find(p => p.slug === slug)
  return post ? { title: post.title, description: post.summary.slice(0, 160) } : {}
}

export default function PostPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <PostView params={params} />
    </Suspense>
  )
}

// One field of the header's metadata row, its value hanging off a tree branch like the contents.
function Meta({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="font-pixel text-[12px] text-ash">{label}</dt>
      <dd className="mt-1.5 flex gap-2 text-[15px]">
        <span aria-hidden className="font-pixel text-ash">└</span>
        <span>{children}</span>
      </dd>
    </div>
  )
}

function Neighbour({ post, label, date }: { post?: Post; label: string; date: (d: string) => string }) {
  if (!post) return <div />
  return (
    <Link href={`/blog/${post.slug}`} className="group flex gap-4 rounded-xl border border-white/10 p-5 transition-colors hover:border-flag">
      <span className="grid size-12 shrink-0 place-items-center rounded-md bg-white/5 text-flag" data-pixel-host>
        <PixelIcon name={post.icon} className="size-8" />
      </span>
      <span className="min-w-0">
        <span className="font-pixel text-[12px] text-ash">{label}</span>
        <span className="mt-1 block font-semibold leading-snug group-hover:text-flag">{post.title}</span>
        <span className="mt-1 block text-sm text-ash">{date(post.date)}</span>
      </span>
    </Link>
  )
}

async function PostView({ params }: Props) {
  const { slug } = await params
  const posts = await getPosts()
  const i = posts.findIndex(p => p.slug === slug)
  if (i < 0) notFound()
  const post = posts[i]
  const { lang, t: dict } = await getT()
  const t = dict.blog.post
  const date = (d: string) => new Intl.DateTimeFormat(intlOf(lang), { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(d))
  const toc = headings(post.body)
  const minutes = Math.max(1, Math.round(post.body.split(/\s+/).length / 200))
  return (
    <article lang={langOf(post.body)}>
      <header className="mx-auto max-w-7xl px-5 pt-16 lg:grid lg:grid-cols-[17rem_minmax(0,44rem)] lg:gap-16">
        <Link href="/blog" dir="ltr" className="font-pixel text-[12px] text-ash hover:text-white lg:self-start">
          guest@hhs:<span className="text-flag">~/blog</span>$ cd ..
        </Link>
        <div className="max-lg:mt-10">
          <span className="grid size-16 place-items-center rounded-lg bg-flag text-basalt" data-pixel-host>
            <PixelIcon name={post.icon} className="size-11" />
          </span>
          <h1 className="mt-6 text-balance text-[clamp(2rem,4.2vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.035em]">{post.title}</h1>
          {(post.subtitle && post.subtitle !== post.title ? post.subtitle : post.summary) && (
            <p className="mt-4 text-lg leading-relaxed text-chalk">{post.subtitle && post.subtitle !== post.title ? post.subtitle : post.summary}</p>
          )}
          <dl className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3">
            <Meta label={t.author}>{post.author}</Meta>
            <Meta label={t.published}>
              <time dateTime={post.date}>{date(post.date)}</time>
              <span className="block text-sm text-ash">{fmt(t.minutes, { n: minutes })}</span>
            </Meta>
            <Meta label={t.topics}>{post.tags.length ? post.tags.slice(0, 2).join(', ') : 'hhs'}</Meta>
          </dl>
        </div>
      </header>

      <div className="mt-14 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 pt-12 lg:grid lg:grid-cols-[17rem_minmax(0,44rem)] lg:gap-16">
          <aside className="max-lg:hidden">
            {toc.length > 1 && (
              <nav aria-label={t.tree} className="sticky top-24">
                <p className="font-pixel text-[12px] text-ash">{t.tree}</p>
                <ol className="mt-3 space-y-1.5 font-pixel text-[12px] leading-snug">
                  {toc.map(h => (
                    <li key={h.id} className={`flex gap-2 ${h.depth === 3 ? 'ps-4' : ''}`}>
                      <span aria-hidden className="text-ash">└</span>
                      <a href={`#${h.id}`} className="text-chalk hover:text-flag">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
          </aside>
          <div className="min-w-0 text-[17px]">
            <Markdown anchors>{post.body}</Markdown>
          </div>
        </div>
      </div>

      <footer className="mx-auto mt-20 max-w-7xl px-5 lg:grid lg:grid-cols-[17rem_minmax(0,44rem)] lg:gap-16">
        <div />
        <div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Neighbour post={posts[i - 1]} label={t.newer} date={date} />
            <Neighbour post={posts[i + 1]} label={t.older} date={date} />
          </div>
          <div className="mt-10 rounded-xl border border-dashed border-white/15 p-6">
            <p className="font-semibold">{t.writeTitle}</p>
            <p className="mt-2 text-chalk">{t.writeBody}</p>
            <a href={SUBMIT} className="mt-4 inline-block rounded-full bg-flag px-5 py-2 font-medium text-basalt hover:bg-white">
              {t.writeCta}
            </a>
          </div>
        </div>
      </footer>
    </article>
  )
}
