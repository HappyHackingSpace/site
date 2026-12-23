export type Theme = 'main' | 'winter'
export const THEMES: Theme[] = ['main', 'winter']

/** Amed's winter, December through February: the months the site snows. */
export const isWinter = (date: Date) => [11, 0, 1].includes(date.getMonth())

/** The theme the calendar asks for when nobody has chosen one. */
export const seasonTheme = (date: Date): Theme => (isWinter(date) ? 'winter' : 'main')

/** The theme a `?theme=` link names, if it names one. `none` is another word for the main theme. */
export const namedTheme = (value: string | null | undefined): Theme | null => (value === 'none' ? 'main' : THEMES.find(theme => theme === value) ?? null)
