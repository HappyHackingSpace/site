// A tiny capture-the-flag for curious visitors. Only hashes ship to the
// browser, so reading the bundle does not give the flags away.
export const flags = [
  { hash: 'ac16c9dc5519c9895c192995ac747ac47b2bfffe1449c65487454477c333a3a5', hint: 'Developers keep their tools open. So should you.' },
  { hash: 'a34d9dab5edc9807f7647df1055283ad4a1b2ae69e0dc15c2431a20d394aebfd', hint: 'Robots are told where not to go. Read what they are told.' },
  { hash: '169dbd2fbd92ef23bb74901141d8d4f405a203e493a254cc060e6b29faaad584', hint: 'Ask the space whether it is open, then look past the body.' },
  { hash: '0966ee9c35976948ffd27663be06412dc83c8501398873d467016ed844b9be53', hint: 'In 1955 the meetup was punched into tape. The tape runs past the message.' },
  { hash: '96e21d728f633305f8bb6a29957059517c791ad9eb420fa091ece0867837f73c', hint: 'Every bulletin board had a sysop. Dial in and page them.' },
  { hash: '55b79ba24e717da77ba9c8d66b80236c40731a7e403f526831f4c86ab1cbf502', hint: 'Wiki editors left notes in the page source.' }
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
