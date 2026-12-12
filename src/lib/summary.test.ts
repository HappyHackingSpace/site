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

  it('uses prose above a section heading in the same block', () => {
    expect(readmeSummary('A small tool that checks links in Markdown files for you.\n## Install')).toBe('A small tool that checks links in Markdown files for you.')
  })

  it('skips lists', () => {
    expect(readmeSummary('- Organize Markdown files by category in folders.\n- Another long list item here.\n\nWritings by the community, organised by topic and kept in Markdown.')).toBe('Writings by the community, organised by topic and kept in Markdown.')
  })

  it('stops at the first section heading', () => {
    expect(readmeSummary('# Hub\n\n## Prepare repository\n - **Organize files by category** in folders here:\n    - Create one folder per category\n\nA place for articles by the community, written in Markdown.')).toBeNull()
  })

  it('ignores starter template boilerplate', () => {
    expect(readmeSummary('This is a [Next.js](https://nextjs.org) project bootstrapped with create-next-app.')).toBeNull()
  })

  it('returns null when there is no prose', () => {
    expect(readmeSummary('# Title\n\n![x](y.png)')).toBeNull()
  })
})
