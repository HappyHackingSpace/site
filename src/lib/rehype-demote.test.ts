import type { Element, Root } from 'hast'
import { describe, expect, it } from 'vitest'
import rehypeDemote from './rehype-demote'

const h = (tagName: string, ...children: Element[]): Element => ({ type: 'element', tagName, properties: {}, children })
const tags = (tree: Root): string[] =>
  tree.children.flatMap(c => (c.type === 'element' ? [c.tagName, ...tags({ type: 'root', children: c.children } as Root)] : []))

describe('rehypeDemote', () => {
  it('moves every heading down a level when there is an h1', () => {
    const tree: Root = { type: 'root', children: [h('h1'), h('h2'), h('div', h('h3')), h('h6')] }
    rehypeDemote()(tree)
    expect(tags(tree)).toEqual(['h2', 'h3', 'div', 'h4', 'h6'])
  })

  it('leaves documents without an h1 alone', () => {
    const tree: Root = { type: 'root', children: [h('h2'), h('h3')] }
    rehypeDemote()(tree)
    expect(tags(tree)).toEqual(['h2', 'h3'])
  })

  it('finds an h1 nested in raw HTML', () => {
    const tree: Root = { type: 'root', children: [h('div', h('h1')), h('h2')] }
    rehypeDemote()(tree)
    expect(tags(tree)).toEqual(['div', 'h2', 'h3'])
  })
})
