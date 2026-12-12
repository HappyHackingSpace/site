// ITA2 (Baudot-Murray), the 5-bit code teleprinters punched into paper tape.
// Bits are listed hole 1 to hole 5.
export const LTRS: Record<string, string> = {
  A: '11000', B: '10011', C: '01110', D: '10010', E: '10000', F: '10110', G: '01011', H: '00101', I: '01100',
  J: '11010', K: '11110', L: '01001', M: '00111', N: '00110', O: '00011', P: '01101', Q: '11101', R: '01010',
  S: '10100', T: '00001', U: '11100', V: '01111', W: '11001', X: '10111', Y: '10101', Z: '10001', ' ': '00100'
}
const FIGS: Record<string, string> = {
  '1': 'Q', '2': 'W', '3': 'E', '4': 'R', '5': 'T', '6': 'Y', '7': 'U', '8': 'I', '9': 'O', '0': 'P',
  '-': 'A', '?': 'B', ':': 'C', '.': 'M', ',': 'N', '(': 'K', ')': 'L', "'": 'J', '/': 'X', '+': 'Z'
}
export const SHIFT_FIGS = '11011'
export const SHIFT_LTRS = '11111'

export type Frame = { bits: string; char: string }

/** Encodes text as tape frames, inserting the shift codes a teleprinter needs between letters and figures. */
export function encode(text: string): Frame[] {
  const out: Frame[] = []
  let figs = false
  for (const ch of text.toUpperCase()) {
    if (ch === ' ') {
      out.push({ bits: LTRS[' '], char: ' ' })
      continue
    }
    if (FIGS[ch]) {
      if (!figs) out.push({ bits: SHIFT_FIGS, char: 'FIGS' })
      figs = true
      out.push({ bits: LTRS[FIGS[ch]], char: ch })
    } else if (LTRS[ch]) {
      if (figs) out.push({ bits: SHIFT_LTRS, char: 'LTRS' })
      figs = false
      out.push({ bits: LTRS[ch], char: ch })
    }
  }
  return out
}

/** The reverse, so tests can prove the tape says what it claims. */
export function decode(frames: string[]): string {
  const figOf = Object.fromEntries(Object.entries(FIGS).map(([f, l]) => [l, f]))
  const letterOf = Object.fromEntries(Object.entries(LTRS).map(([l, b]) => [b, l]))
  let figs = false
  let s = ''
  for (const b of frames) {
    if (b === SHIFT_FIGS) figs = true
    else if (b === SHIFT_LTRS) figs = false
    else s += letterOf[b] === ' ' ? ' ' : figs ? (figOf[letterOf[b]] ?? '') : letterOf[b]
  }
  return s
}
