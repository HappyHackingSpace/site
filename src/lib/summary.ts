// A description for search results and link previews, from a README: the first
// paragraph of prose in its introduction, before the first section heading.
// Headings, badges, images, tables, lists, code and HTML are skipped.
export function readmeSummary(md: string, max = 160): string | null {
  let fence = false
  for (const block of md.replace(/\r/g, '').split(/\n\s*\n/)) {
    const lines = block.split('\n')
    if (lines.some(l => /^\s*(```|~~~)/.test(l))) {
      if (lines.filter(l => /^\s*(```|~~~)/.test(l)).length % 2) fence = !fence
      continue
    }
    if (fence) continue
    if (lines.some(l => /^\s*#{2,}\s/.test(l))) {
      const before = lines.slice(0, lines.findIndex(l => /^\s*#{2,}\s/.test(l))).join('\n')
      return before.trim() ? readmeSummary(before, max) : null
    }
    // List items are features or steps, not a description, so they are dropped below.
    const text = lines
      .filter(l => !/^\s*(#|!\[|\[!\[|<|\||>|[-*_]{3,}\s*$|([-*+]|\d+[.)])\s)/.test(l))
      .join(' ')
      .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/[*_`]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
    // Starter templates open with "bootstrapped with create-next-app" and similar.
    if (text.length < 30 || /\bbootstrapped with\b/i.test(text)) continue
    if (text.length <= max) return text
    const cut = text.slice(0, max - 1)
    return `${cut.slice(0, cut.lastIndexOf(' ') > max / 2 ? cut.lastIndexOf(' ') : cut.length)}…`
  }
  return null
}
