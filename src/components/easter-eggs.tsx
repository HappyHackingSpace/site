'use client'

import { useEffect } from 'react'

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']

// For the people who open devtools: the first of the site's three flags.
const SIGNATURE = String.raw`
   .o.      Happy Hacking Space
   ..o      Amid, since 2022
   ooo      You opened the console. Good instinct.

   Flag 1 of 3: HHS{kn0w1ng_1s_0w1ng}
   Press / and type \`ctf\` for the other two. Or try the Konami code.
`

export function EasterEggs() {
  useEffect(() => {
    console.log(`%c${SIGNATURE}`, 'color:#ffd82b;font-family:monospace')
    let i = 0
    const onKey = (e: KeyboardEvent) => {
      i = e.key === KONAMI[i] ? i + 1 : e.key === KONAMI[0] ? 1 : 0
      if (i === KONAMI.length) {
        i = 0
        dispatchEvent(new CustomEvent('hhs:terminal', { detail: 'glider' }))
      }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])
  return null
}
