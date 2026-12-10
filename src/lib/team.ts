import team from '../../content/team.json'
import { people } from '@/i18n/dict/en/people'

export type Member = { name: string; role: string; department: string; avatar: string; acknowledged: boolean }

// English labels for English-only callers; pages read the translated ones by the same key.
export const departments = people.team.departments
export type Department = keyof typeof departments

const all = team as Member[]
export const members = all.filter(m => !m.acknowledged)
// Past members, thanked on the People page.
export const alumni = all.filter(m => m.acknowledged)
