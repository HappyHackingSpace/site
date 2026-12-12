import { getPosts } from '@/lib/content'

const site = 'https://happyhacking.space'
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// RSS 2.0 for the blog, for readers and for agents that follow feeds.
export async function GET() {
  const posts = await getPosts()
  const items = posts
    .map(
      p => `<item><title>${esc(p.title)}</title><link>${site}/blog/${p.slug}</link><guid>${site}/blog/${p.slug}</guid>` +
        `<pubDate>${new Date(p.date).toUTCString()}</pubDate><author>${esc(p.author)}</author><description>${esc(p.summary)}</description></item>`
    )
    .join('')
  const body = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Happy Hacking Space</title><link>${site}/blog</link><description>Writing from the Happy Hacking Space community.</description>${items}</channel></rss>`
  return new Response(body, { headers: { 'content-type': 'application/rss+xml; charset=utf-8' } })
}
