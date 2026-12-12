// GitHub logins of people banned from the community. It names people, so it is
// never in the repository: it is the BANNED_GITHUB_USERS variable, comma-separated
// (in .env.local on a laptop, in the host's settings in production). Anything
// that shows contributors leaves these people out.
export const bannedGithubUsers = () =>
  new Set(
    (process.env.BANNED_GITHUB_USERS ?? '')
      .split(',')
      .map(s => s.trim().toLowerCase())
      .filter(Boolean)
  )

/**
 * Removes banned people from Markdown fetched from GitHub (READMEs and the
 * like): any HTML table cell or list item that names them, any other line that
 * names them, and contributor-grid images, which draw everyone and cannot be
 * filtered.
 */
export function scrubBanned(md: string, banned = bannedGithubUsers()) {
  let out = md.replace(/!?\[[^\]]*\]\([^)]*contrib\.rocks[^)]*\)|<img[^>]*contrib\.rocks[^>]*>/gi, '')
  if (!banned.size) return out
  const names = [...banned].map(u => u.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')
  // A login on its own, not part of a longer one (github.com/name, @name, alt="name").
  const who = new RegExp(`(^|[^a-z0-9-])(${names})(?![a-z0-9-])`, 'i')
  out = out.replace(/<(td|li)\b[^>]*>[\s\S]*?<\/\1>/gi, cell => (who.test(cell) ? '' : cell))
  return out
    .split('\n')
    .filter(line => !who.test(line))
    .join('\n')
}

// Real names of banned people, for records that name people rather than GitHub
// accounts (the donations ledger). Same rule: only in the environment, as
// BANNED_NAMES, comma-separated.
export const bannedNames = () =>
  (process.env.BANNED_NAMES ?? '')
    .split(',')
    .map(s => s.trim().toLowerCase())
    .filter(Boolean)
