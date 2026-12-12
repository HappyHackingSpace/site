'use client'

import { useEffect } from 'react'
import { checkFlag, flags, markSolved, solved } from '@/lib/ctf'

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']

// For the people who open devtools: the first flag, and the CTF playable right here.
const signature = (first: string) => String.raw`
   .o.      Happy Hacking Space
   ..o      Amed, since 2022
   ooo      You opened the console. Good instinct.

   Flag 1 of 6: ${first}
   Type ctf here (no slash) for the hints, and submit("HHS{...}") to check a flag.
   Or press / on the page for the terminal. The Konami code works too.
`

const YELLOW = 'color:#ffd82b;font-family:monospace'

async function submit(answer: unknown) {
  if (typeof answer !== 'string' || !answer.trim()) return console.log('%cUsage: submit("HHS{...}")', YELLOW)
  // Browsers only offer hashing on HTTPS (and localhost).
  if (!globalThis.crypto?.subtle) return console.log('%cFlags can only be checked over HTTPS.', YELLOW)
  const i = await checkFlag(answer)
  if (i < 0) return console.log('%cNot a flag. Keep looking.', YELLOW)
  markSolved(i)
  const n = solved().length
  console.log(`%cFlag ${i + 1} accepted. ${n} of ${flags.length} found.${n === flags.length ? ' All of them. Come say hi on a Tuesday.' : ''}`, YELLOW)
}

function hints() {
  const done = solved()
  console.log(`%c${flags.map((f, i) => `${done.includes(i) ? '[x]' : '[ ]'} ${i + 1}. ${f.hint}`).join('\n')}`, YELLOW)
}

export function EasterEggs({ first }: { first: string }) {
  useEffect(() => {
    console.log(`%c${signature(first)}`, YELLOW)
    // A getter, so typing the bare word "ctf" in the console works like the terminal command.
    Object.defineProperty(window, 'ctf', { configurable: true, get: () => void hints() })
    Object.assign(window, { submit })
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
  }, [first])
  return null
}
