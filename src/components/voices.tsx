import { Photo } from '@/components/photo'

// Members in their own words. Quotes stay as they said them, in English, in every language.
const VOICES = [
  { name: 'Ahsen', photo: '/team/ahsen.jpg', quote: 'Pushing me to push the boundaries.' },
  { name: 'Müslime', photo: '/team/muslime.jpeg', quote: 'I’ve met some of the best minds here!' },
  { name: 'Kerem', photo: '/team/kerem.jpg', quote: 'Perfect space for building the next thing.' },
  { name: 'Arjin', photo: '/team/arjin.jpg', quote: 'A great beacon for the lost.' },
  { name: 'Miwa', photo: '/team/miwa.jpeg', quote: 'Helped me build a strong foundation in coding.' }
] as const

export function Voices({ city }: { city: string }) {
  return (
    <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
      {VOICES.map(v => (
        <li key={v.name} className="min-w-0">
          <figure>
            <Photo src={v.photo} alt={v.name} sizes="(min-width: 1024px) 20vw, (min-width: 768px) 33vw, 50vw" duo className="aspect-[4/5]" />
            <blockquote lang="en" className="mt-4 text-lg font-medium leading-snug text-white">
              “{v.quote}”
            </blockquote>
            <figcaption className="mt-2 font-pixel text-[12px] text-ash">
              {v.name}, {city}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  )
}
