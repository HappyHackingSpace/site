import { Fragment, type ReactNode } from 'react'

/** Fills {name} placeholders in a translated string. */
export function fmt(s: string, vars: Record<string, string | number> = {}): string {
  return s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m))
}

/**
 * Turns <tag>text</tag> in a translated string into elements, so translators can
 * move a link or emphasis to wherever their grammar puts it.
 */
export function rich(s: string, tags: Record<string, (chunk: ReactNode) => ReactNode>, vars: Record<string, string | number> = {}): ReactNode {
  const parts: ReactNode[] = []
  const re = /<(\w+)>(.*?)<\/\1>|<(\w+)\/>/g
  const text = fmt(s, vars)
  let last = 0
  let m: RegExpExecArray | null
  let i = 0
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    const tag = m[1] ?? m[3]
    const render = tags[tag]
    parts.push(<Fragment key={i++}>{render ? render(m[2] ?? '') : (m[2] ?? '')}</Fragment>)
    last = re.lastIndex
  }
  if (last < text.length) parts.push(text.slice(last))
  return parts
}
