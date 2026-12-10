import team from '../../content/team.json'
import { people } from '@/i18n/dict/en/people'

export type Member = { name: string; role: string; department: string; avatar: string; acknowledged: boolean; bio?: string; pronouns?: string; email?: string; website?: string }

// English labels for English-only callers; pages read the translated ones by the same key.
export const departments = people.team.departments
export type Department = keyof typeof departments

const all = team as Member[]
export const members = all.filter(m => !m.acknowledged)
// Past members, thanked on the People page.
export const alumni = all.filter(m => m.acknowledged)

// The board, as the old site listed it. Roles are translated by key.
export const board = [
  { name: 'Dogan Can Bakir', role: 'founder', avatar: '/team/dogan.jpg', email: 'dogan@happyhacking.space' },
  { name: 'Omar Kurt', role: 'cofounder', avatar: '/team/omar.jpg', email: 'omar@happyhacking.space' }
] as const
// Seats on the advisory board nobody has taken yet.
export const openAdvisorSeats = 3
