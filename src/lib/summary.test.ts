import { describe, expect, it } from 'vitest'
import { readmeSummary } from './summary'

describe('readmeSummary', () => {
  it('skips headings, badges and short lines to the first prose paragraph', () => {
    const md = '# Tool\n\n[![Stars](https://img.shields.io/x)](https://x)\n\n<p align="center"><img src="a.png"></p>\n\nA **curated** list of [AI tools](https://x) for security people, kept up to date by the community.\n\nMore.'
    expect(readmeSummary(md)).toBe('A curated list of AI tools for security people, kept up to date by the community.')
  })

  it('ignores prose inside code fences', () => {
    const md = '```\nThis line is long enough to count as a paragraph of real prose here.\n```\n\nThe real description of this project, long enough to be used.'
    expect(readmeSummary(md)).toBe('The real description of this project, long enough to be used.')
  })

  it('cuts long text on a word and marks it', () => {
    const out = readmeSummary('word '.repeat(60), 40)!
    expect(out.endsWith('…')).toBe(true)
    expect(out.length).toBeLessThanOrEqual(40)
    expect(out).not.toMatch(/wor…$/)
  })

  it('returns null when there is no prose', () => {
    expect(readmeSummary('# Title\n\n![x](y.png)')).toBeNull()
  })
})
