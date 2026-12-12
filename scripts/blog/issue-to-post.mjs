// Turns an approved "blog" issue into content/blog/<slug>.md.
import { existsSync, appendFileSync } from 'node:fs'
import { writeFile } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { slugify } from '../../src/lib/event-schema.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const LABELS = ['title', 'author', 'summary', 'topic', 'tags', 'post', 'before you send']
// The form's topic names, mapped to the keys the blog filters on.
const TOPICS = { security: 'security', 'ai and data': 'ai', code: 'code', 'open source': 'opensource', community: 'community', ideas: 'ideas' }

/** @param {string} body @returns {Record<string, string>} */
// Splits only on the form's own headings, so "###" headings inside the post stay part of it.
export const parseForm = body => {
  const re = new RegExp(`^###[ \\t]+(${LABELS.join('|')})[ \\t]*$`, 'gim')
  const marks = [...String(body || '').matchAll(re)]
  /** @type {Record<string, string>} */
  const out = {}
  marks.forEach((m, i) => {
    const end = i + 1 < marks.length ? marks[i + 1].index : body.length
    const v = body.slice(m.index + m[0].length, end).trim()
    out[m[1].toLowerCase()] = v === '_No response_' ? '' : v
  })
  return out
}

export const toPost = (f, date) => {
  const tags = (f.tags || '').split(',').map(t => slugify(t.trim())).filter(t => t && t !== 'event')
  const topic = TOPICS[/** @type {keyof typeof TOPICS} */ ((f.topic || '').trim().toLowerCase())] ?? 'community'
  const fm = { title: f.title, summary: f.summary, publishedAt: date, author: f.author, topic, tags }
  const head = Object.entries(fm).map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join('\n')
  return `---\n${head}\n---\n\n${f.post.trim()}\n`
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const f = parseForm(process.env.ISSUE_BODY)
  if (!f.title || !f.author || !f.post) throw new Error('Title, author and post are required.')
  const date = new Date().toISOString().slice(0, 10)
  let slug = slugify(f.title)
  if (existsSync(join(ROOT, 'content', 'blog', `${slug}.md`))) slug = `${slug}-${process.env.ISSUE_NUMBER}`
  const path = `content/blog/${slug}.md`
  await writeFile(join(ROOT, path), toPost(f, date))
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `slug=${slug}\npath=${path}\n`)
  console.log(`✓ ${path}`)
}
