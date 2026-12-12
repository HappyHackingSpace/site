import type { Element, Root, RootContent } from 'hast'

const LEVEL = /^h([1-6])$/

function each(node: Root | Element, fn: (el: Element) => void) {
  for (const child of node.children as RootContent[]) {
    if (child.type !== 'element') continue
    fn(child)
    each(child, fn)
  }
}

/**
 * Markdown is always shown under the page's own <h1>, so a README or document
 * that starts with `# Title` would make a second one. When a document has an
 * <h1>, every heading moves down a level; documents without one are left alone.
 */
export default function rehypeDemote() {
  return (tree: Root) => {
    let top = false
    each(tree, el => {
      if (el.tagName === 'h1') top = true
    })
    if (!top) return
    each(tree, el => {
      const m = el.tagName.match(LEVEL)
      if (m) el.tagName = `h${Math.min(Number(m[1]) + 1, 6)}`
    })
  }
}
