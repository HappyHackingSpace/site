export function parseFrontmatter(raw: string): {
  data: Record<string, string | boolean | null>
  body: string
}
