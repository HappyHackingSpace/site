'use client'

import { useSearchParams } from 'next/navigation'
import { useMemo } from 'react'
import Link from '@/i18n/link'
import { PixelIcon } from '@/components/pixel/pixel-icon'
import { Section, text } from '@/components/ui'
import type { IconName } from '@/lib/pixel-icons'
import type { Topic } from '@/lib/content'

export type PostRow = { slug: string; title: string; subtitle: string; summary: string; date: string; author: string; tags: string[]; topic: Topic; lang: string; icon: IconName }

type Labels = { all: string; topics: string; topicNames: Record<Topic, string>; search: string; language: string; page: string; empty: string; clear: string; newer: string; older: string }

const PER_PAGE = 12
const TOPIC_ICON: Record<Topic, IconName> = { security: 'unlock', ai: 'network', code: 'code', opensource: 'glider', community: 'sprout', ideas: 'piheptomino' }

/** Posts filtered by topic, language and a search, twelve to a page; all of it lives in the URL so a view can be shared. */
export function PostList({ posts, labels }: { posts: PostRow[]; labels: Labels }) {
  const params = useSearchParams()
  const topic = params.get('topic') as Topic | null
  const lang = params.get('lang')
  const q = (params.get('q') ?? '').trim().toLowerCase()
  const topics = useMemo(() => (Object.keys(labels.topicNames) as Topic[]).filter(t => posts.some(p => p.topic === t)), [posts, labels.topicNames])
  const langs = useMemo(() => [...new Set(posts.map(p => p.lang))].sort(), [posts])

  const shown = posts.filter(
    p => (!topic || p.topic === topic) && (!lang || p.lang === lang) && (!q || `${p.title} ${p.author} ${p.summary} ${p.tags.join(' ')}`.toLowerCase().includes(q))
  )
  const pages = Math.max(1, Math.ceil(shown.length / PER_PAGE))
  const page = Math.min(pages, Math.max(1, Number(params.get('page')) || 1))
  const slice = shown.slice((page - 1) * PER_PAGE, page * PER_PAGE)
  const filtered = Boolean(topic || lang || q)
  // The newest post leads only on the plain first page; filtered views are lists.
  const [lead, rest] = !filtered && page === 1 ? [slice[0], slice.slice(1)] : [undefined, slice]

  const href = (change: Record<string, string | null>) => {
    const next = new URLSearchParams(params.toString())
    for (const [k, v] of Object.entries(change)) v ? next.set(k, v) : next.delete(k)
    if (!('page' in change)) next.delete('page')
    const s = next.toString()
    return s ? `/blog?${s}` : '/blog'
  }
  const chip = (on: boolean) => `flex items-center gap-2 rounded-md px-3 py-1.5 font-pixel text-[12px] transition-colors ${on ? 'bg-flag text-basalt' : 'text-ash hover:text-white'}`

  return (
    <Section>
      <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-4 lg:flex-row lg:items-center lg:justify-between">
        <nav aria-label={labels.topics} className="flex flex-wrap gap-2">
          <Link href={href({ topic: null })} scroll={false} aria-current={!topic ? 'page' : undefined} className={chip(!topic)}>
            <PixelIcon name="blinker" className="size-4" fps={6} />
            {labels.all}
          </Link>
          {topics.map(t => (
            <Link key={t} href={href({ topic: t })} scroll={false} aria-current={topic === t ? 'page' : undefined} className={chip(topic === t)}>
              <PixelIcon name={TOPIC_ICON[t]} className="size-4" playing={topic === t ? true : undefined} fps={6} />
              {labels.topicNames[t]}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          {langs.length > 1 && (
            <nav aria-label={labels.language} className="flex gap-1">
              {langs.map(l => (
                <Link key={l} href={href({ lang: lang === l ? null : l })} scroll={false} lang={l} aria-current={lang === l ? 'page' : undefined} className={chip(lang === l)}>
                  {new Intl.DisplayNames([l], { type: 'language' }).of(l)}
                </Link>
              ))}
            </nav>
          )}
          <SearchBox initial={params.get('q') ?? ''} label={labels.search} href={href} />
        </div>
      </div>

      {lead && (
        <Link href={`/blog/${lead.slug}`} className="group grid grid-cols-1 gap-6 border-b border-white/[0.08] py-10 md:grid-cols-[12rem_1fr]">
          <span className="grid aspect-square w-32 place-items-center rounded-lg bg-flag text-basalt md:w-48">
            <PixelIcon name={lead.icon} className="size-24 md:size-32" />
          </span>
          <span className="min-w-0" lang={lead.lang}>
            <span className={`block ${text.label}`}>
              {lead.date}
              <span className="block">{lead.author}</span>
            </span>
            <span dir="auto" className={`mt-2 block ${text.h2} group-hover:text-flag`}>{lead.title}</span>
            {lead.subtitle && lead.subtitle !== lead.title && <span dir="auto" className="mt-1 block text-lg text-chalk">{lead.subtitle}</span>}
            <span dir="auto" className={`mt-3 line-clamp-3 block max-w-3xl ${text.body}`}>{lead.summary}</span>
            <span className={`mt-3 block ${text.label}`}>{labels.topicNames[lead.topic]}</span>
          </span>
        </Link>
      )}

      {slice.length === 0 ? (
        <p className="py-16 text-chalk">
          {labels.empty}{' '}
          <Link href="/blog" scroll={false} className={text.link}>
            {labels.clear}
          </Link>
        </p>
      ) : (
        <ol>
          {rest.map(p => (
            <li key={p.slug} className="border-b border-white/[0.08]">
              <Link href={`/blog/${p.slug}`} className="group grid grid-cols-[2.5rem_1fr] items-start gap-4 py-6 md:grid-cols-[2.5rem_10rem_1fr]">
                <PixelIcon name={p.icon} className="size-9 text-flag" />
                <span className={`hidden leading-9 md:block ${text.label}`}>{p.date}</span>
                <span className="min-w-0" lang={p.lang}>
                  <span dir="auto" className={`block leading-9 ${text.h3} group-hover:text-flag`}>{p.title}</span>
                  <span className={`md:hidden ${text.label}`}>{p.date}</span>
                  <span dir="auto" className={`mt-1 line-clamp-2 block max-w-3xl ${text.body}`}>{p.summary}</span>
                  <span className={`mt-3 block ${text.label}`}>
                    {p.author}, {labels.topicNames[p.topic]}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      )}

      {pages > 1 && (
        <nav aria-label={labels.page.replace('{n}', String(page)).replace('{total}', String(pages))} className="flex items-center justify-between gap-4 pt-8 font-pixel text-[12px]">
          {page > 1 ? (
            <Link href={href({ page: page - 1 > 1 ? String(page - 1) : null })} className="text-chalk hover:text-flag">
              ← {labels.newer}
            </Link>
          ) : (
            <span />
          )}
          <ol className="flex gap-1">
            {Array.from({ length: pages }, (_, i) => i + 1).map(n => (
              <li key={n}>
                <Link href={href({ page: n > 1 ? String(n) : null })} aria-current={n === page ? 'page' : undefined} className={`grid size-8 place-items-center rounded-md ${n === page ? 'bg-flag text-basalt' : 'text-ash hover:text-white'}`}>
                  {n}
                </Link>
              </li>
            ))}
          </ol>
          {page < pages ? (
            <Link href={href({ page: String(page + 1) })} className="text-chalk hover:text-flag">
              {labels.older} →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </Section>
  )
}

// Searches as you type, replacing the URL instead of adding history for every letter.
function SearchBox({ initial, label, href }: { initial: string; label: string; href: (c: Record<string, string | null>) => string }) {
  return (
    <label className="relative block">
      <span className="sr-only">{label}</span>
      <input
        type="search"
        defaultValue={initial}
        placeholder={label}
        onChange={e => window.history.replaceState(null, '', location.pathname.replace(/\/blog$/, '') + href({ q: e.target.value || null }))}
        className="w-48 rounded-full border border-white/15 bg-transparent px-4 py-1.5 text-sm placeholder:text-ash focus:border-flag"
      />
    </label>
  )
}
