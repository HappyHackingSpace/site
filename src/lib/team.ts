import team from '../../content/team.json'

export type Member = { name: string; role: string; department: string; avatar: string }

export const departments: Record<string, string> = {
  HQ: 'Headquarters',
  HHSHD: 'High School Division',
  HHSCD: 'HHS Dicle'
}

export const members = team as Member[]
