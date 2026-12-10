import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHeader } from '@/components/page-header'
import { getT } from '@/i18n/server'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return { title: t.media.stickers.title, description: t.media.stickers.metaDescription }
}

const stickers = [
  ['/stickers/pixelated.avif', 'pixelated'],
  ['/stickers/BELIEVEIT-01.avif', 'believeIt'],
  ['/stickers/FRENZHHS.avif', 'frenz'],
  ['/stickers/FANTAHHS.avif', 'fanta'],
  ['/stickers/Minecraft.avif', 'minecraft']
] as const

export default async function StickersPage() {
  const { t } = await getT()
  const tx = t.media.stickers
  return (
    <>
      <PageHeader path="/stickers" title={tx.title} lead={tx.lead} />
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 pt-16 md:grid-cols-3 lg:grid-cols-5">
        {stickers.map(([src, name], i) => (
          <li key={src} className="group [perspective:800px]">
            <div
              className="rounded-2xl bg-white/[0.03] p-6 transition-transform duration-300 ease-out group-hover:[transform:rotateX(14deg)_rotateY(-16deg)_scale(1.06)] motion-reduce:transition-none"
              style={{ transform: `rotate(${[-4, 3, -2, 5, -3][i % 5]}deg)` }}
            >
              <Image src={src} alt={tx.names[name]} width={400} height={400} className="aspect-square w-full object-contain drop-shadow-[0_12px_18px_rgba(0,0,0,0.6)]" />
            </div>
            <p className="mt-3 text-center font-pixel text-[11px] text-ash">{tx.names[name]}</p>
          </li>
        ))}
      </ul>
    </>
  )
}
