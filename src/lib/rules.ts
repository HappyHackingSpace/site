import type { Dict } from '@/i18n/dict/en'
import { rules as en } from '@/i18n/dict/en/rules'

const numbers = [1, 2, 3] as const

/** The three rules, with their text in the language of the dictionary passed in. */
export const localRules = (t: Pick<Dict, 'rules'>) =>
  numbers.map(number => ({ number, ...t.rules.items[number], href: `/rules/${number}` }))

// English, for consumers that serve every language at once: llms.txt, MCP, sitemap, OG images.
export const rules = localRules({ rules: en })
