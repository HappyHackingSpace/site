import Image from 'next/image'
import { findProduct, type Product } from '@/lib/shop'

// The same slight tilts as the stickers page, so the shop reads as the same table.
export const tilt = [-4, 3, -2, 5, -3, 2]

/** A product's picture; a bundle is drawn as the stickers it holds, fanned out. */
export function ProductArt({ product, name, px, className = '' }: { product: Product; name: string; px: number; className?: string }) {
  if (!product.includes) return <Image src={product.image} alt={name} width={px} height={px} className={`aspect-square object-contain ${className}`} />
  return (
    <div role="img" aria-label={name} className={`relative aspect-square ${className}`}>
      {product.includes.map((id, i, all) => (
        <Image
          key={id}
          src={findProduct(id)!.image}
          alt=""
          width={Math.ceil(px / 2)}
          height={Math.ceil(px / 2)}
          className="absolute top-1/2 w-1/2 -translate-y-1/2 object-contain"
          style={{ insetInlineStart: `${(i / (all.length - 1)) * 50}%`, rotate: `${tilt[i]}deg`, zIndex: i }}
        />
      ))}
    </div>
  )
}
