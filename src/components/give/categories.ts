import type { Dict } from '@/i18n/dict/en'

type Labels = Dict['give']['ledger']

// Airtable's category names, mapped to the translated labels.
const CATEGORY: Record<string, keyof Labels['categories']> = {
  'Utilities & Infrastructure': 'utilities',
  'Furniture & Fixtures': 'furniture',
  'Electronics / Appliances': 'electronics',
  'Educational Resources': 'education',
  'Food & Drink': 'food',
  'General Support': 'support',
  'Cleaning & Supplies': 'cleaning',
  'Media & Equipment': 'media',
  'Competitions & Programs': 'programs',
  Games: 'games',
  Other: 'other'
}

export const categoryLabel = (l: Labels, c: string | null) => l.categories[CATEGORY[c ?? ''] ?? 'other']
