import { getPosts } from '@/lib/content'
import { og, ogSize } from '@/lib/og'

export const size = ogSize
export const contentType = 'image/png'
export const alt = 'Happy Hacking Space blog post'

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const p = (await getPosts()).find(x => x.slug === slug)
  return og({ kicker: `~/blog  ${p?.author ?? ''}`, title: p?.title ?? 'Blog', sub: p?.subtitle })
}
