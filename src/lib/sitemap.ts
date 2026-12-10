import type { Dict } from '@/i18n/dict/en'

type NavKey = Exclude<keyof Dict['client']['nav'], 'groups'>
type Group = keyof Dict['client']['nav']['groups']

// Every page, grouped. The footer and the mobile menu both render this.
export const sitemap: [Group, [NavKey, string][]][] = [
  ['happen', [['events', '/events'], ['hackathons', '/hackathons'], ['workshops', '/workshops'], ['amas', '/amas'], ['live', '/live'], ['visit', '/visit']]],
  ['make', [['projects', '/projects'], ['blog', '/blog'], ['philosophy', '/philosophy'], ['culture', '/culture'], ['stickers', '/stickers']]],
  ['belong', [['team', '/team'], ['rules', '/rules'], ['conduct', '/conduct'], ['support', '/support'], ['contact', '/contact']]],
  ['org', [['aboutLegal', '/about'], ['brand', '/brand'], ['security', '/security']]]
]
