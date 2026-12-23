export type Theme = 'main' | 'winter' | 'summer'
export const THEMES: Theme[] = ['main', 'winter', 'summer']

/** Amed's winter, December through February: the months the site snows. */
export const isWinter = (date: Date) => [11, 0, 1].includes(date.getMonth())

/** Amed's summer, June through August: the months the footer goes under water. */
export const isSummer = (date: Date) => [5, 6, 7].includes(date.getMonth())

/** The theme the calendar asks for when nobody has chosen one. */
export const seasonTheme = (date: Date): Theme => (isWinter(date) ? 'winter' : isSummer(date) ? 'summer' : 'main')

/** The theme a `?theme=` link names, if it names one. `none` is another word for the main theme. */
export const namedTheme = (value: string | null | undefined): Theme | null => (value === 'none' ? 'main' : THEMES.find(theme => theme === value) ?? null)
