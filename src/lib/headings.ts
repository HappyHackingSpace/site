const slugify = (s: string) =>
  s
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '') || 'section'

export type Heading = { depth: 2 | 3; text: string; id: string }

/** Gives repeated headings distinct ids, the way the post's table of contents and anchors both need them. */
export function anchorIds() {
  const seen = new Map<string, number>()
  return (text: string) => {
    const base = slugify(text)
    const n = seen.get(base) ?? 0
    seen.set(base, n + 1)
    return n ? `${base}-${n}` : base
  }
}

/**
 * Ids the way GitHub writes them for README headings, so a README's own contents
 * links work here too: punctuation dropped, each space a hyphen ("A & B" is "a--b").
 */
export function githubIds() {
  const seen = new Map<string, number>()
  return (text: string) => {
    const base = text.toLowerCase().replace(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, '').replace(/ /g, '-')
    const n = seen.get(base) ?? 0
    seen.set(base, n + 1)
    return n ? `${base}-${n}` : base
  }
}

const plain = (s: string) => s.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`~]/g, '').trim()

/** The post's ## and ### headings, skipping fenced code. */
export function headings(md: string): Heading[] {
  const id = anchorIds()
  const out: Heading[] = []
  let fence = false
  for (const line of md.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) fence = !fence
    const m = !fence && line.match(/^(#{2,3})\s+(.+?)\s*#*\s*$/)
    if (m) {
      const text = plain(m[2])
      if (text) out.push({ depth: m[1].length as 2 | 3, text, id: id(text) })
    }
  }
  return out
}
