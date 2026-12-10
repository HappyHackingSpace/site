import type { Metadata } from 'next'
import Link from '@/i18n/link'
import { PixelIcon } from '@/components/pixel/pixel-icon'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { Markdown } from '@/components/markdown'
import { Label } from '@/components/ui'
import { getPosts } from '@/lib/content'
import { langOf } from '@/lib/events'
import { getT } from '@/i18n/server'
import { intlOf } from '@/i18n/locales'

type Props = { params: Promise<{ slug: string }> }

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
      <Post params={params} />
    </Suspense>
  )
}

async function Post({ params }: Props) {
  const { slug } = await params
  const post = (await getPosts()).find(p => p.slug === slug)
  if (!post) notFound()
  const { lang } = await getT()
  return (
    <article className="mx-auto max-w-3xl px-5 pt-16" lang={langOf(post.body)}>
      <Link href="/blog" dir="ltr" className="font-pixel text-[12px] text-ash hover:text-white">
        guest@hhs:<span className="text-flag">~/blog</span>$ cd ..
      </Link>
      <span className="mt-10 grid size-20 place-items-center rounded-lg bg-flag text-basalt" data-pixel-host>
        <PixelIcon name={post.icon} className="size-14" />
      </span>
      <h1 className="mt-6 text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.04em]">{post.title}</h1>
      {post.subtitle && post.subtitle !== post.title && <p className="mt-3 text-xl text-chalk">{post.subtitle}</p>}
      <Label className="mt-6">
        {post.author}, {new Intl.DateTimeFormat(intlOf(lang), { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(post.date))}
      </Label>
      <div className="mt-12 text-lg">
        <Markdown>{post.body}</Markdown>
      </div>
    </article>
  )
}
