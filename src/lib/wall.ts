// Everyone who contributed on GitHub is on the home page wall except people
// banned from the community. That list names people, so it never goes in the
// repository: it is the WALL_BLOCKED variable, comma-separated GitHub logins
// (in .env.local on a laptop, in the host's settings in production).
export const blockedLogins = () =>
  new Set(
    (process.env.WALL_BLOCKED ?? '')
      .split(',')
      .map(s => s.trim().toLowerCase())
      .filter(Boolean)
  )
