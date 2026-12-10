import { cacheLife } from 'next/cache'

export const CHANNEL_ID = 'UCQtbuy5L--DiDKpf7ffuQRg'

export type Video = { id: string; title: string; published: string; views: number; short: boolean }

const decode = (s: string) =>
  s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')

/** The channel's latest uploads, from its public feed. No API key needed. */
export async function getVideos(): Promise<Video[]> {
  'use cache'
  const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`).catch(() => null)
  const xml = res?.ok ? await res.text() : ''
  const videos = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].flatMap(([, e]) => {
    const id = e.match(/<yt:videoId>([\w-]+)</)?.[1]
    const title = e.match(/<title>([^<]*)</)?.[1]
    if (!id || !title) return []
    return [
      {
        id,
        // Hashtags help on YouTube and only add noise here.
        title: decode(title).replace(/\s*#[\p{L}\p{N}_]+/gu, '').trim() || decode(title),
        published: e.match(/<published>([^<]*)</)?.[1] ?? '',
        views: Number(e.match(/views="(\d+)"/)?.[1] ?? 0),
        short: e.includes(`/shorts/${id}`)
      }
    ]
  })
  if (videos.length) cacheLife('hours')
  else cacheLife({ stale: 30, revalidate: 60, expire: 300 })
  return videos
}
