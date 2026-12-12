import team from '../../content/team.json'

export type Member = { name: string; role: string; department: string; avatar: string; acknowledged: boolean; bio?: string; pronouns?: string; email?: string; website?: string; team: string }


const all = team as Member[]
export const members = all.filter(m => !m.acknowledged)
// Past members, thanked on the People page.
export const alumni = all.filter(m => m.acknowledged)

// How the volunteers are organised, in the order the People page shows it.
// Each member's `team` in content/team.json places them; labels are translated by key.
export const structure = {
  hq: ['openSource', 'academy', 'garage', 'career', 'interns'],
  campus: ['dicle', 'sirnak'],
  school: ['highschool']
} as const
export type Unit = keyof typeof structure
export type Team = (typeof structure)[Unit][number]
export const teamOf = (team: Team) => members.filter(m => m.team === team)

// The board, as the old site listed it. Roles are translated by key.
export const board = [
  { name: 'Dogan Can Bakir', role: 'founder', avatar: '/team/dogan.jpg', email: 'dogan@happyhacking.space' },
  { name: 'Omar Kurt', role: 'cofounder', avatar: '/team/omar.jpg', email: 'omar@happyhacking.space' }
] as const
// Seats on the advisory board nobody has taken yet.
export const openAdvisorSeats = 3
