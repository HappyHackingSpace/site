import { describe, expect, it } from 'vitest'
import { headings } from './headings'

describe('headings', () => {
  it('lists h2 and h3 with unique ids and skips code', () => {
    const md = '# Title\n\n## Setup\n\n```\n## not a heading\n```\n\n### Wiring **fast**\n\n## Setup'
    expect(headings(md)).toEqual([
      { depth: 2, text: 'Setup', id: 'setup' },
      { depth: 3, text: 'Wiring fast', id: 'wiring-fast' },
      { depth: 2, text: 'Setup', id: 'setup-1' }
    ])
  })
})
