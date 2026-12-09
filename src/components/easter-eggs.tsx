'use client'

import { useEffect } from 'react'

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']

// For the people who open devtools. Bring the flag to a meetup.
const SIGNATURE = String.raw`
   .o.      Happy Hacking Space
   ..o      Amid, since 2022
   ooo      You opened the console. Good instinct.

   Flag: HHS{kn0w1ng_1s_0w1ng}
   Show it at the next meetup. Then try the Konami code, or press /.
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
