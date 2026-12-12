import type { HHSEvent } from '@/lib/events'
import { members, type Member } from '@/lib/team'

export type ClubId = 'dicle' | 'sirnak'

export type Club = {
  id: ClubId
  name: string
  // Lowercase word that marks an event as the club's when it appears in the event's title or location.
  venue: string
}

// University clubs. A club's people come from content/team.json: a Campus Division
// member whose role names the club (e.g. "HHS Şırnak - President") shows up here.
export const clubs: readonly Club[] = [
  { id: 'dicle', name: 'HHS Dicle', venue: 'dicle' },
  { id: 'sirnak', name: 'HHS Şırnak', venue: 'şırnak' }
]

export const clubPeople = (club: Club): Member[] =>
  members.filter(m => m.team === club.id)

// Locations are often written in Turkish capitals ("DİCLE"), which only lowercase to "dicle" under Turkish rules.
const mentions = (text: string, word: string) => text.toLocaleLowerCase('tr').includes(word)

export const clubEvents = (club: Club, events: HHSEvent[]): HHSEvent[] =>
  events
    .filter(e => !e.isCanceled && (mentions(e.title, club.venue) || mentions(e.location, club.venue)))
    .sort((a, b) => b.start.getTime() - a.start.getTime())

export const highSchoolLeads = members.filter(m => m.department === 'HHSHD')
