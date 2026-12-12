import type { Dict } from '@/i18n/dict/en'
import { rules as en } from '@/i18n/dict/en/rules'

const numbers = [1, 2, 3] as const

/**
 * Rule 0, the ground the other three stand on, then the three rules, with their
 * text in the language of the dictionary passed in.
 */
export const localRules = (t: Pick<Dict, 'rules'>) => [
  { number: 0 as const, title: t.rules.zero.title, body: t.rules.zero.meaning, href: '/rules/0' },
  ...numbers.map(number => ({ number, ...t.rules.items[number], href: `/rules/${number}` }))
]

// English, for consumers that serve every language at once: llms.txt, MCP, sitemap, OG images.
export const rules = localRules({ rules: en })
