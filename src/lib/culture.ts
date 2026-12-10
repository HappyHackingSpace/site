import type { Dict } from '@/i18n/dict/en'
import { culture as en } from '@/i18n/dict/en/culture'

// The lineage HHS sees itself in. `id` is the chapter on /culture each entry points
// to; `key` names its line in the dictionary.
const events = [
  { key: 'procedure', id: 'procedure', when: '~1800 BC' },
  { key: 'jazari', id: 'jazari', when: '1206' },
  { key: 'hack', id: 'hack', when: '1955' },
  { key: 'life', id: 'emblem', when: '1970' },
  { key: 'ethic', id: 'ethic', when: '1984' },
  { key: 'emblem', id: 'emblem', when: '2003' },
  { key: 'spaces', id: 'spaces', when: '2007' }
] as const

/** The lineage, with each line in the language of the dictionary passed in. */
export const localLineage = (t: Pick<Dict, 'culture'>) => events.map(e => ({ ...e, what: t.culture.lineage[e.key] }))

// English, until every caller passes its dictionary.
export const lineage = localLineage({ culture: en })
