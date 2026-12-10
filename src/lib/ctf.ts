// A tiny capture-the-flag for curious visitors. Only hashes ship to the
// browser, so reading the bundle does not give the flags away.
export const flags = [
  { hash: 'ac16c9dc5519c9895c192995ac747ac47b2bfffe1449c65487454477c333a3a5', hint: 'Developers keep their tools open. So should you.' },
  { hash: 'a34d9dab5edc9807f7647df1055283ad4a1b2ae69e0dc15c2431a20d394aebfd', hint: 'Robots are told where not to go. Read what they are told.' },
  { hash: '169dbd2fbd92ef23bb74901141d8d4f405a203e493a254cc060e6b29faaad584', hint: 'Ask the space whether it is open, then look past the body.' }
] as const

const KEY = 'hhs-ctf'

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
