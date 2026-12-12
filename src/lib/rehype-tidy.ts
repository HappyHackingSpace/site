import type { Element, ElementContent, Root, RootContent, Text } from 'hast'

const URL_RE = /https?:\/\/[^\s<>"')\]]+[^\s<>"')\].,;:!?]/g

function linkify(text: Text): ElementContent[] {
  const out: ElementContent[] = []
  let last = 0
  for (const m of text.value.matchAll(URL_RE)) {
    if (m.index > last) out.push({ type: 'text', value: text.value.slice(last, m.index) })
    out.push({ type: 'element', tagName: 'a', properties: { href: m[0] }, children: [{ type: 'text', value: m[0] }] })
    last = m.index + m[0].length
  }
  if (!out.length) return [text]
  if (last < text.value.length) out.push({ type: 'text', value: text.value.slice(last) })
  return out
}

// Pasted from a rich-text editor: a paragraph holding only <br> and spaces.
const isSpacer = (n: RootContent) =>
  n.type === 'element' &&
  n.tagName === 'p' &&
  n.children.every(c => (c.type === 'element' && c.tagName === 'br') || (c.type === 'text' && !c.value.trim()))

function walk(node: Root | Element) {
  const kids: RootContent[] = []
  for (const child of node.children as RootContent[]) {
    if (isSpacer(child)) continue
    if (child.type === 'text' && !(node.type === 'element' && node.tagName === 'a')) kids.push(...linkify(child))
    else {
      if (child.type === 'element' && child.tagName !== 'a' && child.tagName !== 'code' && child.tagName !== 'pre') walk(child)
      kids.push(child)
    }
  }
  node.children = kids as typeof node.children
}

/**
 * Event descriptions come from a rich-text editor: bare URLs are not links and
 * empty paragraphs stand in for spacing. Runs after raw HTML is parsed.
 */
export default function rehypeTidy() {
  return (tree: Root) => walk(tree)
}
