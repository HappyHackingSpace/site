import { expect, it } from 'vitest'
import { fold } from './text'

it('folds Turkish letters and case', () => {
  expect(fold('İngilizce GİRİŞİMCİLİK Çay')).toBe('ingilizce girisimcilik cay')
})
