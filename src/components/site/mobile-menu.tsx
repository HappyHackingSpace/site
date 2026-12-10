'use client'

import Link from '@/i18n/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { DoorDot } from '@/components/live/live'
import { TerminalButton } from '@/components/terminal/terminal'
import { sitemap } from '@/lib/sitemap'
import { useI18n } from '@/i18n/client'

export function MobileMenu() {
  const { t, href: localize } = useI18n()
  const [open, setOpen] = useState(false)
  const path = usePathname()
  const [seen, setSeen] = useState(path)
  // Close on navigation without an effect: compare during render.
  if (seen !== path) {
    setSeen(path)
    setOpen(false)
  }
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(o => !o)}
        className="grid size-10 place-items-center rounded-full border border-white/20 lg:hidden"
      >
        <span className="sr-only">{open ? t.nav.closeMenu : t.nav.openMenu}</span>
        {/* A glider: the menu icon is the emblem. */}
        <svg viewBox="0 0 3 3" className="size-3.5" aria-hidden>
          {[[1, 0], [2, 1], [0, 2], [1, 2], [2, 2]].map(([x, y]) => (
            <rect key={`${x}${y}`} x={x} y={y} width="0.86" height="0.86" className={open ? 'fill-flag' : 'fill-current'} />
          ))}
        </svg>
      </button>
      {/* Portaled: the header's backdrop blur would otherwise trap this fixed panel inside it. */}
      {open && createPortal(
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-16 z-50 overflow-y-auto bg-basalt px-5 pb-10 pt-6 lg:hidden">
          <div className="flex items-center justify-between font-pixel text-[12px] text-ash">
            <DoorDot />
            <TerminalButton className="text-flag">{t.nav.openTerminal}</TerminalButton>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10">
            {sitemap.map(([group, list]) => (
              <div key={group}>
                <p className="font-pixel text-[11px] text-flag/70">{t.nav.groups[group]}</p>
                <ul className="mt-3 space-y-2.5">
                  {list.map(([label, href]) => (
                    <li key={href}>
                      <Link href={href} className={`text-xl font-semibold tracking-tight ${path === localize(href) ? 'text-flag' : ''}`}>
                        {t.nav[label]}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>,
        document.body
      )}
    </>
  )
}
