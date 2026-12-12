export const links = {
  join: 'https://join.happyhacking.space',
  discord: 'https://discord.happyhacking.space',
  github: 'https://github.com/happyhackingspace',
  x: 'https://twitter.com/happyhackings',
  youtube: 'https://www.youtube.com/@HappyHackingSpace',
  instagram: 'https://www.instagram.com/happyhackingspace',
  blog: 'https://happyhackingspace.blog'
} as const

export const socials = [
  { href: links.github, label: 'GitHub' },
  { href: links.x, label: 'X' },
  { href: links.youtube, label: 'YouTube' },
  { href: links.instagram, label: 'Instagram' }
] as const

// The site's MCP server, and the one-liner to add it to Claude Code.
export const mcpUrl = 'https://happyhacking.space/mcp'
export const mcpInstall = `claude mcp add --transport http hhs ${mcpUrl}`

// Videos live in a GitHub release so the repository stays small.
export const media = (file: string) => `https://github.com/HappyHackingSpace/site/releases/download/media-assets/${file}`
