import { og, ogSize } from '@/lib/og'
import { rules as en } from '@/i18n/dict/en/rules'
import { rules } from '@/lib/rules'

export const size = ogSize
export const contentType = 'image/png'
export const alt = 'A Happy Hacking Space rule'

export default async function Image({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params
  // Rule zero keeps its original words; its gloss is the English one.
  const r = n === '0' ? { title: 'Pirêze hayat doxrî yaşanmaz', body: en.zero.meaning } : rules.find(x => String(x.number) === n)
  return og({ kicker: `rule #${n}`, title: r?.title ?? 'Rules', sub: r?.body })
}
