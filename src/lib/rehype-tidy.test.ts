import type { Root } from 'hast'
import { describe, expect, it } from 'vitest'
import rehypeTidy from './rehype-tidy'

const p = (...children: Root['children']): Root['children'][number] => ({ type: 'element', tagName: 'p', properties: {}, children: children as never })
const t = (value: string) => ({ type: 'text' as const, value })

describe('rehypeTidy', () => {
  it('links bare URLs without swallowing trailing punctuation', () => {
    const tree: Root = { type: 'root', children: [p(t('Form: https://example.com/a?b=1.'))] }
    rehypeTidy()(tree)
    const kids = (tree.children[0] as { children: unknown[] }).children
    expect(kids).toEqual([
      t('Form: '),
      { type: 'element', tagName: 'a', properties: { href: 'https://example.com/a?b=1' }, children: [t('https://example.com/a?b=1')] },
      t('.')
    ])
  })

  it('drops paragraphs that only hold line breaks', () => {
    const tree: Root = { type: 'root', children: [p(t('a')), p({ type: 'element', tagName: 'br', properties: {}, children: [] }, t(' ')), p(t('b'))] }
    rehypeTidy()(tree)
    expect(tree.children).toHaveLength(2)
  })
})
