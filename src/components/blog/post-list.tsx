'use client'

import { useState } from 'react'
import Link from '@/i18n/link'
import { PixelIcon } from '@/components/pixel/pixel-icon'
import { tagIcons, type IconName } from '@/lib/pixel-icons'

export type PostRow = { slug: string; title: string; subtitle: string; summary: string; date: string; author: string; tags: string[]; icon: IconName }

/** Posts with topic tabs; the newest post in the current topic leads. */
export function PostList({ posts, all, topics }: { posts: PostRow[]; all: string; topics: string }) {
  const tags = [...new Set(posts.flatMap(p => p.tags))]
  const [tag, setTag] = useState<string | null>(null)
  const shown = tag ? posts.filter(p => p.tags.includes(tag)) : posts
  const [lead, ...rest] = shown
  return (
    <div className="mx-auto max-w-7xl px-5 pt-10">
      <div role="group" aria-label={topics} className="flex flex-wrap gap-2 border-b border-white/[0.08] pb-4">
        {[null, ...tags].map(t => (
          <button
            key={t ?? 'all'}
            type="button"
            aria-pressed={tag === t}
            onClick={() => setTag(t)}
            className={`flex items-center gap-2 rounded-md px-3 py-1.5 font-pixel text-[12px] transition-colors ${tag === t ? 'bg-flag text-basalt' : 'text-ash hover:text-white'}`}
          >
            <PixelIcon name={t ? (tagIcons[t] ?? 'glider') : 'blinker'} className="size-4" playing={tag === t ? true : undefined} fps={6} />
            {t ? <bdi dir="ltr">#{t}</bdi> : all}
          </button>
        ))}
      </div>
      {lead && (
        <Link href={`/blog/${lead.slug}`} className="group grid grid-cols-1 gap-6 border-b border-white/[0.08] py-10 md:grid-cols-[12rem_1fr]">
          <span className="grid aspect-square w-32 place-items-center rounded-lg bg-flag text-basalt md:w-48">
            <PixelIcon name={lead.icon} className="size-24 md:size-32" />
          </span>
          <span className="min-w-0">
            <span className="font-pixel text-[12px] text-ash">
              {lead.date}
              <span className="block">{lead.author}</span>
            </span>
            <span dir="auto" className="mt-2 block text-[clamp(1.8rem,3.4vw,2.8rem)] font-semibold leading-tight tracking-[-0.03em] group-hover:text-flag">{lead.title}</span>
            {lead.subtitle && lead.subtitle !== lead.title && <span dir="auto" className="mt-1 block text-lg text-chalk">{lead.subtitle}</span>}
            <span dir="auto" className="mt-3 line-clamp-3 block max-w-3xl text-dust">{lead.summary}</span>
            <Tags tags={lead.tags} />
          </span>
        </Link>
      )}
      <ol>
        {rest.map(p => (
          <li key={p.slug} className="border-b border-white/[0.08]">
            <Link href={`/blog/${p.slug}`} className="group grid grid-cols-[2.5rem_1fr] items-start gap-4 py-6 md:grid-cols-[2.5rem_10rem_1fr]">
              <PixelIcon name={p.icon} className="size-9 text-flag" />
              <span className="hidden font-pixel text-[12px] leading-9 text-ash md:block">{p.date}</span>
              <span className="min-w-0">
                <span dir="auto" className="block text-xl font-semibold leading-9 tracking-tight group-hover:text-flag">{p.title}</span>
                <span className="font-pixel text-[11px] text-ash md:hidden">{p.date}</span>
                <span dir="auto" className="mt-1 line-clamp-2 block max-w-3xl text-dust">{p.summary}</span>
                <Tags tags={p.tags} />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <span className="mt-3 flex flex-wrap gap-2 font-pixel text-[11px] text-flag/80">
      {tags.map(t => (
        <bdi key={t} dir="ltr">
          #{t}
        </bdi>
      ))}
    </span>
  )
}
