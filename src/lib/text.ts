// Folds case and diacritics so "ingilizce" finds "İngilizce" and "sohbet" finds "SOHBET".
export const fold = (s: string) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/ı/g, 'i')
