import { describe, expect, it } from 'vitest'
import en from './dict/en'
import { locales } from './locales'

type Tree = { [k: string]: string | Tree }
const leaves = (t: Tree, path = ''): [string, string][] =>
  Object.entries(t).flatMap(([k, v]) => (typeof v === 'string' ? [[path + k, v] as [string, string]] : leaves(v, `${path}${k}.`)))
// Placeholders and markup tags must survive translation untouched, or the page breaks.
const tokens = (s: string) => [...s.matchAll(/\{\w+\}|<\/?\w+\/?>/g)].map(m => m[0]).sort()

const source = new Map(leaves(en as unknown as Tree))

describe.each(locales.filter(l => l.code !== 'en').map(l => l.code))('%s', code => {
  it('translates every string with the same placeholders and tags', async () => {
    const dict = (await import(`./dict/${code}.ts`)).default as Tree
    const mine = new Map(leaves(dict))
    const extra = [...mine.keys()].filter(k => !source.has(k))
    expect(extra, 'keys English does not have').toEqual([])
    const missing = [...source.keys()].filter(k => !mine.has(k))
    expect(missing, 'untranslated keys').toEqual([])
    const broken = [...mine].filter(([k, v]) => tokens(v).join() !== tokens(source.get(k)!).join()).map(([k]) => k)
    expect(broken, 'placeholders or tags changed').toEqual([])
    const dashes = [...mine].filter(([, v]) => v.includes('\u2014')).map(([k]) => k)
    expect(dashes, 'em dashes').toEqual([])
  })
})
