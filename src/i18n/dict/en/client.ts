// Strings client components need. This whole namespace ships to the browser,
// so page copy that only server components render belongs elsewhere.
import { events } from './client/events'
import { fox } from './client/fox'
import { home } from './client/home'
import { life } from './client/life'
import { live } from './client/live'
import { misc } from './client/misc'
import { nav } from './client/nav'
import { oak } from './client/oak'
import { shop } from './client/shop'
import { terminal } from './client/terminal'

export const client = { nav, terminal, oak, fox, live, home, life, events, misc, shop }
