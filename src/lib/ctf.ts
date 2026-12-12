// A tiny capture-the-flag for curious visitors. Only hashes are in the code;
// the flags themselves come from the environment (see lib/flags.ts).
export const flags = [
  { hash: 'fd9efa2a0df91c433573a75c9971c354c7989435e6cdf893e78b64b22a7637b6', hint: 'Developers keep their tools open. So should you.' },
  { hash: 'd07c7426a84a12f84bc0d48e8fe9d0df19838e2c541b6b318739e0aa384a1247', hint: 'Robots are told where not to go. Read what they are told.' },
  { hash: '415e2185c565cbf06486966d79a2d78275cd744648b0d49d99d220baa61a3380', hint: 'Ask the space whether it is open, then look past the body.' },
  { hash: 'ec79e3a76ed0511b75d07a0feffa6ab5e32059ef19aefe4c44b039db9ac1797e', hint: 'In 1955 the meetup was punched into tape. The tape runs past the message.' },
  { hash: '8b1aa0caa8c51bee5376d2ad2e461b07258e5a7a828d4ae53a46c2cd107ea35b', hint: 'Every bulletin board had a sysop. Dial in and page them.' },
  { hash: '2d19a8d1a203ec166c061980bb0c71da4740b32daf3bfcb31069dba46c9f58f7', hint: 'Wiki editors left notes in the page source.' }
] as const

const KEY = 'hhs-ctf'

/**
 * Flags are lowercase words joined by underscores, but the 1955 tape can only
 * spell capitals and spaces. Case, spaces and a missing HHS{} wrapper are forgiven.
 */
export function normalizeFlag(input: string) {
  const inner = input.trim().replace(/^hhs\{(.*)\}$/i, '$1')
  return `HHS{${inner.trim().toLowerCase().replace(/\s+/g, '_')}}`
}

/** The index of the flag this answer solves, or -1. */
export async function checkFlag(input: string, list: readonly { hash: string }[] = flags) {
  const h = await sha256(normalizeFlag(input))
  return list.findIndex(f => f.hash === h)
}

export async function sha256(text: string) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('')
}

export const solved = (): number[] => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]')
  } catch {
    return []
  }
}

export const markSolved = (i: number) => localStorage.setItem(KEY, JSON.stringify([...new Set([...solved(), i])]))
