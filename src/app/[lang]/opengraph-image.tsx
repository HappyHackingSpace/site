import { og, ogSize } from '@/lib/og'

export const size = ogSize
export const contentType = 'image/png'
export const alt = 'Happy Hacking Space'

export default function Image() {
  return og({ kicker: 'guest@hhs:~$', title: 'happy hacking.', sub: 'Hackers from in and around Mesopotamia who hack together. Diyarbakır.' })
}
