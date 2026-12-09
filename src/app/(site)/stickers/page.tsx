import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHeader } from '@/components/page-header'

export const metadata: Metadata = { title: 'Stickers', description: 'Happy Hacking Space stickers.' }

const stickers = [
  ['/stickers/pixelated.avif', 'Pixelated'],
  ['/stickers/BELIEVEIT-01.avif', 'Believe it'],
  ['/stickers/FRENZHHS.avif', 'Frenz'],
  ['/stickers/FANTAHHS.avif', 'Fanta, HHS edition'],
  ['/stickers/Minecraft.avif', 'Minecraft, HHS edition']
]

export default function StickersPage() {
  return (
    <>
      <PageHeader path="/stickers" title="Stickers" lead="Every laptop at a meetup is covered in these. Come to one and take a few. Hover to peel." />
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 pt-16 md:grid-cols-3 lg:grid-cols-5">
        {stickers.map(([src, alt], i) => (
          <li key={src} className="group [perspective:800px]">
            <div
              className="rounded-2xl bg-white/[0.03] p-6 transition-transform duration-300 ease-out group-hover:[transform:rotateX(14deg)_rotateY(-16deg)_scale(1.06)] motion-reduce:transition-none"
              style={{ transform: `rotate(${[-4, 3, -2, 5, -3][i % 5]}deg)` }}
            >
              <Image src={src} alt={alt} width={400} height={400} className="aspect-square w-full object-contain drop-shadow-[0_12px_18px_rgba(0,0,0,0.6)]" />
            </div>
            <p className="mt-3 text-center font-pixel text-[11px] text-[#7d7a74]">{alt}</p>
          </li>
        ))}
      </ul>
    </>
  )
}
