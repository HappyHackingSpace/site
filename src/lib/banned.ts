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
