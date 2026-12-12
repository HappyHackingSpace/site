// A description for search results and link previews, from a README: its first
// paragraph of prose, skipping headings, badges, images, tables, lists, code and HTML.
export function readmeSummary(md: string, max = 160): string | null {
  let fence = false
  for (const block of md.replace(/\r/g, '').split(/\n\s*\n/)) {
    const lines = block.split('\n')
    if (lines.some(l => /^\s*(```|~~~)/.test(l))) {
      if (lines.filter(l => /^\s*(```|~~~)/.test(l)).length % 2) fence = !fence
      continue
    }
    if (fence) continue
    // Lists are features or steps, not a description of the project.
    if (/^\s*([-*+]|\d+[.)])\s/.test(lines[0])) continue
    const text = lines
      .filter(l => !/^\s*(#|!\[|\[!\[|<|\||>|[-*_]{3,}\s*$)/.test(l))
      .join(' ')
      .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/[*_`]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
    if (text.length < 30) continue
    if (text.length <= max) return text
    const cut = text.slice(0, max - 1)
    return `${cut.slice(0, cut.lastIndexOf(' ') > max / 2 ? cut.lastIndexOf(' ') : cut.length)}…`
  }
  return null
}
