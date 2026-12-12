'use client'

import { useEffect } from 'react'

// Single-key shortcuts, shown in the UI as [J], [E] and so on.
export function Shortcuts({ map }: { map: Record<string, string> }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.target instanceof HTMLElement && e.target.closest('input, textarea, [contenteditable]')) return
      const href = map[e.key.toLowerCase()]
      if (href) window.location.href = href
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [map])
  return null
}

export function Key({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="ms-1.5 rounded border border-current/25 px-1 font-mono text-[0.7em] opacity-70">
      {children}
    </kbd>
  )
}
