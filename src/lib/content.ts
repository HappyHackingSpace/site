import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { cacheLife } from 'next/cache'
import { parseFrontmatter } from './event-schema.mjs'
import { isIcon, tagIcons, type IconName } from './pixel-icons'
import { langOf } from './events'

export const TOPICS = ['security', 'ai', 'code', 'opensource', 'community', 'ideas'] as const
export type Topic = (typeof TOPICS)[number]
const isTopic = (v: unknown): v is Topic => TOPICS.includes(v as Topic)

const DIR = join(process.cwd(), 'content')

export type Post = { slug: string; title: string; subtitle: string; summary: string; date: string; author: string; tags: string[]; topic: Topic; lang: string; icon: IconName; body: string }

const str = (v: unknown) => (typeof v === 'string' ? v : '')
const tags = (v: unknown) => {
  try {
    return typeof v === 'string' && v.startsWith('[') ? (JSON.parse(v) as string[]) : []
  } catch {
    return []
  }
}

export async function getPosts(): Promise<Post[]> {
  'use cache'
  cacheLife('max')
  const files = (await readdir(join(DIR, 'blog'))).filter(f => f.endsWith('.md'))
  const posts = await Promise.all(
    files.map(async f => {
      const { data, body } = parseFrontmatter(await readFile(join(DIR, 'blog', f), 'utf8'))
      return {
        slug: f.replace(/\.md$/, ''),
        title: str(data.title),
        subtitle: str(data.subtitle).trim(),
        summary: str(data.summary),
        date: str(data.publishedAt),
        author: str(data.author),
        tags: tags(data.tags),
        topic: isTopic(data.topic) ? data.topic : 'community',
        // Set in the front matter when the guess is wrong; the guess only tells Turkish from English.
        lang: str(data.lang) || (langOf(body) ?? 'en'),
        // A post's own icon, else its first topic's, else the glider.
        icon: isIcon(data.icon) ? data.icon : (tagIcons[tags(data.tags)[0]] ?? 'glider'),
        body
      }
    })
  )
  return posts.sort((a, b) => b.date.localeCompare(a.date))
}

export async function getPage(name: string) {
  'use cache'
  cacheLife('max')
  const { data, body } = parseFrontmatter(await readFile(join(DIR, 'pages', `${name}.mdx`), 'utf8'))
  return { title: str(data.title), summary: str(data.summary), body }
}
