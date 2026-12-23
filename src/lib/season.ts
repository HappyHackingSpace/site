export type Theme = 'main' | 'winter' | 'spring' | 'summer' | 'autumn'
export const THEMES: Theme[] = ['main', 'winter', 'spring', 'summer', 'autumn']

/** Amed's winter, December through February: the months the site snows. */
export const isWinter = (date: Date) => [11, 0, 1].includes(date.getMonth())

/** Amed's summer, June through August: the months the footer goes under water. */
export const isSummer = (date: Date) => [5, 6, 7].includes(date.getMonth())

/** Amed's spring, March through May: the months the blossom falls. */
export const isSpring = (date: Date) => [2, 3, 4].includes(date.getMonth())

/** Amed's autumn, September through November: the months the oaks shed. */
export const isAutumn = (date: Date) => [8, 9, 10].includes(date.getMonth())

/** The theme the calendar asks for when nobody has chosen one. */
export const seasonTheme = (date: Date): Theme => (isWinter(date) ? 'winter' : isSpring(date) ? 'spring' : isSummer(date) ? 'summer' : isAutumn(date) ? 'autumn' : 'main')

/** The theme a `?theme=` link names, if it names one. `none` is another word for the main theme. */
export const namedTheme = (value: string | null | undefined): Theme | null => (value === 'none' ? 'main' : THEMES.find(theme => theme === value) ?? null)
