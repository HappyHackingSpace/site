// The source language. Every other dictionary has this shape, and any string it
// leaves out falls back to the English here.
import { about } from './en/about'
import { blog } from './en/blog'
import { client } from './en/client'
import { common } from './en/common'
import { culture } from './en/culture'
import { events } from './en/events'
import { home } from './en/home'
import { media } from './en/media'
import { people } from './en/people'
import { policy } from './en/policy'
import { projects } from './en/projects'
import { rules } from './en/rules'
import { visit } from './en/visit'

const en = { client, common, home, culture, rules, events, visit, blog, media, about, projects, people, policy }

export type Dict = typeof en
export default en
