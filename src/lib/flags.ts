import 'server-only'

// The flags live only in the environment (CTF_FLAGS, six comma-separated values in
// the order of the hints in ctf.ts); the repository holds just their hashes.
const PLACEHOLDER = 'HHS{not_set}'

export function flag(n: 1 | 2 | 3 | 4 | 5 | 6): string {
  const value = (process.env.CTF_FLAGS ?? '').split(',')[n - 1]?.trim() ?? ''
  // Strict shape, so a flag is always safe to place in HTML, headers and robots.txt.
  return /^HHS\{[a-z0-9_]+\}$/.test(value) ? value : PLACEHOLDER
}

/** The 1955 tape can only punch capitals, digits and spaces. */
export const tapeText = (value: string) => value.slice(4, -1).replace(/_/g, ' ').toUpperCase()
