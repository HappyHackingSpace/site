import wall from '../../content/wall.json'
import candidates from '../../content/wall-candidates.json'

// Nothing appears on the home page wall until someone approves it on /lab/wall.
// Ids: "photo:<archive path>", "team:<name>", "gh:<login>".
export type WallState = { approved: string[]; photos: string[]; version: string }

export const wallState = wall as WallState
export const photoCandidates = candidates as string[]
export const isApproved = (id: string) => wallState.approved.includes(id)

export const photoId = (path: string) => `photo:${path}`
export const teamId = (name: string) => `team:${name}`
export const ghId = (login: string) => `gh:${login}`

// The archive the candidate photos come from; outside the repo on purpose, since
// unapproved photos must never be served or committed.
export const ARCHIVE = process.env.WALL_ARCHIVE ?? '../social-posts/funding-evidence'
