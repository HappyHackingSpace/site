import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { cacheLife } from 'next/cache'
import { parseFrontmatter } from './event-schema.mjs'
import { isIcon, tagIcons, type IconName } from './pixel-icons'

const DIR = join(process.cwd(), 'content')

export type Post = { slug: string; title: string; subtitle: string; summary: string; date: string; author: string; tags: string[]; icon: IconName; body: string }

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
