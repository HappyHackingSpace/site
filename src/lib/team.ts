import team from '../../content/team.json'

export type Member = { name: string; role: string; department: string; avatar: string; acknowledged: boolean }

export const departments: Record<string, string> = {
  HQ: 'Headquarters',
  HHSHD: 'High School Division',
  HHSCD: 'HHS Dicle'
}

const all = team as Member[]
export const members = all.filter(m => !m.acknowledged)
// Past members, thanked on the People page.
export const alumni = all.filter(m => m.acknowledged)
