import { describe, expect, it } from 'vitest'
import { githubIds, headings } from './headings'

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

describe('githubIds', () => {
  it('matches the ids GitHub gives README headings', () => {
    const id = githubIds()
    expect(['Image Generation & Editing', 'Audio, Voice & Music', 'Kurmancî û Zazakî', 'snake_case and v2.0', 'Chatbots', 'Chatbots'].map(id)).toEqual([
      'image-generation--editing',
      'audio-voice--music',
      'kurmancî-û-zazakî',
      'snake_case-and-v20',
      'chatbots',
      'chatbots-1'
    ])
  })
})
